import BookCard from './BookCard.jsx';

/**
 * TODO: Render a list of books from the API.
 *
 * Props you may want:
 * - books: array of book objects
 * - onUpdated: callback after a book is edited
 * - onDeleted: callback after a book is deleted
 */
function BookList({ books = [], onUpdated, onDeleted }) {
  if (books.length === 0) {
    return <p>No books yet. Add one with the form above.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} onUpdated={onUpdated} onDeleted={onDeleted} />
        </li>
      ))}
    </ul>
  );
}

export default BookList;
