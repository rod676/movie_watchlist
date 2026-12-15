const searchBtn = document.getElementById('search-btn')
const movieList = document.getElementById('movie-list')

searchBtn.addEventListener('click', seachHandler)

function seachHandler(){
    fetch(' http://www.omdbapi.com/?i=tt3896198&apikey=66a7e2a2&')
        .then(res => res.json())
        .then(data =>{
            console.log(data)
            movieList.innerHTML += 
            `<article class="movie">
                <img class="movie-poster" src="${data.Poster}" alt="poster of ${data.Title}">
                <div class="movie-info">
                    <div class="movie-title">
                        <h3>${data.Title}</h3>
                        <span class="movie-rating">${data.imdbRating}</span>
                    </div>
                    <div class="movie-meta">
                        <p>${data.Runtime}</p>
                        <p>${data.Genre}</p>
                        <button class="watchlist-btn">Watchlist</button>
                    </div>
                    <p class="movie-plot">${data.Plot}</p>
                </div>
            </article>
            `
        })
}