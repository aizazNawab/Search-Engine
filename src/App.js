import React, { useState, useEffect } from 'react';
import './App.css';

const API_KEY = 'AIzaSyCNNcdMw7ZwWeWwxYjk1qVjhovIR7kxL2k';
const SEARCH_ENGINE_ID = '36975f6a51a334c3b';

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [searchType, setSearchType] = useState('all'); // 'all' or 'image'
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    const typeParam = searchType === 'image' ? '&searchType=image' : '';
    const response = await fetch(
      `https://www.googleapis.com/customsearch/v1?key=${API_KEY}&cx=${SEARCH_ENGINE_ID}&q=${query}${typeParam}`
    );
    const data = await response.json();
    setResults(data.items || []);
    setSearched(true);
  };

  const handleVoiceSearch = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.start();
    recognition.onresult = (event) => {
      setQuery(event.results[0][0].transcript);
    };
  };

  // Automatically fetch results again when tab (type) changes
  useEffect(() => {
    if (searched) {
      handleSearch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchType]);

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      {/* Dark mode toggle */}
      <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      <div className="main-container">
        {/* Logo */}
        <h1 className="logo">
          <span style={{ color: '#4285F4' }}>S</span>
          <span style={{ color: '#EA4335' }}>e</span>
          <span style={{ color: '#FBBC05' }}>a</span>
          <span style={{ color: '#34A853' }}>r</span>
          <span style={{ color: '#4285F4' }}>c</span>
          <span style={{ color: '#EA4335' }}>h</span>
          <span style={{ color: '#FBBC05' }}>e</span>
          <span style={{ color: '#34A853' }}>s</span>
          <span>-</span>
          <span style={{ color: '#FBBC05' }}>E</span>
          <span style={{ color: '#4285F4' }}>n</span>
          <span style={{ color: '#EA4335' }}>g</span>
          <span style={{ color: '#34A853' }}>i</span>
          <span style={{ color: '#FBBC05' }}>n</span>
          <span style={{ color: '#4285F4' }}>e</span>
        </h1>

        {/* Search Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="search-bar"
        >
          <div className="input-group">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search anything..."
            />
            <button type="button" className="mic-btn" onClick={handleVoiceSearch}>
              🎤
            </button>
          </div>
          <button type="submit" className="search-btn">
            Engine Search
          </button>
        </form>

        {/* Tabs (only show after search) */}
        {results.length > 0 && (
          <div className="tabs">
            <button
              className={searchType === 'all' ? 'tab active' : 'tab'}
              onClick={() => setSearchType('all')}
            >
              All
            </button>
            <button
              className={searchType === 'image' ? 'tab active' : 'tab'}
              onClick={() => setSearchType('image')}
            >
              Images
            </button>
          </div>
        )}

        {/* Results */}
        <div className="results">
          {results.map((item, index) => (
            <div key={index} className="result">
              {searchType === 'all' ? (
                <>
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    <h3>{item.title}</h3>
                  </a>
                  <p>{item.snippet}</p>
                  <a className="link" href={item.link}>
                    {item.link}
                  </a>
                </>
              ) : item.link && item.image ? (
                <a href={item.image.contextLink} target="_blank" rel="noopener noreferrer">
                  <img
                    src={item.link}
                    alt={item.title}
                    style={{ maxWidth: '100%', borderRadius: '10px' }}
                  />
                </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
