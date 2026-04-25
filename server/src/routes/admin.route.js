import express from 'express';
import { allTodos } from '../controllers/todo.controller.js';
import { isAuthenticated, isAuthorized } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(isAuthenticated, isAuthorized("admin"))

router.get(
  '/all-todos',
  allTodos
)

export default router;