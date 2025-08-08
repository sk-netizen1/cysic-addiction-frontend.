
import { useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [username, setUsername] = useState('vasu_web3');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const checkAddiction = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/check`, { username });
      setResult(res.data);
    } catch (err) {
      setResult({ error: 'Something went wrong' });
    }
    setLoading(false);
  };

  return (
    <div style={{ textAlign: 'center', padding: '2rem', backgroundImage: 'url(/bg.png)', backgroundSize: 'cover', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '2rem', color: '#fff' }}>Cysic Addiction Checker</h1>
      <p style={{ color: '#fff' }}>Made by @vasu_web3</p>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter X username" style={{ padding: '0.5rem', margin: '1rem' }} />
      <button onClick={checkAddiction} style={{ padding: '0.5rem 1rem' }}>Check</button>
      {loading && <p>Loading...</p>}
      {result && (
        <div style={{ marginTop: '1rem', color: '#fff' }}>
          <h2>{result.label}</h2>
          <p>Score: {result.score}</p>
          <button onClick={() => navigator.share({ text: `My Cysic addiction score is ${result.score}: ${result.label}` })}>
            Share
          </button>
        </div>
      )}
    </div>
  );
}
