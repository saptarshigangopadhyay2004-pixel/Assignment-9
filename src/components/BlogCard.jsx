import React from 'react';
import { countWords } from './BlogForm';

export default function BlogCard({ blog, onView, onEdit, onDelete }) {
  const excerpt =
    blog.content.length > 140 ? `${blog.content.slice(0, 140)}...` : blog.content;

  return (
    <article className="blog-card">
      {blog.imageUrl && (
        <img
          src={blog.imageUrl}
          alt={blog.title}
          className="blog-thumb"
          onClick={() => onView(blog)}
          style={{ cursor: 'pointer' }}
        />
      )}

      <div className="blog-body">
        <div>
          <div className="blog-meta">
            <span>{blog.category || 'General'}</span>
            <span>{blog.createdAt}</span>
          </div>
          <h3 className="blog-title" onClick={() => onView(blog)}>
            {blog.title}
          </h3>
          <p className="blog-meta" style={{ marginBottom: 8 }}>
            <span>By {blog.author}</span>
            <span>
              {countWords(blog.content)} words {blog.videoUrl ? '• 🎬 Video' : ''}
            </span>
          </p>
          <p className="blog-excerpt">{excerpt}</p>
        </div>

        <div className="blog-actions">
          <button type="button" className="btn btn-sm" onClick={() => onView(blog)}>
            View
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onEdit(blog)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(blog.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
