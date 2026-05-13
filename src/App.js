import { useState, useEffect } from "react";

const API_KEY = "30ad36e5"; // Free OMDB API key

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato:wght@300;400;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0a0a0f;
    color: #f0ece0;
    font-family: 'Lato', sans-serif;
  }

  .app {
    min-height: 100vh;
    background: #0a0a0f;
  }

  .hero {
    background: linear-gradient(180deg, #1a1020 0%, #0a0a0f 100%);
    padding: 48px 24px 36px;
    text-align: center;
    border-bottom: 1px solid #2a2030;
  }

  .hero h1 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(48px, 8vw, 80px);
    letter-spacing: 6px;
    color: #f0ece0;
    line-height: 1;
    margin-bottom: 8px;
  }

  .hero h1 span {
    color: #e8a020;
  }

  .hero p {
    font-size: 13px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #6a6070;
    margin-bottom: 32px;
  }

  .search-bar {
    display: flex;
    max-width: 520px;
    margin: 0 auto;
    border: 1px solid #3a2840;
    border-radius: 4px;
    overflow: hidden;
    background: #140e1c;
  }

  .search-bar input {
    flex: 1;
    padding: 14px 18px;
    background: transparent;
    border: none;
    outline: none;
    color: #f0ece0;
    font-family: 'Lato', sans-serif;
    font-size: 15px;
    letter-spacing: 0.5px;
  }

  .search-bar input::placeholder { color: #4a4050; }

  .search-bar button {
    padding: 14px 24px;
    background: #e8a020;
    border: none;
    cursor: pointer;
    color: #0a0a0f;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 16px;
    letter-spacing: 2px;
    transition: background 0.2s;
  }

  .search-bar button:hover { background: #f0b030; }

  .content {
    max-width: 1100px;
    margin: 0 auto;
    padding: 40px 24px;
  }

  .section-label {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 13px;
    letter-spacing: 4px;
    color: #e8a020;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #2a2030;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 20px;
  }

  .card {
    cursor: pointer;
    transition: transform 0.2s;
  }

  .card:hover { transform: translateY(-4px); }

  .card-poster {
    width: 100%;
    aspect-ratio: 2/3;
    object-fit: cover;
    border-radius: 4px;
    background: #1a1020;
    display: block;
  }

  .card-no-poster {
    width: 100%;
    aspect-ratio: 2/3;
    background: #1a1020;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 40px;
    color: #3a2840;
  }

  .card-title {
    margin-top: 10px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.3px;
    line-height: 1.3;
    color: #d0ccc0;
  }

  .card-year {
    font-size: 12px;
    color: #6a6070;
    margin-top: 3px;
    font-weight: 300;
  }

  .card-type {
    display: inline-block;
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #e8a020;
    margin-top: 4px;
  }

  /* Modal */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    padding: 24px;
  }

  .modal {
    background: #120e1a;
    border: 1px solid #2a2030;
    border-radius: 8px;
    max-width: 680px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
  }

  .modal-close {
    position: absolute;
    top: 16px;
    right: 16px;
    background: #2a2030;
    border: none;
    color: #f0ece0;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .modal-inner {
    display: flex;
    gap: 24px;
    padding: 28px;
  }

  .modal-poster {
    width: 160px;
    min-width: 160px;
    aspect-ratio: 2/3;
    object-fit: cover;
    border-radius: 4px;
  }

  .modal-no-poster {
    width: 160px;
    min-width: 160px;
    aspect-ratio: 2/3;
    background: #1a1020;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 48px;
    color: #3a2840;
  }

  .modal-info h2 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 2px;
    line-height: 1.1;
    margin-bottom: 8px;
  }

  .modal-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 16px;
  }

  .badge {
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 3px 8px;
    border-radius: 2px;
    background: #2a2030;
    color: #a09090;
  }

  .badge.gold { background: #3a2800; color: #e8a020; }

  .modal-plot {
    font-size: 14px;
    line-height: 1.7;
    color: #a09898;
    margin-bottom: 16px;
  }

  .modal-row {
    font-size: 12px;
    color: #6a6070;
    margin-bottom: 6px;
  }

  .modal-row span { color: #c0b8b0; }

  .rating {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 12px;
  }

  .rating-star { color: #e8a020; font-size: 18px; }
  .rating-val { font-family: 'Bebas Neue', sans-serif; font-size: 22px; color: #f0ece0; }
  .rating-max { font-size: 12px; color: #6a6070; align-self: flex-end; margin-bottom: 2px; }

  .state-msg {
    text-align: center;
    padding: 60px 24px;
    color: #4a4050;
  }

  .state-msg .icon { font-size: 48px; margin-bottom: 16px; }
  .state-msg p { font-size: 14px; letter-spacing: 1px; }

  @media (max-width: 480px) {
    .modal-inner { flex-direction: column; }
    .modal-poster, .modal-no-poster { width: 100%; min-width: unset; aspect-ratio: 16/9; object-fit: cover; }
  }
`;

export default function MovieSearchApp() {
  const [query, setQuery] = useState("");
  const [inputVal, setInputVal] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // Search movies
  useEffect(() => {
    if (!query.trim()) { setMovies([]); return; }
    setLoading(true);
    setError("");
    fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`)
      .then(r => r.json())
      .then(data => {
        if (data.Response === "True") setMovies(data.Search);
        else { setMovies([]); setError(data.Error || "No results found."); }
      })
      .catch(() => setError("Failed to fetch. Check your connection."))
      .finally(() => setLoading(false));
  }, [query]);

  // Fetch detail when selected
  useEffect(() => {
    if (!selected) { setDetail(null); return; }
    setDetailLoading(true);
    fetch(`https://www.omdbapi.com/?i=${selected}&plot=full&apikey=${API_KEY}`)
      .then(r => r.json())
      .then(data => setDetail(data))
      .finally(() => setDetailLoading(false));
  }, [selected]);

  const handleSearch = () => {
    setQuery(inputVal.trim());
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="hero">
          <h1>CINE<span>FIND</span></h1>
          <p>Search any movie or series</p>
          <div className="search-bar">
            <input
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSearch()}
              placeholder="e.g. Inception, Breaking Bad..."
            />
            <button onClick={handleSearch}>SEARCH</button>
          </div>
        </div>

        <div className="content">
          {loading && (
            <div className="state-msg">
              <div className="icon">🎬</div>
              <p>SEARCHING...</p>
            </div>
          )}

          {!loading && error && (
            <div className="state-msg">
              <div className="icon">🎭</div>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && movies.length > 0 && (
            <>
              <div className="section-label">RESULTS — {movies.length} FOUND</div>
              <div className="grid">
                {movies.map(m => (
                  <div key={m.imdbID} className="card" onClick={() => setSelected(m.imdbID)}>
                    {m.Poster && m.Poster !== "N/A"
                      ? <img className="card-poster" src={m.Poster} alt={m.Title} />
                      : <div className="card-no-poster">🎬</div>
                    }
                    <div className="card-title">{m.Title}</div>
                    <div className="card-year">{m.Year}</div>
                    <div className="card-type">{m.Type}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {!loading && !error && movies.length === 0 && !query && (
            <div className="state-msg">
              <div className="icon">🎥</div>
              <p>TYPE A MOVIE OR SERIES NAME TO BEGIN</p>
            </div>
          )}
        </div>

        {/* Detail Modal */}
        {selected && (
          <div className="modal-overlay" onClick={() => setSelected(null)}>
            <div className="modal" onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
              {detailLoading || !detail ? (
                <div className="state-msg" style={{padding: "60px"}}>
                  <div className="icon">⏳</div>
                  <p>LOADING...</p>
                </div>
              ) : (
                <div className="modal-inner">
                  {detail.Poster && detail.Poster !== "N/A"
                    ? <img className="modal-poster" src={detail.Poster} alt={detail.Title} />
                    : <div className="modal-no-poster">🎬</div>
                  }
                  <div className="modal-info">
                    <h2>{detail.Title}</h2>
                    <div className="modal-meta">
                      <span className="badge gold">{detail.Year}</span>
                      <span className="badge">{detail.Rated}</span>
                      <span className="badge">{detail.Runtime}</span>
                      <span className="badge">{detail.Type?.toUpperCase()}</span>
                    </div>
                    {detail.imdbRating && detail.imdbRating !== "N/A" && (
                      <div className="rating">
                        <span className="rating-star">★</span>
                        <span className="rating-val">{detail.imdbRating}</span>
                        <span className="rating-max">/ 10 IMDb</span>
                      </div>
                    )}
                    <p className="modal-plot">{detail.Plot}</p>
                    {detail.Genre !== "N/A" && <div className="modal-row">Genre: <span>{detail.Genre}</span></div>}
                    {detail.Director !== "N/A" && <div className="modal-row">Director: <span>{detail.Director}</span></div>}
                    {detail.Actors !== "N/A" && <div className="modal-row">Cast: <span>{detail.Actors}</span></div>}
                    {detail.Language !== "N/A" && <div className="modal-row">Language: <span>{detail.Language}</span></div>}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
