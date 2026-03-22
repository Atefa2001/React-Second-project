
function Summary({movies})  {
    const totalMovies = movies.length;
    const watchedCount = movies.filter(m => m.watched).length;
    const unwatchedCount =movies.filter(m => !m.watched).length;


    return (
        <div   className="summary">
            <p>Total: {totalMovies}</p>
            <p>Watched: {watchedCount}</p>
            <p>Unwatched: {unwatchedCount}</p>


            {totalMovies > 0 && watchedCount === totalMovies &&(
                <p> You Watched Everymovies!</p>
            )}
        </div>
    );
}

export default Summary;