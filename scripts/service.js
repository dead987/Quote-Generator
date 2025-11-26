import QuoteModel from "./model.js";

export const ToDoService = {
    async getQuote(){
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        return new QuoteModel(data.id, data.quote, data.author);
    }
}