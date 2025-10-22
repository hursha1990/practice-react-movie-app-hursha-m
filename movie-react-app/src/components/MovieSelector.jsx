/*

Use state to manage:
○ selectedGenre (string): Tracks the currently selected genre.
○ isLoading (boolean): Indicates if the app is "loading" movie data.
○ error (string): Stores error messages, if any.
○ movies (array): Holds the list of movies for the selected genre.

Functionality
● Dropdown menu to select a genre (e.g., Action, Comedy, Drama).
● Button to "Fetch Movies" for the selected genre.
● Display a list of movies after "fetching."
● Show a loading spinner while fetching data.
● Display an error message if no genre is selected.

*/
import { useState } from 'react';

// This object stores movies based on their genre
const movieData = {
  Action: ['Die Hard', 'Mad Max: Fury Road', 'John Wick'],
  Comedy: ['The Hangover', 'Step Brothers', 'Superbad'],
  Drama: ['The Shawshank Redemption', 'Forrest Gump', 'Fight Club'],
};

function MovieSelector() {
  
  const [selectedGenre, setSelectedGenre] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [movies, setMovies] = useState([]);

  function fetchMovies() {
    if (selectedGenre === '') {
      setError('Please select a genre before fetching movies.');
      return;
    }

    // Clear any previous error and show the loading message
    setError('');
    setIsLoading(true);
    setMovies([]); // Clear previous movie list

    // Simulate a delay like a real API call (1.5 seconds)
    setTimeout(function () {
      const fetchedMovies = movieData[selectedGenre];
      setMovies(fetchedMovies);
      setIsLoading(false);
    }, 1500);
  }

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h2>Select Movie Genre</h2>
      <select
        value={selectedGenre}
        onChange={function (event) {
          setSelectedGenre(event.target.value);
        }}
        style={{ width: '100%', padding: 8 }}
      >
        <option value="">-- Select Genre --</option>
        <option value="Action">Action</option>
        <option value="Comedy">Comedy</option>
        <option value="Drama">Drama</option>
      </select>

      <button
        onClick={fetchMovies}
        style={{ marginTop: 10, padding: 10, width: '100%' }}
      >
        Fetch Movies
      </button>

      {error !== '' && (
        <p style={{ color: 'red', marginTop: 10 }}>{error}</p>
      )}

      {isLoading && (
        <p style={{ marginTop: 10 }}>Loading movies...</p>
      )}

      {!isLoading && movies.length > 0 && (
        <ul style={{ marginTop: 20 }}>
          {movies.map(function (movie, index) {
            return <li key={index}>{movie}</li>;
          })}
        </ul>
      )}
    </div>
  );
}

export default MovieSelector;
