const express = require('express');
const { body, validationResult } = require('express-validator');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');
const {
  createSubmission,
  getSubmissions,
  getSubmissionById,
  updateStatus,
} = require('../controllers/submission.controller');
const { addFeedback } = require('../controllers/feedback.controller');

const router = express.Router();

const checkErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: 'Validation error', errors: errors.array() });
  }
  next();
};

router.post(
  '/',
  auth,
  role('student'),
  [
    body('title').notEmpty().withMessage('Title is required'),
    body('description').notEmpty().withMessage('Description is required'),
  ],
  checkErrors,
  createSubmission
);

router.get('/', auth, getSubmissions);

router.get('/:id', auth, getSubmissionById);

router.patch(
  '/:id/status',
  auth,
  role('teacher'),
  [
    body('status')
      .isIn(['submitted', 'under_review', 'approved', 'rejected'])
      .withMessage('Invalid status'),
  ],
  checkErrors,
  updateStatus
);

router.post(
  '/:id/feedback',
  auth,
  role('teacher'),
  [body('comment').notEmpty().withMessage('Comment is required')],
  checkErrors,
  addFeedback
);

module.exports = router;
