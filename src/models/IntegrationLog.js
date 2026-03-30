const mongoose = require('mongoose');

const integrationLogSchema = new mongoose.Schema(
  {
    event: { type: String, required: true },
    payload: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

module.exports = mongoose.model('IntegrationLog', integrationLogSchema);
