import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const ACCESS_TOKEN = process.env.REACT_APP_TMDB_ACCESS_TOKEN;
  const BASE_URL = 'https://api.themoviedb.org/3';

  const fetchMovies = useCallback(async () => {
    let url;

    if (searchQuery) {
      url = `${BASE_URL}/search/movie?query=${searchQuery}&page=${currentPage}`;
    } else {
      url = `${BASE_URL}/discover/movie?page=${currentPage}`;
    }

    if (sortBy) {
      url += `&sort_by=${sortBy}`;
    }

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`
      }
    });
    const data = await response.json();
    setMovies(data.results || []);
  }, [currentPage, searchQuery, sortBy, ACCESS_TOKEN, BASE_URL]);

  const fetchTotalPages = useCallback(async () => {
    let url;

    if (searchQuery) {
      url = `${BASE_URL}/search/movie?query=${searchQuery}&page=1`;
    } else {
      url = `${BASE_URL}/discover/movie?page=1`;
    }

    if (sortBy) {
      url += `&sort_by=${sortBy}`;
    }

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${ACCESS_TOKEN}`
      }
    });
    const data = await response.json();
    setTotalPages(data.total_pages || 0);
  }, [searchQuery, sortBy, ACCESS_TOKEN, BASE_URL]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  useEffect(() => {
    fetchTotalPages();
  }, [fetchTotalPages]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleSort = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    setCurrentPage(currentPage + 1);
  };

  return (
    <div className="App">
      <header>
        <h1>Movie Explorer</h1>
      </header>
      <div className="controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-bar"
          />
        </div>
        <div className="sort-container">
          <label>Sort By:</label>
          <select onChange={handleSort} value={sortBy} className="sort-dropdown">
            <option value="">Sort By</option>
            <option value="release_date.asc">Release Date (Asc)</option>
            <option value="release_date.desc">Release Date (Desc)</option>
            <option value="vote_average.asc">Rating (Asc)</option>
            <option value="vote_average.desc">Rating (Desc)</option>
          </select>
        </div>
      </div>

      <div className="movie-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="movie-poster"
            />
            <h3 className="movie-title">{movie.title}</h3>
            <p className="movie-date">Release Date: {movie.release_date}</p>
            <p className="movie-rating">Rating: {movie.vote_average}</p>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button onClick={handlePrevious} disabled={currentPage === 1}>
          Previous
        </button>
        <span className="page-number">Page {currentPage} of {totalPages}</span>
        <button onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
      </div>
    </div>
  );
}

export default App;
