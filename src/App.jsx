import React, { useState, useEffect, useCallback } from 'react';
import {
  fetchAllBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from './services/blogApi';
import BlogForm from './components/BlogForm';
import BlogCard from './components/BlogCard';
import BlogDetailModal from './components/BlogDetailModal';

export default function App() {
  const [blogs, setBlogs] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [viewingBlog, setViewingBlog] = useState(null);

  const loadBlogs = useCallback(async (keyword = '') => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchAllBlogs(keyword);
      setBlogs(data);
    } catch (err) {
      setError(
        'Failed to load blogs from this browser. Please refresh the page and try again.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadBlogs(searchKeyword);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchKeyword, loadBlogs]);

  const handleSaveBlog = async (formPayload) => {
    setSubmitting(true);
    setError('');
    try {
      if (editingBlog) {
        const updated = await updateBlog(editingBlog.id, formPayload);
        setBlogs((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
      } else {
        const created = await createBlog(formPayload);
        setBlogs((prev) => [created, ...prev]);
      }
      setIsFormOpen(false);
      setEditingBlog(null);
    } catch (err) {
      setError(err.message || 'Unable to save the blog post. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteBlog = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) return;
    setError('');
    try {
      await deleteBlog(id);
      setBlogs((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete the blog post. Please try again.');
    }
  };

  const openCreateForm = () => {
    setEditingBlog(null);
    setIsFormOpen(true);
  };

  const openEditForm = (blog) => {
    setEditingBlog(blog);
    setIsFormOpen(true);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>📝 React CRUD Blog Application</h1>
        <button type="button" className="btn" onClick={openCreateForm}>
          + Add New Blog
        </button>
      </header>

      <div className="toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search blogs by keyword (title, content, author, category)..."
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
        {searchKeyword && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSearchKeyword('')}
          >
            Clear Search
          </button>
        )}
      </div>

      {isFormOpen && (
        <BlogForm
          initialData={editingBlog}
          onSubmit={handleSaveBlog}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingBlog(null);
          }}
          submitting={submitting}
        />
      )}

      {loading && <div className="banner banner-info">Loading blogs...</div>}
      {error && <div className="banner banner-error">{error}</div>}

      {!loading && !error && blogs.length === 0 && (
        <div className="empty-state">
          <h3>No blogs available</h3>
          <p>
            {searchKeyword
              ? `No blog posts matched "${searchKeyword}". Try a different keyword.`
              : 'No blog posts have been published yet. Click "+ Add New Blog" to create one.'}
          </p>
        </div>
      )}

      {!loading && blogs.length > 0 && (
        <div className="blog-grid">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              onView={setViewingBlog}
              onEdit={openEditForm}
              onDelete={handleDeleteBlog}
            />
          ))}
        </div>
      )}

      <BlogDetailModal
        blog={viewingBlog}
        onClose={() => setViewingBlog(null)}
        onEdit={openEditForm}
        onDelete={handleDeleteBlog}
      />
    </div>
  );
}
