import mongoose from 'mongoose';

interface IPost {
  title: string;
  content: string;
  featured_image?: string;
  author: mongoose.Types.ObjectId;
  tags: string[];
  categories: string[];
  comments: IComment[];
  likes: mongoose.Types.ObjectId[];
  views: number;
  status: 'draft' | 'published';
  createdAt: Date;
  updatedAt: Date;
}

interface IComment {
  user: mongoose.Types.ObjectId;
  content: string;
  likes: mongoose.Types.ObjectId[];
  createdAt: Date;
}

export interface PostDocument extends IPost, mongoose.Document {}

const CommentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: [1000, 'Comment must not exceed 1000 characters'],
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
  }
);

const PostSchema = new mongoose.Schema<PostDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long'],
      maxlength: [100, 'Title must not exceed 100 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    featured_image: {
      type: String,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    categories: [
      {
        type: String,
        trim: true,
      },
    ],
    comments: [CommentSchema],
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
  },
  {
    timestamps: true,
  }
);

// Create text index for search functionality
PostSchema.index({ title: 'text', content: 'text', tags: 'text', categories: 'text' });

const Post = mongoose.model<PostDocument>('Post', PostSchema);

export default Post;