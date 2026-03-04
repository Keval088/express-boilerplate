import { Response } from 'express';
import { hashPassword, comparePassword, generateToken } from '../utils/auth.util';
import { userRepository } from '../repositories/user.repository';
import redis from '../utils/redis';
import { config } from '../config';
import { REDIS_KEYS } from '../constants/redisKeys';
import { sendOTP, sendPasswordResetOTP } from '../services/email.service';
import { catchAsync } from '../utils/catchAsync';
import { sendSuccess, sendError } from '../utils/response.util';
import { generateOTP, getOTPExpiry, isOTPValid } from '../utils/otp.util';
import { AuthenticatedRequest } from '../types/express.d';

export const register = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
  const { email, password, name } = req.body;

  const userExists = await userRepository.findByEmail(email);
  if (userExists) {
    return sendError(res, 'User already exists', 400);
  }

  const hashedPassword = await hashPassword(password);
  const otp = generateOTP();
  const otpExpires = getOTPExpiry();

  await userRepository.create({
    email,
    password: hashedPassword,
    name,
    otp,
    otpExpires,
  });

  await sendOTP(email, otp);

  sendSuccess(
    res,
    null,
    'Registration successful. Please check your email for verification code.',
    201,
  );
});

export const verifyEmail = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
  const { email, otp } = req.body;

  const user = await userRepository.findByEmail(email);

  if (!user || !isOTPValid(user.otp, otp, user.otpExpires)) {
    return sendError(res, 'Invalid or expired OTP', 400);
  }

  await userRepository.updateByEmail(email, {
    isVerified: true,
    otp: null,
    otpExpires: null,
  });

  sendSuccess(res, null, 'Email verified successfully');
});

export const login = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
  const { email, password } = req.body;

  const user = await userRepository.findByEmail(email);
  if (!user || !(await comparePassword(password, user.password))) {
    return sendError(res, 'Invalid credentials', 401);
  }

  if (!user.isVerified) {
    return sendError(res, 'Please verify your email first', 403);
  }

  const token = generateToken({ id: user.id });

  // Cache user record in Redis
  const { password: _password, ...userWithoutPassword } = user;
  await redis.set(REDIS_KEYS.USER_CACHE(user.id), JSON.stringify(userWithoutPassword), {
    ex: config.cache.expiresIn,
  });

  sendSuccess(res, { token, user: userWithoutPassword }, 'Login successful');
});

export const forgotPassword = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
  const { email } = req.body;
  const user = await userRepository.findByEmail(email);

  if (!user) {
    return sendError(res, 'User not found', 404);
  }

  const otp = generateOTP();
  const otpExpires = getOTPExpiry();

  await userRepository.updateByEmail(email, {
    otp,
    otpExpires,
  });

  await sendPasswordResetOTP(email, otp);

  sendSuccess(res, null, 'Password reset OTP sent to your email');
});

export const resetPassword = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
  const { email, otp, newPassword } = req.body;

  const user = await userRepository.findByEmail(email);

  if (!user || !isOTPValid(user.otp, otp, user.otpExpires)) {
    return sendError(res, 'Invalid or expired OTP', 400);
  }

  const hashedPassword = await hashPassword(newPassword);

  await userRepository.updateByEmail(email, {
    password: hashedPassword,
    otp: null,
    otpExpires: null,
  });

  sendSuccess(res, null, 'Password reset successful');
});

export const changePassword = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
  const { oldPassword, newPassword } = req.body;
  const userId = req.user?.id;

  if (!userId) return sendError(res, 'Not authorized', 401);

  const user = await userRepository.findById(userId);
  if (!user || !(await comparePassword(oldPassword, user.password))) {
    return sendError(res, 'Invalid current password', 400);
  }

  const hashedPassword = await hashPassword(newPassword);
  await userRepository.update(userId, { password: hashedPassword });

  sendSuccess(res, null, 'Password changed successfully');
});

export const getMe = catchAsync(async (req: AuthenticatedRequest, res: Response) => {
  const userId = req.user?.id;
  if (!userId) return sendError(res, 'Not authorized', 401);

  // Try to get from cache
  let user = await redis.get(REDIS_KEYS.USER_CACHE(userId));

  if (user) {
    if (typeof user === 'string') {
      user = JSON.parse(user);
    }
  } else {
    const userFromDb = await userRepository.findById(userId);
    if (!userFromDb) return sendError(res, 'User not found', 404);

    const { password: _password, ...userWithoutPassword } = userFromDb;
    user = userWithoutPassword;

    // Update cache
    await redis.set(REDIS_KEYS.USER_CACHE(userId), JSON.stringify(userWithoutPassword), {
      ex: config.cache.expiresIn,
    });
  }

  sendSuccess(res, user);
});
