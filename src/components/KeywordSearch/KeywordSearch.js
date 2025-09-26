import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setKeywordFilter } from '../../store/slices/contentSlice';
import './KeywordSearch.css';

const KeywordSearch = () => {
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setKeywordFilter(inputValue));
    }, 400);

    return () => clearTimeout(timer);
  }, [inputValue, dispatch]);

  const handleClear = () => {
    setInputValue('');
  };

  return (
    <div className="keyword-search">
      <div className="search-container">
        <div className="search-input-wrapper">
          <input
            type="text"
            placeholder="Find the items you're looking for"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="search-input"
          />
          {!inputValue && (<i className="fas fa-search search-icon"></i>)}
            
          {inputValue && (
            <button onClick={handleClear} className="clear-btn">
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default KeywordSearch;