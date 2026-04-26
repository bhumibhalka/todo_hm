import express from 'express';
import { getUser, googleAuth, login, logout, register } from '../controllers/auth.controller.js';
import { isAuthenticated } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post(
  '/register',
  register
)

router.post(
  '/login',
  login
)

router.get(
  '/me',
  isAuthenticated,
  getUser
)

router.get(
  '/logout',
  isAuthenticated,
  logout,
)

router.post("/google", googleAuth);

export default router;

// filter todo by sreaching text