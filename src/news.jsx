// src/NewsColumn.jsx
import { useState, useEffect } from "react";

export default function NewsColumn() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(4);
  const [inputValue, setInputValue] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      try {
        const API_KEY = "9b24a1b79304488ca96fadbf7373b875";
        const url = query
          ? `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&pageSize=${pageSize}&page=${currentPage}&apiKey=${API_KEY}`
          : `https://newsapi.org/v2/top-headlines?country=us&pageSize=${pageSize}&page=${currentPage}&apiKey=${API_KEY}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setArticles(data.articles ?? []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [currentPage, query]);

  return (
    <div className="news-column">
      <h1>🗞️ News Aggregator</h1>
      <div className="search-bar">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search news..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setQuery(inputValue);
              setCurrentPage(1);
            }
          }}
        />
        <button
          onClick={() => {
            setQuery(inputValue);
            setCurrentPage(1);
          }}
        >
          🔍 Search
        </button>
        <button
          onClick={() => {
            setInputValue("");
            setQuery("");
            setCurrentPage(1);
          }}
        >
          ❌ Clear
        </button>
      </div>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>Error: {error}</div>}
      {!loading && articles.length === 0 && <div>No news found 😢</div>}

      <ul className="news-list">
        {articles.map((a, i) => (
          <li className="news-item" key={i}>
            {a.urlToImage && (
              <img src={a.urlToImage} alt="thumbnail" className="news-image" />
            )}
            <div className="news-content">
              <a href={a.url} target="_blank" rel="noreferrer">{a.title}</a>
              <div className="news-meta">
                {a.source?.name && <small>Source: {a.source.name}</small>}
                {a.publishedAt && (
                  <small> | {new Date(a.publishedAt).toLocaleString()}</small>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          ◀ 上一页
        </button>
        <span>Page {currentPage}</span>
        <button
          onClick={() => setCurrentPage(prev => prev + 1)}
          disabled={articles.length < pageSize}
        >
          下一页 ▶
        </button>
      </div>
    </div>
  );
}
