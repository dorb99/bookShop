import { useState } from 'react';
// import api from '../api/client.js';

/**
 * TODO: Form to create (or edit) a book.
 *
 * Use api.post('/books', payload) or api.put(`/books/${id}`, payload) directly.
 * Call onCreated / onSaved after a successful submit.
 */
function BookForm({ initialBook = null, onCreated, onSaved }) {
  const [title, setTitle] = useState(initialBook?.title ?? '');
  const [author, setAuthor] = useState(initialBook?.author ?? '');
  const [price, setPrice] = useState(initialBook?.price?.toString() ?? '');
  const [inStock, setInStock] = useState(initialBook?.in_stock ?? true);

  async function handleSubmit(event) {
    event.preventDefault();

    // TODO: Build payload and call the API directly with Axios
    // const payload = { title, author, price: Number(price), in_stock: inStock };
    // await api.post('/books', payload);
    // onCreated?.() or onSaved?.();

    alert('TODO: Implement form submit with api.post or api.put');
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{initialBook ? 'Edit book' : 'Add a book'}</h3>

      <label>
        Title
        <br />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>
      <br />
      <br />

      <label>
        Author
        <br />
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
      </label>
      <br />
      <br />

      <label>
        Price
        <br />
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </label>
      <br />
      <br />

      <label>
        <input
          type="checkbox"
          checked={inStock}
          onChange={(e) => setInStock(e.target.checked)}
        />{' '}
        In stock
      </label>
      <br />
      <br />

      <button type="submit">{initialBook ? 'Save' : 'Add book'}</button>
    </form>
  );
}

export default BookForm;
