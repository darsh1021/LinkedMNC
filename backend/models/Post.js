const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [{
    text: {
      type: String,
      required: true,
      trim: true
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

// Method to populate author details
postSchema.methods.populateAuthor = async function() {
  await this.populate('author', 'name email bio avatar');
  return this;
};

// Method to get posts with author details
postSchema.statics.findWithAuthor = async function(query = {}) {
  return await this.find(query).populate('author', 'name email bio avatar').sort({ createdAt: -1 });
};

module.exports = mongoose.model('Post', postSchema); 