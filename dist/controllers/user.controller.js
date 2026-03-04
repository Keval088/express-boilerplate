"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = exports.getUsers = void 0;
/**
 * @desc    Get all users
 * @route   GET /api/users
 * @access  Public
 */
const getUsers = async (req, res, next) => {
    try {
        // In a real app, you would call a service layer here
        // const users = await userService.getAllUsers();
        res.status(200).json({
            success: true,
            data: [
                { id: 1, name: 'John Doe' },
                { id: 2, name: 'Jane Doe' },
            ],
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getUsers = getUsers;
/**
 * @desc    Create a new user
 * @route   POST /api/users
 * @access  Public
 */
const createUser = async (req, res, next) => {
    try {
        const { name } = req.body;
        res.status(201).json({
            success: true,
            message: `User ${name} created successfully`,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createUser = createUser;
