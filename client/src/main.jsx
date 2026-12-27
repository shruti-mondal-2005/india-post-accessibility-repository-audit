import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import './styles.css';

function App() {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (!value.trim()) {
      setStatus('Enter a consignment number before searching.');
      return;
    }
    setStatus('Searching for consignment ' + value.trim() + '…');
    try {
      const r = await fetch('http://localhost:3001/api/tracking?number=' + encodeURIComponent(value.trim()));
      const data = await r.json();
      setStatus(data.message);
    } catch {
      setStatus('The tracking service is unavailable. Please try again.');
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="shell">
          <p className="eyebrow">Accessible service prototype</p>
          <h1>Track a consignment</h1>
          <p>First vertical feature slice for the RabTech architecture audit.</p>
        </div>
      </header>

      <main id="main" className="shell">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumbs">
            <li><a href="/">Home</a></li>
            <li aria-current="page">Track a consignment</li>
          </ol>
        </nav>

        <section aria-labelledby="tracking-heading" className="card">
          <h2 id="tracking-heading">Track your postal item</h2>
          <p id="tracking-help">Enter the consignment number printed on your receipt.</p>

          <form onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="consignment-number">Consignment number</label>
              <input
                id="consignment-number"
                name="consignmentNumber"
                value={value}
                onChange={e => setValue(e.target.value)}
                aria-describedby="tracking-help"
                inputMode="text"
                autoComplete="off"
              />
            </div>

            <button type="submit">Search tracking status</button>
          </form>

          <p className="status" role="status" aria-live="polite">{status}</p>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
