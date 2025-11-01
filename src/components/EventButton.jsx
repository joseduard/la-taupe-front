import React from 'react';
import dateUtil from '../utils/date';

const EventButton = ({ id, name, establishment, picture_path, date }) => {
  const hours = dateUtil.convertTimestampToHoursMinutes(date);
  const dayMonth = dateUtil.convertTimestampToDayMonth(date);
  const today = new Date(Date.now());

  const eventTime = new Date(date);

  const isToday =
    eventTime.getDate() === today.getDate() &&
    eventTime.getMonth() === today.getMonth()
      ? true
      : false;
  let eventTimeLabel;
  if (isToday) {
    eventTimeLabel = (
      <div className="EventButton__desc--date">Aujourd'hui à {hours}</div>
    );
  } else {
    eventTimeLabel = (
      <div className="EventButton__desc--date">
        le {dayMonth} à {hours}
      </div>
    );
  }

  return (
    <div className="EventButton">
      <div className="EventButton__background">
        <img src={picture_path} alt="" />
      </div>
      <div className="EventButton__desc">
        <div className="EventButton__desc--title">{name}</div>
        <div className="EventButton__desc--establishment">{establishment}</div>
        {eventTimeLabel}
      </div>
    </div>
  );
};

export default EventButton;
