/**
 * Axios — HTTP client for talking to our FastAPI backend
 *
 * Axios sends requests from the browser (React) to the server (FastAPI).
 * We create ONE shared instance (`api`) so every component uses the same base URL.
 *
 * Usage in a component:
 *   import api from '../api/client.js';
 *   const response = await api.get('/books');
 *   const books = response.data;
 */

import axios from 'axios';

// baseURL is prepended to every request path.
// Example: api.get('/books') → GET http://localhost:8000/api/books
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
});

export default api;

/* -------------------------------------------------------------------------- */
/*  Axios request patterns */
/* -------------------------------------------------------------------------- */

// --- GET: read data from the server (no body) -------------------------------

// List all books
// const response = await api.get('/books');
// const books = response.data;  // axios puts the JSON body in .data

// Get one book by id (id goes in the URL)
// const bookId = 1;
// const response = await api.get(`/books/${bookId}`);
// const book = response.data;

// Health check (used on Home page)
// const response = await api.get('/health');
// console.log(response.data.status);  // "ok"


// --- POST: create something new (send JSON body) ----------------------------

// const newBook = {
//   title: 'The Hobbit',
//   author: 'J.R.R. Tolkien',
//   price: 14.99,
//   in_stock: true,
// };
// const response = await api.post('/books', newBook);
// const created = response.data;  // server returns the book with id


// --- PUT: update an existing resource (send only fields that change) --------

// const bookId = 1;
// const updates = { price: 9.99, in_stock: false };
// const response = await api.put(`/books/${bookId}`, updates);
// const updated = response.data;


// --- DELETE: remove a resource (no body, often returns 204 No Content) ------

// const bookId = 1;
// await api.delete(`/books/${bookId}`);
// no response.data needed for 204


// --- Error handling (use try/catch in async functions) ----------------------

// try {
//   const response = await api.get('/books');
//   setBooks(response.data);
// } catch (error) {
//   // Server responded with 4xx/5xx — details often in error.response
//   if (error.response) {
//     console.log(error.response.status);   // e.g. 404
//     console.log(error.response.data);     // e.g. { detail: "Book not found" }
//   } else {
//     // Network error — backend not running, wrong URL, CORS, etc.
//     console.log(error.message);
//   }
// }
