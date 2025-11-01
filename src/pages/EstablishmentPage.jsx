/* eslint-disable react/jsx-no-comment-textnodes */
/* eslint-disable no-undef */
import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { useHistory } from 'react-router';
import Fade from 'react-reveal/Fade';
import Flip from 'react-reveal/Flip';

import MainToolbar from '../components/MainToolbar';
import geo from '../utils/geo';
import IconButton from '../components/IconButton';
import TagPill from '../components/TagPill';
import EstablishmentEventCard from '../components/EstablishmentEventCard';
import Map from '../components/Map';
import Header from '../components/Header';

import FavoriteIcon from '@material-ui/icons/Favorite';
import { SvgIcon } from '@material-ui/core';
import DirectionsWalkIcon from '@material-ui/icons/DirectionsWalk';
import BeachAccessIcon from '@material-ui/icons/BeachAccess';
import LocationOnIcon from '@material-ui/icons/LocationOn';
import ThumbUpIcon from '@material-ui/icons/ThumbUp';
import PhoneIcon from '@material-ui/icons/Phone';
import AlternateEmailIcon from '@material-ui/icons/AlternateEmail';
import CircularProgress from '@material-ui/core/CircularProgress';

import { getEstablishmentInfo } from '../actions/establishments';
import {
  setUserPosition,
  changeUserFavorites,
  getUserInfo,
} from '../actions/user';

const mapStateToProps = (state) => ({
  establishment: state.establishments.establishment,
  userPosition: state.user.position,
  token: state.user.token,
  isInFavorites: state.establishments.isInFavorites,
  favUsersIds: state.establishments.favoritesUsers,
  userInfo: state.user.userInfo,
});

const mapDispatchToProps = (dispatch) => ({
  getUserInfo: () => dispatch(getUserInfo()),
  setUserPosition: (position) => dispatch(setUserPosition(position)),
  getEstablishmentInfo: (id) => dispatch(getEstablishmentInfo(id)),
  handleFavoritesButtonClick: (id) => dispatch(changeUserFavorites(id)),
});

const EstablishmentPage = ({
  establishment,
  getEstablishmentInfo,
  setUserPosition,
  userPosition,
  token,
  isInFavorites,
  userInfo,
  handleFavoritesButtonClick,
  getUserInfo,
}) => {
  const { id } = useParams();

  useEffect(() => {
    getUserInfo();
    navigator.geolocation.getCurrentPosition((position) => {
      const userPosition = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };
      setUserPosition(userPosition);
    });

    getEstablishmentInfo(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const history = useHistory();

  // let token = localStorage.getItem('token');
  const clearToken = () => {
    token = null;
    localStorage.clear();
    history.go(0);
  };
  const handleTagClick = (tagName) => {
    history.push(`/search/tag/${tagName}`);
  };

  const calcDistance = (origin, destination) => {
    const distance = geo.distanceTo(origin, destination.lat, destination.lng);
    console.log('CALCDISTANCE', distance);
    return distance;
  };

  let directionUrl;
  if (establishment) {
    directionUrl = `https://maps.google.com/?daddr=${establishment.lat},${establishment.lng}`;
  }

  return (
    <div className="EstablishmentPage">
      <Header />
      {!establishment && (
        <div>
          <CircularProgress />
        </div>
      )}
      {establishment && (
        <>
          <Fade bottom>
            <div className="EstablishmentPage__title">
              <Flip top cascade>
                {establishment.name}
              </Flip>
              <div className="EstablishmentPage__info">
                <div className="EstablishmentPage__info--container">
                  <Fade left>
                    <div className="EstablishmentPage__info--icon">
                      <SvgIcon component={DirectionsWalkIcon} />
                      {calcDistance(userPosition, establishment)}
                    </div>
                  </Fade>
                  <Fade right>
                    <div className="EstablishmentPage__info--icon">
                      <SvgIcon component={BeachAccessIcon} />
                      {establishment.sitting_places
                        ? establishment.sitting_places + ' places'
                        : 'Aucune place disponible'}
                    </div>
                  </Fade>
                </div>

                {token !== '' && (
                  <div className="EstablishmentPage__info--fav">
                    {userInfo && userInfo.role === 'user' && (
                      <IconButton
                        icon={FavoriteIcon}
                        color={1}
                        outline={!isInFavorites ? false : true}
                        content={
                          !isInFavorites
                            ? 'Ajouter aux favoris'
                            : 'Supprimer des favoris'
                        }
                        onClick={() => handleFavoritesButtonClick(id)}
                      />
                    )}
                    {/* <IconButton //TODO V2 ?
                  icon={LocalBarIcon}
                  color={1}
                  //outline={true}
                  content={'Signaler des places disponibles'}
                  //onClick={function}
                /> */}
                  </div>
                )}
              </div>
            </div>
          </Fade>

          <div className="EstablishmentPicture">
            {establishment.pictures && (
              <Fade>
                <img
                  className="picture"
                  src={establishment.pictures[0].picture_path}
                  alt=""
                />
              </Fade>
            )}
            <div className="EstablishmentPicture__icon">
              <a href={directionUrl}>
                <IconButton
                  icon={LocationOnIcon}
                  color={2}
                  content={establishment.address}
                />
              </a>
              {establishment.favoritesUsers && (
                <span className="EstablishmentPicture__icon--ThumbUpIcon">
                  <IconButton
                    icon={ThumbUpIcon}
                    color={2}
                    content={establishment.favoritesUsers.length}
                  />
                </span>
              )}
            </div>

            <Fade>
              <div className="EstablishmentPicture__tag">
                <div className="TagCard">
                  {establishment.tags &&
                    establishment.tags.map((tag) => (
                      <TagPill
                        key={tag.id}
                        name={tag.name}
                        onClick={() => {
                          handleTagClick(tag.name);
                        }}
                      />
                    ))}
                </div>
              </div>
            </Fade>
          </div>
          <div>
            {establishment.events &&
              establishment.events.map((event) => (
                <EstablishmentEventCard
                  key={event.id}
                  picture_path={event ? event.event_picture : ''}
                  name={event ? event.name : ''}
                  time={event ? event.date : ''}
                  description={event ? event.description : ''}
                />
              ))}
          </div>
          <div className="EstablishmentDescription">
            <h1 className="EstablishmentDescription__title">DESCRIPTION</h1>
            <div className="EstablishmentDescription__text">
              {establishment.description}
            </div>
          </div>
          <div className="EstablishmentContact">
            <span>
              <IconButton
                icon={PhoneIcon}
                color={2}
                content={establishment.phone}
              />
            </span>
            <span>
              <IconButton
                icon={AlternateEmailIcon}
                color={2}
                content={establishment.email}
              />
            </span>
          </div>
          <div className="Map" id="map" />
          {establishment.lng && establishment.lat && (
            <Map
              zoom={15}
              establishments={[establishment]}
              position={{
                lng: parseFloat(establishment.lng),
                lat: parseFloat(establishment.lat),
              }}
            />
          )}

          <div className="Toolbar">
            <MainToolbar />
          </div>
        </>
      )}
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(EstablishmentPage);
