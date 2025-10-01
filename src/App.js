import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [memes, setMemes] = useState([]);
  const [filteredMemes, setFilteredMemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [filter, setFilter] = useState("");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Fetch memes
  const fetchMemes = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get("https://api.imgflip.com/get_memes");
      if (res.data.success) {
        setMemes(res.data.data.memes);
        setFilteredMemes(res.data.data.memes);
      } else {
        setError("Failed to fetch memes");
      }
    } catch (err) {
      setError("API error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Search + Filter + Sort logic
  useEffect(() => {
    let data = [...memes];

    // Search
    if (search) {
      data = data.filter((meme) =>
        meme.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Filter
    if (filter === "width") {
      data = data.filter((meme) => meme.width > 500);
    } else if (filter === "height") {
      data = data.filter((meme) => meme.height > 500);
    }

    // Sort
    if (sortBy === "name") {
      data.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "width") {
      data.sort((a, b) => a.width - b.width);
    }

    setFilteredMemes(data);
  }, [search, sortBy, filter, memes]);

  // Theme toggle + persist
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setSortBy("");
    setFilter("");
    setFilteredMemes(memes);
  };

  return (
    <div className={`app ${theme}`}>
      <h1>Meme Explorer</h1>

      <div className="controls">
        <button onClick={fetchMemes}>Load Memes</button>
        <input
          type="text"
          placeholder="Search memes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort By</option>
          <option value="name">Name</option>
          <option value="width">Width</option>
        </select>

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">Filter</option>
          <option value="width">Width > 500</option>
          <option value="height">Height > 500</option>
        </select>

        <button onClick={resetFilters}>Reset</button>

        <button onClick={toggleTheme}>
          Toggle {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>

      {loading && <p className="loading">Loading memes...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && filteredMemes.length === 0 && (
        <p>No memes found</p>
      )}

      <div className="grid">
        {filteredMemes.map((meme) => (
          <div className="card" key={meme.id}>
            <img src={meme.url} alt={meme.name} />
            <p>{meme.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
