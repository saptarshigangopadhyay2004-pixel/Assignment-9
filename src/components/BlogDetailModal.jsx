import React from 'react';
import { countWords } from './BlogForm';

function getEmbedVideoUrl(url) {
  if (!url) return null;
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (ytMatch) {
    return { type: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}` };
  }
  return { type: 'video', src: url };
}

export default function BlogDetailModal({ blog, onClose, onEdit, onDelete }) {
  if (!blog) return null;
  const videoMedia = getEmbedVideoUrl(blog.videoUrl);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="blog-meta" style={{ marginBottom: 6 }}>
          <span>{blog.category || 'General'}</span>
          <span>
            Published {blog.createdAt} • {countWords(blog.content)} words
          </span>
        </div>

        <h2 style={{ marginTop: 0, marginBottom: 6 }}>{blog.title}</h2>
        <p style={{ color: '#64748b', marginTop: 0 }}>By <strong>{blog.author}</strong></p>

        {blog.imageUrl && (
          <img src={blog.imageUrl} alt={blog.title} className="modal-media" />
        )}

        {videoMedia &&
          (videoMedia.type === 'iframe' ? (
            <iframe
              className="video-frame"
              src={videoMedia.src}
              title={blog.title}
              allowFullScreen
            />
          ) : (
            <video className="modal-media" controls src={videoMedia.src} />
          ))}

        <p style={{ lineHeight: 1.75, whiteSpace: 'pre-line', fontSize: '1rem' }}>
          {blog.content}
        </p>

        <div className="blog-actions" style={{ marginTop: 20 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              onClose();
              onEdit(blog);
            }}
          >
            Edit Blog
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              onClose();
              onDelete(blog.id);
            }}
          >
            Delete Blog
          </button>
        </div>
      </div>
    </div>
  );
}
