import { ToDoService } from "./service.js";

window.addEventListener('load',bindEvents);

// Good: Define at top so available everywhere
const newQuoteBtn = document.getElementById('new-quote-btn');
const quoteText = document.getElementById('quote');
const quoteAuthor = document.getElementById('author');

window.addEventListener('load', bindEvents);

function bindEvents() {
    newQuoteBtn.addEventListener('click', displayQuote);
    displayQuote();
}



async function displayQuote() {
    try {
        // UI Loading State
        newQuoteBtn.textContent = "Loading...";
        newQuoteBtn.disabled = true;

        // Call Service
        const quoteModel = await ToDoService.getQuote();
        console.log(quoteModel);

        // Update View
        quoteText.textContent = `"${quoteModel.quote}"`;
        quoteAuthor.textContent = `- ${quoteModel.author}`;

    } catch (error) {
        console.error(error);
        quoteText.textContent = "Failed to fetch quote.";
        
    } finally {
        // Reset UI State
        newQuoteBtn.textContent = "New Quote";
        newQuoteBtn.disabled = false;
    }
}
