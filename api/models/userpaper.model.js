import mongoose from 'mongoose';
import slug from 'mongoose-slug-generator';

mongoose.plugin(slug);  // Enable slug generation globally

const paperSchema = new mongoose.Schema(
  {
    title: String,
    author: [String],
    abstract: String,
    document: String,
    submissionInfo: {
      date: Date,
      status: String
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    slug: { type: String, unique: true, slug: 'title', slug_padding_size: 4 }  // Automatically generates a slug from title
  },
  { collection: 'posts' }  // Explicitly set the collection name
);

export default mongoose.model('userPaper', paperSchema);
