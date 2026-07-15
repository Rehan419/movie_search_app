import { useEffect, useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [visible, setVisible] = useState(8);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const searchMovies = async (movieName = "avengers") => {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${movieName}`
    );

    const data = await response.json();

    setMovies(data);
    setVisible(8);

    if (data.length > 0) {
      setSelectedMovie(data[0].show);
    }
  };

  useEffect(() => {
    searchMovies("avengers");
  }, []);

  return (
    <div className="container">

      <h1>🎬 Movie Search App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search your favourite movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              searchMovies(search || "avengers");
            }
          }}
        />

        <button onClick={() => searchMovies(search || "avengers")}>
          🔍 Search
        </button>
      </div>

      {selectedMovie && (
        <div className="details">
          <h2>{selectedMovie.name}</h2>

          <img
            src={
              selectedMovie.image
                ? selectedMovie.image.medium
                : "https://via.placeholder.com/210x295"
            }
            alt={selectedMovie.name}
          />

          <p><strong>🌍 Language:</strong> {selectedMovie.language}</p>

          <p><strong>🎭 Genres:</strong> {selectedMovie.genres.join(", ")}</p>

          <p><strong>⭐ Rating:</strong> {selectedMovie.rating.average || "N/A"}</p>

          <div style={{ marginTop: "20px", display: "flex", gap: "15px" }}>
            <a
              href={selectedMovie.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="watch-btn">
                ▶ Watch Now
              </button>
            </a>

            {selectedMovie.officialSite && (
              <a
                href={selectedMovie.officialSite}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="official-btn">
                  🌐 Official Site
                </button>
              </a>
            )}
          </div>

          <div
            dangerouslySetInnerHTML={{
              __html: selectedMovie.summary,
            }}
          />
        </div>
      )}

      <div className="movies">
        {movies.slice(0, visible).map((item) => (
          <div
            className="card"
            key={item.show.id}
            onClick={() => setSelectedMovie(item.show)}
          >
            <img
              src={
                item.show.image
                  ? item.show.image.medium
                  : "https://via.placeholder.com/210x295"
              }
              alt={item.show.name}
            />

            <div className="card-content">
              <h3>{item.show.name}</h3>

              <p>🌍 {item.show.language}</p>

              <p>⭐ {item.show.rating.average || "N/A"}</p>
            </div>
          </div>
        ))}
      </div>

      {visible < movies.length && (
        <button
          className="load-btn"
          onClick={() => setVisible(visible + 8)}
        >
          Load More
        </button>
      )}

    </div>
  );
}

export default App;