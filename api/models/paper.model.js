import mongoose from 'mongoose';

const paperSchema = new mongoose.Schema({
  title: String,
  author: String, // This seems to be a string based on your document structure
  summary: String,
  id: String,
  link: String,
  day: Number,
  month: Number,
  year: Number,
  tag: String // If you're storing tags as a string
}, { collection: 'paper' }); // Ensure this points to the correct collection name

const Paper = mongoose.model('Paper', paperSchema);
export default Paper;
