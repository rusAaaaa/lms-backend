const express = require('express');
const { body, validationResult } = require('express-validator');
const { login, register } = require('../controllers/auth.controller');

const router = express.Router();

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Email is invalid'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: 'Validation error', errors: errors.array() });
    }
    return login(req, res, next);
  }
);

router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Email is invalid'),
    body('password').isLength({ min: 6 }).withMessage('Password is too short'),
    body('role').isIn(['student', 'teacher']).withMessage('Role is invalid'),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: 'Validation error', errors: errors.array() });
    }
    return register(req, res, next);
  }
);

module.exports = router;
