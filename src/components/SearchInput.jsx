import React from 'react';
import { SvgIcon } from '@material-ui/core';
import SearchIcon from '@material-ui/icons/Search';

const SearchInput = ({ onChange, onSubmit, value, placeholder }) => {
  return (
    <div className="SearchInput">
      <form action="submit" onSubmit={onSubmit}>
        <div className="SearchInput__container">
          <input
            type="text"
            placeholder={placeholder}
            onChange={onChange}
            value={value}
          />
          <SvgIcon component={SearchIcon} />
        </div>
      </form>
    </div>
  );
};

export default SearchInput;
