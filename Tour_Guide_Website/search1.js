const accessKey = "9UsFtB9wNp3fukBxILP5VaCw827P9VhsG0AOFt2eolo";

const formEl = document.querySelector("form");
const inputEl = document.getElementById("search-input");
const searchResults =document.getElementById(".search-results"); // . for class name
const showMore = document.getElementById("show-more-button");

let inputData = ""; //inputdata will store all the keywords which the user is typing
let page = 1; //Initialize the page number. If user clicks on show mor button then page no. will be increased.

async function searchImages(){
    inputData = inputEl.value; //inputEl stores all the values
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;

    const response = await fetch(url);
    const data = await response.json();
    const results = data.results;

    if (page == 1){
        searchResults.innerHTML = "";
    }

    results.map((result) =>{
        const imageWrapper = document.createElement('div');
        imageWrapper.classList.add("search-result");
        const image = document.createElement('img');
        image.src = result.urls.small;
        image.alt = result.alt_description;
        const imageLink = document.getElementById('a');
        imageLink.href = result.links.innerHTML;
        imageLink.target = "_blank";
        imageLink.textContent = result.alt_description;

        // imageWrapper.appendChild(image);
        // imageWrapper.appendChild(imageLink);
        // searchResults.appendChild(imageWrapper);

        imageLink.appendChild(image);
        imageLink.appendChild(imageLink);
        searchResults.appendChild(imageWrapper);
    });

    page++
    if(page > 1){
        showMore.style.display = "block"; //we changed the property display none from .css file to block
    }
}

formEl.addEventListener("submit", (event) =>{
    event.preventDefault();
    page = 1;
    searchImages();
});

formEl.addEventListener("click", () =>{
    searchImages();
});