import { useState } from 'react';
import './SearchBar.css';

function SearchBar() {
  const [query, setQuery] = useState('');

  return (
    <div className="search-shell">
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search campus"
        aria-label="Search"
      />
    </div>
  );
}

export default SearchBar;
