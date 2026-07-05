import { useEffect, useState } from 'react';
import api from '../api/client.js';
import BookList from '../components/BookList.jsx';
import BookForm from '../components/BookForm.jsx';

function Home() {
  const [healthStatus, setHealthStatus] = useState('checking');
  const [healthError, setHealthError] = useState(null);
  const [books, setBooks] = useState([]);
  const [booksLoading, setBooksLoading] = useState(false);
  const [booksError, setBooksError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function checkHealth() {
      try {
        const response = await api.get('/health');
        if (!cancelled) {
          setHealthStatus(response.data.status);
          setHealthError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setHealthStatus('error');
          setHealthError(error.message);
        }
      }
    }

    checkHealth();

    return () => {
      cancelled = true;
    };
  }, []);

  async function bringBooks() {
    setBooksLoading(true);
    setBooksError(null);

    try {
      const response = await api.get('/books');
      setBooks(response.data);
    } catch (error) {
      setBooksError(error.message);
      setBooks([]);
    } finally {
      setBooksLoading(false);
    }
  }

  return (
    <div>
      <section className="card">
        <h2>Backend connection</h2>
        {healthStatus === 'checking' && <p>Checking API health…</p>}
        {healthStatus === 'ok' && (
          <p className="status-ok">API is running (status: ok)</p>
        )}
        {healthStatus === 'error' && (
          <p className="status-error">
            Could not reach the API. Is the backend running on port 8000?
            {healthError ? ` (${healthError})` : ''}
          </p>
        )}
      </section>

      <section className="card">
        <h2>Book catalog</h2>
        <button type="button" onClick={bringBooks} disabled={booksLoading}>
          {booksLoading ? 'Loading…' : 'Bring Books'}
        </button>
        {booksError && (
          <p className="status-error">Failed to load books: {booksError}</p>
        )}
        <BookList books={books} />
      </section>

      <section className="card">
        <h2>Add a book</h2>
        <p className="todo-note">
          TODO: Finish <code>BookForm</code> — call <code>api.post('/books', payload)</code>{' '}
          and refresh the list after a successful create.
        </p>
        <BookForm onCreated={bringBooks} />
      </section>
    </div>
  );
}

export default Home;
