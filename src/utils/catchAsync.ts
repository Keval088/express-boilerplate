import { Request, Response, NextFunction, RequestHandler } from 'express';

export const catchAsync = (
  fn: RequestHandler | ((req: any, res: any, next: NextFunction) => Promise<unknown>),
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
