const searchBtn = document.getElementById('search-btn')
const movieList = document.getElementById('movie-list')
const inputText = document.getElementById('movie-title')

searchBtn.addEventListener('click', searchHandler)

function searchHandler(){
    const title =inputText.value
    fetch(`http://www.omdbapi.com/?s=${title}&apikey=66a7e2a2`)
        .then(res => res.json())
        .then(data =>{
            console.log(data)
           data.Search.map((info)=>{
                const {Poster,Title,imdbID} = info
                return  fetch(`http://www.omdbapi.com/?i=${imdbID}&apikey=66a7e2a2`)
                            .then(res => res.json())
                            .then(info =>{
                                movieList.innerHTML += 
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
                                            <button class="watchlist-btn">Watchlist</button>
                                        </div>
                                        <p class="movie-plot">${info.Plot}</p>
                                    </div>
                                </article>
                                `
                            })
            })

            
            
            if(!title){
                return movieList.innerHTML = 'movie not found'
            }
        })
}


