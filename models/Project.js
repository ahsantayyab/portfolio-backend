const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  year:        { type: String },
  category:    { type: String, enum: ['AI/ML', 'IoT', 'Web', 'Research'] },
  tags:        [String],
  githubLink:  { type: String },
  liveLink:    { type: String },
  status:      { type: String, enum: ['Completed', 'Ongoing'], default: 'Completed' },
  featured:    { type: Boolean, default: false }
});

module.exports = mongoose.model('Project', projectSchema);
