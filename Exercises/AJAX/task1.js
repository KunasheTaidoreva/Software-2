"use strict";

let form= document.querySelector("#form");
let input = document.querySelector("#query");
let results= document.querySelector("#results");

form.addEventListener("submit", function(event){
    event.preventDefault();
    async function shows(){
        let video = await fetch(`https://api.tvmaze.com/search/shows?q=${input.value}`);
        //converting data retrieved into JavaScript so that l can manipulate the data
        let data = await video.json();
        console.log(data);
        //clearing any previous data that was already displayed on the page that might be irrelevant to the searched information
        results.innerHTML="";

    //Accessing data and appending each searched result into an article inside the div class 
    for (let i=0;i<data.length;i++){
        let article = document.createElement("article");
        let heading = document.createElement("h2");
        heading.textContent = data[i].show.name;
        article.appendChild(heading);
        //creating a link for element for each element
        let link = document.createElement("a");
        link.setAttribute("href", data[i].show.url);
        link.setAttribute("target","_blank");
        link.textContent= data[i].show.url;
        article.appendChild(link);
        //presenting the medium name 
        let image = document.createElement("img");
        image.setAttribute("alt",data[i].show.name);
        let medium = data[i].show.image?.medium;
        if (medium) {
            image.src = medium;
            article.appendChild(image);
        }
        
        //creating a summary in a div element
        let Summary= document.createElement("div");
        let content =data[i].show.summary;
        Summary.innerHTML=content;
        article.appendChild(Summary);
    results.appendChild(article);
    }
    }
    shows();

    
})

