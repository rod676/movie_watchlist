const searchBtn = document.getElementById('search-btn')
const movieList = document.getElementById('movie-list')
const inputText = document.getElementById('movie-title')
const mywatchlistBtn = document.getElementById('mywatchlist-btn')
const searchpgBtn = document.getElementById('searchpg-btn')

mywatchlistBtn?.addEventListener('click', pageChangeHandler)
searchpgBtn?.addEventListener('click', pagereturnHandler)
searchBtn?.addEventListener('click', searchHandler)

function searchHandler(){
    const title =inputText.value
    fetch(`http://www.omdbapi.com/?s=${title}&apikey=66a7e2a2`)
        .then(res => {
            if (!res) {
                throw Error("Unable to find what you're looking for. Please try another search.")
            }
            return res.json()
        })
        .then(data => {
            console.log(data)
            // Collect all fetch promises for movie details
            const movieDetailPromises = data.Search.map(id => {
                const { imdbID } = id
                return fetch(`http://www.omdbapi.com/?i=${imdbID}&apikey=66a7e2a2`)
                    .then(res => res.json())
            })

            Promise.all(movieDetailPromises).then(moviesInfo => {
                let moviesHTML = ''
                moviesInfo.forEach(info => {
                    moviesHTML +=
                        `<article class="movie">
                            <img class="movie-poster" src="${info.Poster}" alt="poster of ${info.Title}">
                            <div class="movie-info">
                                <div class="movie-title">
                                    <h3>${info.Title}</h3>
                                    <span class="movie-rating">${info.imdbRating}</span>
                                </div>
                                <div class="movie-meta">
                                    <p>${info.Runtime}</p>
                                    <p>${info.Genre}</p>
                                    <button class="watchlist-btn" data-imdbid="${info.imdbID}">Watchlist</button>
                                </div>
                                <p class="movie-plot">${info.Plot}</p>
                            </div>
                        </article>
                        `
                })
                movieList.innerHTML = moviesHTML
            })
        })
        .catch(() => {
            movieList.innerHTML =
                '<p class="error-catch">Unable to find what you\'re looking for. Please try another search.</p>'
        })
}

function pageChangeHandler() {
    window.location.href = 'watchlist.html'
}

function pagereturnHandler() {
    window.location.href = 'index.html'
}

document.body.addEventListener('click', function (e) {
    if (e.target.className === 'watchlist-btn') {
        const idmovie = e.target.dataset.imdbid
    }
}, false);
