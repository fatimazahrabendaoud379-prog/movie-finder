
import { useState } from "react";
import "./App.css";

const movies = [
  { id: 1, title: "Avatar", year: 2009, rating: 7.9, genre: "Fantasy", image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg", description: "A beautiful adventure on the planet Pandora." },
  { id: 2, title: "Titanic", year: 1997, rating: 7.9, genre: "Romance", image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", description: "A touching love story aboard the Titanic." },
  { id: 3, title: "Joker", year: 2019, rating: 8.4, genre: "Drama", image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", description: "The story of a man who becomes the Joker." },
  { id: 4, title: "Barbie", year: 2023, rating: 6.8, genre: "Comedy", image: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg", description: "Barbie discovers the real world." },
  { id: 5, title: "Inception", year: 2010, rating: 8.8, genre: "Action", image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg", description: "A thief enters people's dreams." },
  { id: 6, title: "Frozen", year: 2013, rating: 7.4, genre: "Animation", image: "https://image.tmdb.org/t/p/w500/m3tdSyl11fhgXPDSEt3a8isMxDK.jpg", description: "Two sisters discover the power of love." },
  { id: 7, title: "Oppenheimer", year: 2023, rating: 8.3, genre: "Drama", image: "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg", description: "The story of the scientist behind the atomic bomb." },
  { id: 8, title: "Interstellar", year: 2014, rating: 8.7, genre: "Adventure", image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", description: "An adventure beyond the stars." },
  { id: 9, title: "Dune: Part Two", year: 2024, rating: 8.5, genre: "Action", image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", description: "An epic journey across a desert planet." },
  { id: 10, title: "Inside Out 2", year: 2024, rating: 7.5, genre: "Animation", image: "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg", description: "Riley discovers new emotions." }
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [sort, setSort] = useState("default");
  const [selectedMovie, setSelectedMovie] = useState(null);

  function toggleFavorite(id) {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  }

  let filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || movie.genre === category;
    const matchesFavorite = !showFavorites || favorites.includes(movie.id);

    return matchesSearch && matchesCategory && matchesFavorite;
  });

  if (sort === "rating") {
    filteredMovies.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="app">

      <nav className="navbar">
        <h2>🎬 Movie<span>Finder</span></h2>

        <button onClick={() => setShowFavorites(!showFavorites)}>
          ❤️ Favorites ({favorites.length})
        </button>
      </nav>

      <header className="hero">
        <p className="tagline">WELCOME TO MOVIEFINDER</p>

        <h1>Discover Your Next <span>Favorite Movie</span></h1>

        <p>Find movies, explore genres and enjoy cinema!</p>

        <input
          type="text"
          placeholder="🔍 Search for movies..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </header>

      <main className="container">

        <div className="section-title">
          <h2>
            {showFavorites ? "❤️ My Favorites" : "🔥 Explore Movies"}
          </h2>

          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="default">Default</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="categories">
          {["All", "Action", "Romance", "Comedy", "Drama", "Animation", "Fantasy", "Adventure"].map(item => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="count">{filteredMovies.length} movies found</p>

        <div className="movies-grid">
          {filteredMovies.map(movie => (
            <div className="movie-card" key={movie.id}>

              <div className="poster">
                <img src={movie.image} alt={movie.title} />

                <button
                  className="favorite"
                  onClick={() => toggleFavorite(movie.id)}
                >
                  {favorites.includes(movie.id) ? "❤️" : "🤍"}
                </button>
              </div>

              <div className="movie-info">
                <h3>{movie.title}</h3>

                <p>{movie.year} · {movie.genre}</p>

                <div className="movie-bottom">
                  <span>⭐ {movie.rating}</span>

                  <button onClick={() => setSelectedMovie(movie)}>
                    Details
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {filteredMovies.length === 0 && (
          <p className="empty">No movies found! 🎬</p>
        )}

      </main>

      {selectedMovie && (
        <div className="modal" onClick={() => setSelectedMovie(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>

            <button className="close" onClick={() => setSelectedMovie(null)}>
              ✕
            </button>

            <img src={selectedMovie.image} alt={selectedMovie.title} />

            <h2>{selectedMovie.title}</h2>

            <p>{selectedMovie.year} · {selectedMovie.genre}</p>

            <h3>⭐ {selectedMovie.rating}/10</h3>

            <p>{selectedMovie.description}</p>

            <button
              className="reset"
              onClick={() => toggleFavorite(selectedMovie.id)}
            >
              {favorites.includes(selectedMovie.id)
                ? "❤️ Remove Favorite"
                : "🤍 Add Favorite"}
            </button>

          </div>
        </div>
      )}

      <footer>
        <p>🎬 MovieFinder © 2026 - Made with ❤️</p>
      </footer>

    </div>
  );
}

export default App;
