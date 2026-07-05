/**
 * TODO: Display a single book and actions (edit / delete).
 *
 * Book shape: { id, title, author, price, in_stock }
 */
function BookCard({ book, onUpdated, onDeleted }) {
  return (
    <article className="card">
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>Price: ${book.price.toFixed(2)}</p>
      <p>{book.in_stock ? 'In stock' : 'Out of stock'}</p>
      <p className="todo-note">
        TODO: Add Edit and Delete buttons. Use <code>api.put</code> and{' '}
        <code>api.delete</code>, then call onUpdated / onDeleted.
      </p>
    </article>
  );
}

export default BookCard;
