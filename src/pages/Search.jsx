import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useParams, useLocation } from 'react-router-dom';
import { SvgIcon } from '@material-ui/core';
import geo from '../utils/geo';
import SearchTab from '../components/SearchTab';
import MainToolbar from '../components/MainToolbar';
import Header from '../components/Header';
import Fade from 'react-reveal/Fade';
import EstablishmentCard from '../components/EstablishmentCard';
import CircularProgress from '@material-ui/core/CircularProgress';
import SentimentVeryDissatisfiedOutlinedIcon from '@material-ui/icons/SentimentVeryDissatisfiedOutlined';
import {
  changeSearchQuery,
  changeSearchType,
  searchEstablishments,
} from '../actions/establishments';
import { setUserPosition } from '../actions/user';

const mapStateToProps = (state) => ({
  results: state.establishments.search.results,
  inputValue: state.establishments.search.inputValue,
  isAuth: state.user.auth.isAuth,
  isLoading: state.establishments.search.loading,
  userPosition: state.user.position,
  distance: state.establishments.distance,
});

const mapDispatchToProps = (dispatch) => ({
  setUserPosition: (position) => dispatch(setUserPosition(position)),
  changeSearchQuery: (query) => dispatch(changeSearchQuery(query)),
  changeSearchType: (searchType) => dispatch(changeSearchType(searchType)),
  searchEstablishments: (distance) => dispatch(searchEstablishments(distance)),
});

const Search = ({
  results,
  changeSearchQuery,
  changeSearchType,
  searchEstablishments,
  isLoading,
  userPosition,
  setUserPosition,
  distance,
}) => {
  const { type, query } = useParams();
  const location = useLocation();
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        const userPosition = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserPosition(userPosition);
      });
    }
    if (query && type) {
      console.log(query, type);
      changeSearchQuery(query);
      changeSearchType(type);
      searchEstablishments(distance);
    }
  }, [location.key]);

  return (
    <div className="Search">
      <Header />
      <SearchTab />
      {isLoading && <CircularProgress />}

      {results == false && isLoading == false ? (
        <div className="Search__error">
          <SvgIcon component={SentimentVeryDissatisfiedOutlinedIcon} />
          <h2>Aucun résultat</h2>
        </div>
      ) : (
        results.map((result) => {
          let distance;
          if (userPosition.lat && userPosition.lng) {
            distance = geo.distanceTo(userPosition, result.lat, result.lng);
          } else {
            distance = 'Calcul impossible';
          }
          return (
            <Fade key={result.id}>
              <EstablishmentCard establishment={result} distance={distance} />
            </Fade>
          );
        })
      )}
      <MainToolbar />
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(Search);
