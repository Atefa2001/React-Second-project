import MovieItem from "./MovieItem";


function MovieList({movies, toggleWatched, deleteMovie}) {
    if (movies.length === 0){
        return <p>No movies found. Add one!</p>;
    }

    return(
        <div>
            {movies.map(movie => (
                <MovieItem
                key={movie.id}
                movie={movie}
                toggleWatched={toggleWatched}
                deleteMovie={deleteMovie}
                />
            ))}
        </div>
    );
}

export default MovieList;