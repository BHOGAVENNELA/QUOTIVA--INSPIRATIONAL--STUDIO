const quotes = [
    {
        text: "Believe in yourself and all that you are.",
        author: "Christian D. Larson",
        category: "Confidence"
    },
    {
        text: "Great things take time. Keep moving forward.",
        author: "Unknown",
        category: "Motivation"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier",
        category: "Success"
    },
    {
        text: "Life is a journey, not a destination.",
        author: "Ralph Waldo Emerson",
        category: "Life"
    },
    {
        text: "Happiness depends upon ourselves.",
        author: "Aristotle",
        category: "Happiness"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan",
        category: "Dreams"
    }
];

let currentQuote = null;

function generateQuote() {
    // Fetch an inspirational quote from REST API
async function fetchOnlineQuote() {
    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        const data = await response.json();

        currentQuote = {
            text: data.quote,
            author: data.author,
            category: "Online Inspiration"
        };

        document.getElementById("quote-text").textContent =
            `"${data.quote}"`;

        document.getElementById("quote-author").textContent =
            `— ${data.author}`;

        document.getElementById("quote-category").textContent =
            "Online Inspiration";

    } catch (error) {
        console.log("Unable to fetch online quote.");
    }
}
    const randomIndex = Math.floor(Math.random() * quotes.length);
    currentQuote = quotes[randomIndex];

    document.getElementById("quote-text").textContent =
        `"${currentQuote.text}"`;

    document.getElementById("quote-author").textContent =
        `— ${currentQuote.author}`;

    document.getElementById("quote-category").textContent =
        currentQuote.category;
}

function copyQuote() {
    if (!currentQuote) return;

    const text = `"${currentQuote.text}" — ${currentQuote.author}`;

    navigator.clipboard.writeText(text)
        .then(() => alert("Quote copied successfully!"))
        .catch(() => alert("Unable to copy the quote."));
}

function filterQuote(category) {
    const filteredQuotes = quotes.filter(
        quote => quote.category === category
    );

    if (filteredQuotes.length === 0) return;

    currentQuote = filteredQuotes[
        Math.floor(Math.random() * filteredQuotes.length)
    ];

    document.getElementById("quote-text").textContent =
        `"${currentQuote.text}"`;

    document.getElementById("quote-author").textContent =
        `— ${currentQuote.author}`;

    document.getElementById("quote-category").textContent =
        currentQuote.category;
}

function saveFavourite() {
    if (!currentQuote) return;

    let favourites = JSON.parse(
        localStorage.getItem("quotiva-favourites")
    ) || [];

    const exists = favourites.some(
        quote => quote.text === currentQuote.text
    );

    if (!exists) {
        favourites.push(currentQuote);
        localStorage.setItem(
            "quotiva-favourites",
            JSON.stringify(favourites)
        );
        alert("Added to favourites!");
    } else {
        alert("Already in favourites!");
    }
}
// Display a quote automatically when the website opens
generateQuote();

