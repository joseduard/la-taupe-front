import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import SearchInput from '../components/SearchInput';
import classNames from 'classnames';
import TagPill from './TagPill';
import SearchDistanceSlider from './SearchDistanceSlider';
import CircularProgress from '@material-ui/core/CircularProgress';

import {
  changeSearchQuery,
  changeSearchType,
  searchEstablishments,
  getAllTags,
} from '../actions/establishments';

const mapStateToProps = (state) => ({
  results: state.establishments.search.results,
  inputValue: state.establishments.search.inputValue,
  type: state.establishments.search.type,
  tags: state.establishments.search.tags,
  query: state.establishments.search.query,
  distance: state.establishments.search.distance,
});

const mapDispatchToProps = (dispatch) => ({
  changeSearchQuery: (query) => dispatch(changeSearchQuery(query)),
  searchEstablishments: (distance) => dispatch(searchEstablishments(distance)),
  changeSearchType: (searchType) => dispatch(changeSearchType(searchType)),
  getAllTags: () => dispatch(getAllTags()),
});

const SearchTab = ({
  changeSearchQuery,
  inputValue,
  searchEstablishments,
  changeSearchType,
  type,
  getAllTags,
  tags,
  query,
  distance,
}) => {
  useEffect(() => {
    getAllTags();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    searchEstablishments();
  };

  const handleTagClick = (tag) => {
    changeSearchQuery(tag);
    searchEstablishments(distance);
  };

  const handleSliderClick = () => {
    searchEstablishments(distance);
  };

  return (
    <div className="SearchTab__container">
      <div className="SearchTab">
        <div
          className={classNames({
            SearchTab__tab: true,
            active: type === 'tag',
          })}
          onClick={() => {
            changeSearchType('tag');
          }}
        >
          Tag
        </div>
        <div
          className={classNames({
            SearchTab__tab: true,
            active: type === 'address',
          })}
          onClick={() => {
            changeSearchType('address');
          }}
        >
          Lieu
        </div>
        <div
          className={classNames({
            SearchTab__tab: true,
            active: type === 'name',
          })}
          onClick={() => {
            changeSearchType('name');
          }}
        >
          Nom
        </div>
      </div>
      {type === 'address' && (
        <>
          <SearchInput
            placeholder="Recherche rapide..."
            onChange={(e) => changeSearchQuery(e.target.value)}
            value={inputValue}
            onSubmit={handleSearchSubmit}
          />
        </>
      )}
      {type === 'name' && (
        <>
          <SearchInput
            placeholder="Recherche rapide..."
            onChange={(e) => changeSearchQuery(e.target.value)}
            value={inputValue}
            onSubmit={handleSearchSubmit}
          />
          <SearchDistanceSlider onMouseUp={handleSliderClick} />
        </>
      )}
      <div>
        <div className="SearchTab__tagcontainer">
          {type === 'tag' &&
            tags.map((tag) => (
              <TagPill
                name={tag.name}
                onClick={() => {
                  handleTagClick(tag.name);
                }}
                isActive={tag.name === query ? true : false}
              />
            ))}
        </div>
        {type === 'tag' && (
          <SearchDistanceSlider onMouseUp={handleSliderClick} />
        )}
      </div>
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(SearchTab);
