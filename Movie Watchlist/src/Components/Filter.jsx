
function Filter({ filter, setFilter}) {

    return (
        <div  className="filter-buttons">
            <button  className={filter === "All" ? "active" : ""} onClick={() => setFilter("All")}>All</button>
            <button   className={filter === "Watched" ? "active" : ""}    onClick={() => setFilter("Watched")}>Watched</button>
            <button    className={filter === "Unwatched" ? "active" : ""}  onClick={() => setFilter("Unwatched")}>Unwatched</button>
        </div>
    );
}


export default Filter;