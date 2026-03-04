import { Request, Response, NextFunction } from 'express';
import { userRepository } from '../repositories/user.repository';

/**
 * @desc    Get all users
 * @route   GET /api/users
 * @access  Public
 */
export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userRepository.findAll();
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new user
 * @route   POST /api/users
 * @access  Public
 */
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, name } = req.body;
    const user = await userRepository.create({
      email,
      password, // Note: In a real app, hash this or use Auth controller
      name,
    });
    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
