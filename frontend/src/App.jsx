import Home from './pages/Home.jsx';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Book Shop</h1>
        <p>React + Axios frontend connected to a FastAPI backend.</p>
      </header>
      <main>
        <Home />
      </main>
    </div>
  );
}

export default App;
