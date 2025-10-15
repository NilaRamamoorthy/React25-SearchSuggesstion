import React, { useState, useMemo } from 'react';

// Sample data (could be replaced with API results)
const namesList = [
  'Alice',
  'Bob',
  'Charlie',
  'David',
  'Daniel',
  'Eve',
  'Eva',
  'Frank',
  'George',
  'Hannah',
  'Isaac',
  'Ivy',
  'Jack',
  'John',
  'Julia',
  'Kyle',
  'Luna',
  'Mason',
  'Nina',
  'Oliver',
  'Oscar',
  'Paul',
  'Quinn',
  'Rachel',
  'Sophia',
  'Sam',
  'Tom',
  'Tina',
  'Uma',
  'Victor',
  'Will',
  'Xander',
  'Yara',
  'Zoe',
];

const SearchSuggestion = () => {
  const [query, setQuery] = useState('');

  // Memoized search results
  const filteredResults = useMemo(() => {
    console.log('Filtering list...'); // to show memoization in action
    const lowercasedQuery = query.toLowerCase();
    return namesList.filter((name) =>
      name.toLowerCase().startsWith(lowercasedQuery)
    );
  }, [query]);

  const handleChange = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div>
      <label>
        Search Name:{' '}
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Type to search..."
        />
      </label>

      <ul style={{ marginTop: '1rem' }}>
        {filteredResults.length === 0 && query ? (
          <li>No results found</li>
        ) : (
          filteredResults.map((name) => <li key={name}>{name}</li>)
        )}
      </ul>
    </div>
  );
};

export default SearchSuggestion;
