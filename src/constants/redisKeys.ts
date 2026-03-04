export const REDIS_KEYS = {
  USER_CACHE: (userId: string) => `user:${userId}`,
  OTP_CACHE: (email: string) => `otp:${email}`,
  RATE_LIMIT: (ip: string) => `ratelimit:${ip}`,
};
