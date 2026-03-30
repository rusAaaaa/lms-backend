const Submission = require('../models/Submission');
const IntegrationLog = require('../models/IntegrationLog');

const STATUS_ORDER = ['submitted', 'under_review', 'approved', 'rejected'];

const createSubmission = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const submission = await Submission.create({
      title,
      description,
      studentId: req.user.id,
      status: 'submitted',
    });

    await IntegrationLog.create({
      event: 'submission_created',
      payload: { submissionId: submission._id },
    });

    res.status(201).json(submission);
  } catch (err) {
    next(err);
  }
};

const getSubmissions = async (req, res, next) => {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 10, 100);
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const filter = {};

    if (req.query.status) {
      filter.status = req.query.status;
    }

    if (req.user.role === 'student') {
      filter.studentId = req.user.id;
    } else if (req.query.studentId) {
      filter.studentId = req.query.studentId;
    }

    const submissions = await Submission.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Submission.countDocuments(filter);

    res.json({
      data: submissions,
      page,
      limit,
      total,
    });
  } catch (err) {
    next(err);
  }
};

const getSubmissionById = async (req, res, next) => {
  try {
    const submission = await Submission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: 'Not found' });
    }

    if (req.user.role === 'student' && submission.studentId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json(submission);
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const submission = await Submission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: 'Not found' });
    }

    const currentIndex = STATUS_ORDER.indexOf(submission.status);
    const nextIndex = STATUS_ORDER.indexOf(status);

    if (nextIndex === -1) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    if (nextIndex < currentIndex) {
      return res.status(400).json({ message: 'Status cannot go backward' });
    }

    submission.status = status;
    await submission.save();

    res.json(submission);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createSubmission,
  getSubmissions,
  getSubmissionById,
  updateStatus,
};
