const heroTrack = document.querySelector(".hero-track");

const totalSlides = 7;

let currentSlide = 0;

setInterval(() => {

    currentSlide++;

    heroTrack.style.transform =
    `translateX(-${currentSlide * (100 / totalSlides)}%)`;

    if (currentSlide === totalSlides - 1) {

        setTimeout(() => {

            heroTrack.style.transform = "none";

            currentSlide = 0;

            heroTrack.style.transform = "translateX(0)";
            heroTrack.offsetHeight;

            heroTrack.style.transition = "transform 1s ease-in-out";
        }, 1000);
    }
}, 5000);


let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

const watchlistContainer = document.querySelector(".watchlist-container");
const emptyMessage = document.querySelector(".watchlist-empty");
const addButtons = document.querySelectorAll(".watchlist-btn");


function saveWatchlist() {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));

}



function displayWatchlist() {

    watchlistContainer.innerHTML = "";

    emptyMessage.style.display = watchlist.length === 0 ? "block" : "none";

     watchlist.forEach((movie, index) => {

        const card = document.createElement("div");
        card.className = "watchlist-movie";

        const image = document.createElement("img");

        image.src = movie.image;

        const title = document.createElement("h3");

        title.textContent = movie.title;

        const genre = document.createElement("p");

        genre.textContent = movie.genre;

        const removeButton = document.createElement("button");


        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";



        removeButton.onclick = function () {

            watchlist.splice(index, 1);
            saveWatchlist();
            displayWatchlist();
            updateButtons();
        };

        card.append(image, title, genre, removeButton);
        watchlistContainer.appendChild(card);

    });

    updateButtons();
}


function updateButtons() {

    addButtons.forEach(button => {

        const exists = watchlist.some(
            movie => movie.title === button.dataset.title
        );

        button.textContent = exists ? "Added" : "Add to watchlist";
    });
}


addButtons.forEach(button => {

    button.addEventListener("click", function() {

        const title = this.dataset.title;

        const exists = watchlist.some(movie => movie.title === title);


        if (!exists) {

            watchlist.push({

                title: title,
                image: this.dataset.image,
                genre: this.dataset.genre
            });


        } else {

            watchlist = watchlist.filter(movie => movie.title !== title);

        }


        saveWatchlist();
        displayWatchlist();

    });

});


displayWatchlist();