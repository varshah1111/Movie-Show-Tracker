import React, { useState } from 'react';
import EnhancedSearchBar from '../Search/EnhancedSearchBar';
import EnhancedMovieGrid from '../Movies/EnhancedMovieGrid';

const MovieExplorer = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div>
      <EnhancedSearchBar onSearch={setSearchTerm} />
      <EnhancedMovieGrid searchTerm={searchTerm} />
    </div>
  );
};

export default MovieExplorer;
