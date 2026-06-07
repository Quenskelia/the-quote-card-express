"use strict"

const elements = {
    quote: document.getElementById("quote"),
    author: document.getElementById("author"),

};

async function getRandomImage() {
    const client_id = "Gqegd5Pu2nilrKAImkTrdaDUpgJHrYQi9lKeMweoWxU";
    const endpoint = `https://api.unsplash.com/photos/random/?client_id=${client_id}`;
    try {
        const response = await fetch(endpoint);
        const returnedData = await response.json()
        const recievedPhotoUrl = returnedData.urls.regular;

        const imgDiv = document.querySelector(".background-img");
        imgDiv.style.backgroundImage = `url(${recievedPhotoUrl})`;
    }    catch (error) {
        console.error(error);
    
    }
}
getRandomImage();

/*const quotes =[
    {
        quote: "All Hands! Abandon ship!",
        author: "Captain Picard",
    },

    {
        quote: "Doh!",
        author: "Homer Simpson",

    },

    {
        quote: "The Internet is the first thing that humanity has built that humanity dones't understand, the largest experiment in anarchy that we have ever had.",
        author: "Eric Schmidt",
    },

    {
        quote: "Tell all who will hear. The Reaper sails for Mars, and he calls for an Iron Rain.", 
        author: "Pierce Brown",
    }
]

function loopThroughQuotes() {
    let quoteIndex = 0;
    setInterval(() => {
        if (quoteIndex < quotes.length) {
            elements.quote.textContent = quotes[quoteIndex].quote;
            elements.author.textContent = quotes[quoteIndex].author;
            quoteIndex++;
        } else {
            quoteIndex = 0;
        }
    }, 3000);
}

setTimeout(loopThroughQuotes, 3000);*/