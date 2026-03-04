import nodemailer from 'nodemailer';
import { config } from '../config';

const transporter = nodemailer.createTransport({
  host: config.email.host,
  port: config.email.port,
  secure: config.email.port === 465,
  auth: {
    user: config.email.user,
    pass: config.email.pass,
  },
});

export const sendEmail = async (options: { email: string; subject: string; message: string }) => {
  const mailOptions = {
    from: `${config.email.from || 'Express Boilerplate'} <${config.email.user}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    // html: options.html, // Can add HTML support
  };

  await transporter.sendMail(mailOptions);
};

const sendOTPEmail = async (email: string, otp: string, subject: string, action: string) => {
  await sendEmail({
    email,
    subject,
    message: `Your ${action} code is: ${otp}. It will expire in ${config.otp.expiresInMins} minutes.`,
  });
};

export const sendOTP = async (email: string, otp: string) => {
  await sendOTPEmail(email, otp, 'Verification Code', 'verification');
};

export const sendPasswordResetOTP = async (email: string, otp: string) => {
  await sendOTPEmail(email, otp, 'Password Reset OTP', 'password reset');
};
