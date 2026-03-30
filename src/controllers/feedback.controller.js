const Feedback = require('../models/Feedback');
const Submission = require('../models/Submission');

const addFeedback = async (req, res, next) => {
  try {
    const { comment } = req.body;
    const submission = await Submission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: 'Not found' });
    }

    const feedback = await Feedback.create({
      submissionId: submission._id,
      teacherId: req.user.id,
      comment,
    });

    res.status(201).json(feedback);
  } catch (err) {
    next(err);
  }
};

module.exports = { addFeedback };
