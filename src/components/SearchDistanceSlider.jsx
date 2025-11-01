import React from 'react';
import { connect } from 'react-redux';
import { changeSearchDistance } from '../actions/establishments';
import { SvgIcon } from '@material-ui/core';

import LocationSearchingIcon from '@material-ui/icons/LocationSearching';

const mapStateToProps = (state) => ({
  distance: state.establishments.search.distance / 1000,
});

const mapDispatchToProps = (dispatch) => ({
  changeSearchDistance: (distance) =>
    dispatch(changeSearchDistance(distance * 1000)),
});

const SearchDistanceSlider = ({
  distance,
  changeSearchDistance,
  onMouseUp,
}) => {
  const handleChange = (e) => {
    changeSearchDistance(e.target.value);
  };
  return (
    <div className="SearchDistanceSlider">
      <span className="SearchDistanceSlider__title">Rayon de recherche</span>
      <div className="SearchDistanceSlider__container">
        <SvgIcon component={LocationSearchingIcon} />
        <div className="label">{distance} km</div>
        <input
          onMouseUp={onMouseUp}
          className="slider"
          onChange={handleChange}
          value={distance}
          type="range"
          min="5"
          step="5"
          max="1000"
          class="slider"
        />
      </div>
    </div>
  );
};
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(SearchDistanceSlider);
