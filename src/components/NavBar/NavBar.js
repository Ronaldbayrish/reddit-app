import React, { useState, useEffect } from 'react';
import './NavBar.css';
import { fetchPosts } from '../../features/posts/postsSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../features/theme/themeSlice';

function NavBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.mode); // ✅ Get theme from Redux

  // ✅ Synchronize theme with body element
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const handleSubmit = (e) => {
    e.preventDefault(); // ✅ Fixed typo
    dispatch(fetchPosts(searchTerm));
  };

  const handleClear = () => {
    setSearchTerm('');
    dispatch(fetchPosts());
  };

  return (
    <nav className="navbar">
      <button className="navbar__icon">☰</button>
      <form onSubmit={handleSubmit} style={{ flexGrow: 1 }}>
        <input
          className="navbar__search"
          type="text"
          placeholder="Search Reddit"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="navbar__clear"
            onClick={handleClear}
            aria-label="Clear Search"
          >
            ✖
          </button>
        )}
      </form>

      {/* 🌙 / 🌞 toggle */}
      <button
        className="navbar__icon"
        onClick={() => dispatch(toggleTheme())}
        title="Toggle dark mode"
      >
        {theme === 'dark' ? '🌙' : '🌞'}
      </button>

      <button className="navbar__icon">👤</button>
    </nav>
  );
}

export default NavBar; // ✅ FIXED export name
