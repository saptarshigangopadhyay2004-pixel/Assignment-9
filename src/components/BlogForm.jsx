import React, { useState, useEffect } from 'react';

const MAX_WORDS = 1000;

export const countWords = (text) => {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
};

const EMPTY_FORM = {
  title: '',
  author: '',
  category: '',
  imageUrl: '',
  videoUrl: '',
  content: '',
};

export default function BlogForm({ initialData, onSubmit, onCancel, submitting }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        author: initialData.author || '',
        category: initialData.category || '',
        imageUrl: initialData.imageUrl || '',
        videoUrl: initialData.videoUrl || '',
        content: initialData.content || '',
      });
    } else {
      setFormData(EMPTY_FORM);
    }
    setValidationError('');
  }, [initialData]);

  const wordCount = countWords(formData.content);
  const isOverLimit = wordCount > MAX_WORDS;

  const handleContentChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, content: value }));
    if (countWords(value) > MAX_WORDS) {
      setValidationError(`Blog content cannot exceed ${MAX_WORDS} words.`);
    } else {
      setValidationError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.author.trim() || !formData.content.trim()) {
      setValidationError('Title, Author, and Blog Content are required.');
      return;
    }
    if (isOverLimit) {
      setValidationError(`Maximum limit of ${MAX_WORDS} words exceeded (${wordCount} words).`);
      return;
    }

    onSubmit({
      ...formData,
      createdAt: initialData?.createdAt || new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>{initialData ? 'Edit Blog Post' : 'Create New Blog Post'}</h2>

      {validationError && <div className="banner banner-error">{validationError}</div>}

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label>Blog Title *</label>
          <input
            type="text"
            placeholder="Enter blog title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Author Name *</label>
          <input
            type="text"
            placeholder="Enter author name"
            value={formData.author}
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            placeholder="e.g., Technology, Design, Tutorial"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Cover Image URL (Optional)</label>
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
          />
        </div>

        <div className="form-group full">
          <label>Video URL — YouTube or MP4 (Optional)</label>
          <input
            type="url"
            placeholder="https://www.youtube.com/watch?v=... or https://example.com/video.mp4"
            value={formData.videoUrl}
            onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
          />
        </div>

        <div className="form-group full">
          <label>Blog Content * (Max {MAX_WORDS} words)</label>
          <textarea
            rows="7"
            placeholder="Write your blog content here..."
            value={formData.content}
            onChange={handleContentChange}
            required
          />
          <div className={`word-counter ${isOverLimit ? 'limit-exceeded' : ''}`}>
            <span>{isOverLimit ? 'Word limit exceeded!' : 'Within allowed word limit'}</span>
            <span>
              {wordCount} / {MAX_WORDS} words
            </span>
          </div>
        </div>

        <div className="form-group full" style={{ flexDirection: 'row', gap: 10 }}>
          <button type="submit" className="btn" disabled={submitting || isOverLimit}>
            {submitting ? 'Saving...' : initialData ? 'Update Blog' : 'Publish Blog'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
