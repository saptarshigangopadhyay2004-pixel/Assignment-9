import initialData from '../../db.json';

const STORAGE_KEY = 'react-crud-blog-app:blogs';

const clone = (value) => JSON.parse(JSON.stringify(value));

const readBlogs = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    // Seed the browser only once, using the original db.json blog posts.
    if (stored === null) {
      const seededBlogs = clone(initialData.blogs || []);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seededBlogs));
      return seededBlogs;
    }

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : clone(initialData.blogs || []);
  } catch (error) {
    console.error('Unable to read blogs from localStorage:', error);
    return clone(initialData.blogs || []);
  }
};

const writeBlogs = (blogs) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  } catch (error) {
    console.error('Unable to save blogs to localStorage:', error);
    throw new Error('Your browser could not save the blog data. Check available storage.');
  }
};

export const fetchAllBlogs = async (keyword = '') => {
  const blogs = readBlogs();
  const searchTerm = keyword.trim().toLowerCase();

  if (!searchTerm) return blogs;

  return blogs.filter((blog) =>
    [blog.title, blog.content, blog.author, blog.category]
      .some((value) => String(value || '').toLowerCase().includes(searchTerm))
  );
};

export const createBlog = async (blogData) => {
  const blogs = readBlogs();
  const newBlog = {
    ...blogData,
    id: String(Date.now()),
  };

  writeBlogs([newBlog, ...blogs]);
  return newBlog;
};

export const updateBlog = async (id, blogData) => {
  const blogs = readBlogs();
  const updatedBlog = { ...blogData, id: String(id) };
  const nextBlogs = blogs.map((blog) =>
    String(blog.id) === String(id) ? updatedBlog : blog
  );

  if (!blogs.some((blog) => String(blog.id) === String(id))) {
    throw new Error(`Blog with id ${id} was not found.`);
  }

  writeBlogs(nextBlogs);
  return updatedBlog;
};

export const deleteBlog = async (id) => {
  const blogs = readBlogs();
  writeBlogs(blogs.filter((blog) => String(blog.id) !== String(id)));
  return id;
};
