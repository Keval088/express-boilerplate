import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { validate } from '../middlewares/validate.middleware';
import * as userValidation from '../validations/user.validation';

const router = Router();

router.get('/', userController.getUsers);
router.post('/', validate(userValidation.createUser), userController.createUser);

export default router;
