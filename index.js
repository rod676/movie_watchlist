const searchBtn = document.getElementById('search-btn')
const movieList = document.getElementById('movie-list')
const inputText = document.getElementById('movie-title')
const mywatchlistBtn = document.getElementById('mywatchlist-btn')
const searchpgBtn = document.getElementById('searchpg-btn')
let watchlist = JSON.parse(localStorage.getItem('watchlist')) || []
const watchlistContainer = document.getElementById('watchlist-movies')
const savedIds = JSON.parse(localStorage.getItem('watchlist')) || []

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
    if (e.target.classList.contains('watchlist-btn')) {
        const id = e.target.dataset.imdbid

        
        if (!watchlist.includes(id)) {
            watchlist.push(id)
            localStorage.setItem('watchlist', JSON.stringify(watchlist))
            e.target.textContent = 'Added'
        }
    }
})



savedIds.forEach(id => {
    fetch(`https://www.omdbapi.com/?i=${id}&apikey=66a7e2a2`)
        .then(res => res.json())
        .then(info => {
            watchlistContainer.innerHTML += 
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
                                    <button class="remove-btn" data-imdbid="${info.imdbID}">remove</button>
                                </div>
                                <p class="movie-plot">${info.Plot}</p>
                            </div>
                        </article>
                        `
        })
})

document.body.addEventListener('click', function (e) {
    if (e.target.classList.contains('remove-btn')) {
        const id = e.target.dataset.imdbid
        
        if (watchlist.includes(id)) {
            watchlist = watchlist.filter(item => item !== id)
            localStorage.setItem('watchlist', JSON.stringify(watchlist))
            e.target.textContent = 'Removed'
            window.location.reload()
        }
        
    }
})