import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useHistory } from 'react-router';
import geo from '../utils/geo';
import Fade from 'react-reveal/Fade';

import SearchInput from '../components/SearchInput';
import TagsNavigation from '../components/TagsNavigation';
import Map from '../components/Map';
import EventsNavigation from '../components/EventsNavigation';
import EstablishmentCard from '../components/EstablishmentCard';
import MainToolbar from '../components/MainToolbar';
import TodayRoundedIcon from '@material-ui/icons/TodayRounded';
import LocationOnIcon from '@material-ui/icons/LocationOn';
import { SvgIcon } from '@material-ui/core';
import ModalConnexion from '../pages/ModalConnexion';
import CircularProgress from '@material-ui/core/CircularProgress';
import {
  getLatestEvents,
  changeHomeSearchInputValue,
  getAllEstablishments,
  searchEstablishments,
} from '../actions/establishments';

import { setUserPosition } from '../actions/user';
import Header from '../components/Header';

const mapStateToProps = (state) => ({
  state: state,
  email: state.user.auth.emailInputValue,
  password: state.user.auth.passwordInputValue,
  inputValue: state.establishments.home.searchInputValue,
  latestEvents: state.establishments.home.events,
  establishments: state.establishments.home.establishments,
  isAuth: state.user.auth.isAuth,
  userPosition: state.user.position,
});

const mapDispatchToProps = (dispatch) => ({
  setUserPosition: (position) => dispatch(setUserPosition(position)),
  changeInputValue: (e) => dispatch(changeHomeSearchInputValue(e.target.value)),
  getLatestEvents: () => dispatch(getLatestEvents()),
  getAllEstablishments: (distance, limit) =>
    dispatch(getAllEstablishments(distance, limit)),
  searchEstablishments: () => dispatch(searchEstablishments()),
});

const Home = ({
  getLatestEvents,
  getAllEstablishments,
  latestEvents,
  changeInputValue,
  inputValue,
  establishments,
  isAuth,
  email,
  password,
  searchEstablishments,
  userPosition,
  setUserPosition,
}) => {
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        const userPosition = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserPosition(userPosition);
      });
      setTimeout(() => {
        getAllEstablishments(10000000, 10);
      }, 200);
    } else {
      getAllEstablishments(null, 10);
    }
    getLatestEvents();
  }, []);

  const history = useHistory();
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    searchEstablishments();
    history.push('/search');
  };

  let token = localStorage.getItem('token');
 
  if (!token) {
    return <ModalConnexion email={email} password={password} />;
  }

  return (
    <div className="Home">
      <Header />
      <SearchInput
        placeholder="Recherche rapide..."
        onChange={changeInputValue}
        value={inputValue}
        onSubmit={handleSearchSubmit}
      />
      <TagsNavigation />
      {establishments && (
        <>
          <div className="Map" id="map" />

          <Map
            establishments={establishments}
            position={{
              lat: parseFloat(userPosition.lat),
              lng: parseFloat(userPosition.lng),
            }}
            zoom={15}
          />
        </>
      )}
      <div className="Home__category">
        <SvgIcon component={TodayRoundedIcon} />À venir
      </div>
      {latestEvents == false && <CircularProgress />}
      <EventsNavigation events={latestEvents} />

      <div className="Home__category">
        <SvgIcon component={LocationOnIcon} />À proximité
      </div>
      <div className="EstablishmentContainer">
        {establishments == false && <CircularProgress />}
        {establishments.map((establishment) => {
          let distance;
          if (userPosition.lat && userPosition.lng) {
            distance = geo.distanceTo(
              userPosition,
              establishment.lat,
              establishment.lng
            );
          }
          return (
            <Fade key={establishment.id}>
              <EstablishmentCard
                establishment={establishment}
                distance={distance}
              />
            </Fade>
          );
        })}
      </div>
      <MainToolbar />
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(Home);
