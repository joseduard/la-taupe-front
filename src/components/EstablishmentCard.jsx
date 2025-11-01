import React from 'react';
import TagPill from './TagPill';
import EstablishmentEventCard from './EstablishmentEventCard';
import Flip from 'react-reveal/Flip';

import { SvgIcon } from '@material-ui/core';
import DirectionsWalkIcon from '@material-ui/icons/DirectionsWalk';
import BeachAccessIcon from '@material-ui/icons/BeachAccess';
import SettingsIcon from '@material-ui/icons/Settings';
import { useHistory } from 'react-router-dom';
import { Link } from 'react-router-dom';
import IconButton from '../components/IconButton';

const EstablishmentCard = ({ establishment, distance, pro }) => {
  const history = useHistory();

  const handleTagClick = (tagName) => {
    history.push(`/search/tag/${tagName}`);
  };

  const handleButtonClick = () => {
    history.push(`/dashboard/${establishment.id}`);
  };

  return (
    <div className="EstablishmentCard">
      {pro === true && (
        <IconButton
          icon={SettingsIcon}
          color={1}
          content="Gérer"
          onClick={handleButtonClick}
        />
      )}
      {establishment && (
        <>
          <div className="EstablishmentCard__picture">
            <img
              className="EstablishmentCard__picture"
              src={
                establishment.pictures[0]
                  ? establishment.pictures[0].picture_path
                  : ''
              }
              alt=""
            />
          </div>
          <div className="EstablishmentCard__background">
            <img
              src={
                establishment.pictures[0]
                  ? establishment.pictures[0].picture_path
                  : ''
              }
              alt=""
            ></img>
          </div>
          <div className="EstablishmentCard__desc">
            <div>
              <Link to={'/establishment/' + establishment.id}>
                <div className="EstablishmentCard__desc--title">
                  <Flip top cascade>
                    {establishment.name}
                  </Flip>
                </div>
              </Link>
              <div className="EstablishmentCard__desc--infos">
                {distance && (
                  <span className="item">
                    <SvgIcon component={DirectionsWalkIcon} />
                    {distance}
                  </span>
                )}
                <span className="item">
                  <SvgIcon component={BeachAccessIcon} />
                  {establishment.sitting_places
                    ? establishment.sitting_places
                    : 'Aucune place disponible'}
                </span>
              </div>
              <div className="TagCard">
                {establishment.tags[0] &&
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
            {establishment.events[0] &&
              establishment.events.map((event) => (
                <Link to={'/establishment/' + establishment.id}>
                  <EstablishmentEventCard
                    picture_path={event ? event.event_picture : ''}
                    name={event ? event.name : ''}
                    time={event ? event.date : ''}
                  />
                </Link>
              ))}
          </div>
        </>
      )}
    </div>
  );
};

export default EstablishmentCard;
