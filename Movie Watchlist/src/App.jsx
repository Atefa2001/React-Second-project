import { useState } from 'react'
import MoviesForm from "./Components/MoviesForm"
import MovieList from './Components/MovieList'
import Summary from './Components/Summary'
import Filter from './Components/Filter'
import './App.css'

function App() {
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("All");

  // AddMovie
  const addMovie = (title, genre) => {
    const newMovie = {
      id: Date.now().toString(),
      title,
      genre,
      watched: false
    };
    setMovies([...movies, newMovie]);
  };

  // deleteMovie
  const deleteMovie = (id) => {
    setMovies(movies.filter(movie => movie.id !== Id));
  };

  // changeState

  const toggleWatched = (id) => {
    setMovies(
      movies.map(movie =>
        movie.id === id 
        ? {...movie, watched: !movie.watched}
        : movie
      )
    );
  };

  // Filter

  const filteredMovies = movies.filter(movie => {
    if (filter === "Watched") return movie.watched;
    if(filter === "Unwatched") return !movie.watched;
    return true;
  });


  return (
    <div  className='container'>
      <h1>Movie WatchList</h1>
      <MoviesForm addMovie={addMovie}/>
      <Filter filter={filter} setFilter={setFilter}/>
      <Summary movies={movies}/>
      <MovieList
      movies={filteredMovies}
      toggleWatched={toggleWatched}
      deleteMovie={deleteMovie}
      />

    </div>
  );
}

export default App
