import React from 'react';
import date from '../utils/date';
import DoubleArrowIcon from '@material-ui/icons/DoubleArrow';
import { SvgIcon } from '@material-ui/core';

const EstablishmentEventCard = ({ name, time, picture_path, description }) => {
  const today = new Date(Date.now());

  const hours = date.convertTimestampToHoursMinutes(time);
  const dayMonth = date.convertTimestampToDayMonth(time);

  const eventTime = new Date(time);

  const isOutdated = eventTime < today ? true : false;
  const isToday =
    eventTime.getDate() === today.getDate() &&
    eventTime.getMonth() === today.getMonth()
      ? true
      : false;
  let eventTimeLabel;
  if (isOutdated) {
    eventTimeLabel = (
      <div className="EstablishmentEventCard__date">Terminé</div>
    );
  } else if (isToday) {
    eventTimeLabel = (
      <div className="EstablishmentEventCard__date">
        <span className="today">
          <SvgIcon component={DoubleArrowIcon} /> Aujourd'hui à {hours}
        </span>
      </div>
    );
  } else {
    eventTimeLabel = (
      <div className="EstablishmentEventCard__date">
        le {dayMonth} à {hours}
      </div>
    );
  }
  return (
    <div className="EstablishmentEventCard">
      <div className="EstablishmentEventCard__container">
        <img src={picture_path} alt="" />
        <div className="EstablishmentEventCard__desc">
          <div className="EstablishmentEventCard__name">{name}</div>
          {eventTimeLabel}
        </div>
      </div>
      {description && (
        <div className="EstablishmentEventCard__desc-content">
          {description}
        </div>
      )}
    </div>
  );
};

export default EstablishmentEventCard;
