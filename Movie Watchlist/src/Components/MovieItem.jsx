
function MovieItem ({movie, toggleWatched, deleteMovie}) {
    return (
        <div>
            <h3>{MovieItem.title}</h3>
            <p>Genre: {movie.genre}</p>
            <p   className={`status  $ {movie.watched ? "watched" : "unwatched}`}>
                 {movie.watched ? "Watched" : "Unwatched"}
            </p>


            <button  onClick={() => toggleWatched(movie.id)}>
                Toggle
            </button>
            <button onClick={()=> deleteMovie(movie.id)}>
                Delete
            </button>
        </div>
    );
}

export default MovieItem;