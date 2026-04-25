import express from 'express';
import { isAuthenticated, isAuthorized } from '../middlewares/auth.middleware.js';
import { addTodo, markAsCompleted, fetchTodos, editTodo, deleteTodo } from '../controllers/todo.controller.js';

const router = express.Router();

router.use(isAuthenticated);

router.post(
  '/add',
  addTodo
)

router.put(
  '/mark-as-completed',
  markAsCompleted
)

router.get(
  '/fetch-todos',
  fetchTodos
)

router.put(
  '/edit-todo',
  editTodo
)

router.delete(
  '/delete/:id',
  isAuthorized("admin"),
  deleteTodo
)

export default router;