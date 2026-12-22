const searchBtn = document.getElementById('search-btn')
const movieList = document.getElementById('movie-list')
const inputText = document.getElementById('movie-title')
const mywatchlistBtn = document.getElementById('mywatchlist-btn')
const searchpgBtn = document.getElementById('searchpg-btn')
let watchlist = JSON.parse(localStorage.getItem('watchlist')) || []
const watchlistContainer = document.getElementById('watchlist-movies')
const savedIds = JSON.parse(localStorage.getItem('watchlist')) || []
const ERROR_MESSAGE = "Unable to find what you're looking for. Please try another search."
const WATCHLIST_PAGE_URL = 'watchlist.html'
const SEARCH_PAGE_URL = 'index.html'
const emptyMessage = "Your watchlist is looking a little empty..."
mywatchlistBtn?.addEventListener('click', pageChangeHandler)
searchpgBtn?.addEventListener('click', pagereturnHandler)
searchBtn?.addEventListener('click', searchHandler)

if(movieList){
    movieList.innerHTML = `
                        <svg  class="empty-state" fill="#dfdddd" height="80px" width="90px" version="1.1" id="Icons" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
                            viewBox="0 0 32 32" xml:space="preserve">
                        <path d="M31,4H1C0.4,4,0,4.4,0,5v22c0,0.6,0.4,1,1,1h30c0.6,0,1-0.4,1-1V5C32,4.4,31.6,4,31,4z M10,23v3H7v-3H10z M12,23h3v3h-3V23z
                            M17,23h3v3h-3V23z M22,23h3v3h-3V23z M22,9V6h3v3H22z M20,9h-3V6h3V9z M15,9h-3V6h3V9z M10,9H7V6h3V9z M30,9h-3V6h3V9z M5,6v3H2V6
                            H5z M2,23h3v3H2V23z M27,26v-3h3v3H27z"/>
                        </svg>
                       <p class="empty-state">Start exploring</p>`}

function searchHandler(){
    const title =inputText.value
    fetch(`http://www.omdbapi.com/?s=${title}&apikey=66a7e2a2`)
        .then(res => {
            
            return res.json()
        })
        .then(data => {
            console.log(data)
           if (data.Response !== 'True') {
                throw Error(ERROR_MESSAGE)
            }
            const movieDetailPromises = data.Search.map(id => {
                const { imdbID } = id
                return fetch(`http://www.omdbapi.com/?i=${imdbID}&apikey=66a7e2a2`)
                    .then(res => res.json())
            })

            return Promise.all(movieDetailPromises).then(moviesInfo => {
                let moviesHTML = ''
                moviesInfo.forEach(info => {
                    moviesHTML +=
                        `<article class="movie">
                            <img class="movie-poster" src="${info.Poster && info.Poster !== 'N/A' ? info.Poster : 'https://via.placeholder.com/150x220?text=No+Image'}" alt="poster of ${info.Title}">
                            <div class="movie-info">
                                <div class="movie-title">
                                    <h3>${info.Title}</h3>
                                    <span class="movie-rating">${info.imdbRating && info.imdbRating !== "N/A" ? info.imdbRating : "No rating"}</span>
                                </div>
                                <div class="movie-meta">
                                    <p>${info.Runtime}</p>
                                    <p>${info.Genre}</p>
                                    <button class="watchlist-btn" data-imdbid="${info.imdbID}">Add to Watchlist</button>
                                </div>
                                <p class="movie-plot">${info.Plot}</p>
                            </div>
                        </article>
                        `
                })
                movieList.innerHTML = DOMPurify.sanitize(moviesHTML)
            })
        })
        .catch((error) => {
            movieList.innerHTML =
                `<p class="error-catch">${ERROR_MESSAGE}</p>`
        })
}

function pageChangeHandler() {
    window.location.href = WATCHLIST_PAGE_URL
}

function pagereturnHandler() {
    window.location.href = SEARCH_PAGE_URL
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

if (watchlistContainer){

    if (savedIds.length > 0) {
        const movieDetailPromises = savedIds.map(id =>
            fetch(`https://www.omdbapi.com/?i=${id}&apikey=66a7e2a2`)
                .then(res => res.json())
        );

        Promise.all(movieDetailPromises).then(moviesInfo => {
            let watchlistMoviesHTML = '';
            moviesInfo.forEach(info => {
                watchlistMoviesHTML += 
                    `<article class="movie">
                        <img class="movie-poster" src="${info.Poster && info.Poster !== 'N/A' ? info.Poster : 'https://via.placeholder.com/150x220?text=No+Image'}" alt="poster of ${info.Title}">
                        <div class="movie-info">
                            <div class="movie-title">
                                <h3>${info.Title}</h3>
                                <span class="movie-rating">${info.imdbRating}</span>
                            </div>
                            <div class="movie-meta">
                                <p>${info.Runtime}</p>
                                <p>${info.Genre}</p>
                                <button class="remove-btn" data-imdbid="${info.imdbID}">Remove</button>
                            </div>
                            <p class="movie-plot">${info.Plot}</p>
                        </div>
                    </article>
                    `;
            });
            watchlistContainer.innerHTML = DOMPurify.sanitize(watchlistMoviesHTML);
        });
    } else{
        watchlistContainer.innerHTML = `<p class="empty-state">${emptyMessage}</p>
                                        <a href="index.html" class ="addMovie-btn">Let's add some movies!</a>`
}}

document.body.addEventListener('click', function (e) {
    if (e.target.classList.contains('remove-btn')) {
        const id = e.target.dataset.imdbid
        
        if (watchlist.includes(id)) {
            watchlist = watchlist.filter(item => item !== id)
            localStorage.setItem('watchlist', JSON.stringify(watchlist))
            e.target.textContent = 'Removed'
        }
        window.location.reload()
    }
})