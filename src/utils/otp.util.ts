import { config } from '../config';

/**
 * Generate a 6-digit OTP
 */
export const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

/**
 * Calculate OTP expiration date
 */
export const getOTPExpiry = () => new Date(Date.now() + config.otp.expiresInMins * 60 * 1000);

/**
 * Validate OTP and its expiration
 */
export const isOTPValid = (userOtp: string | null, providedOtp: string, expiry: Date | null) => {
  if (!userOtp || !expiry) return false;
  return userOtp === providedOtp && expiry > new Date();
};
