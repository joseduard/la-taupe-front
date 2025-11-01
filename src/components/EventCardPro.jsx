import React from 'react';

const EventCardPro = ({ id, name, time, description, picture_path }) => {
  const eventHours = new Date(time).getHours();
  return (
    <div className="EventCardPro">
      <div>
        {/* <SvgIcon component={MusicNoteIcon} /> */}
        <img className="EventCardPro__icon" src={picture_path} alt="" />
      </div>
      <div className="EventCardPro__info">
        <h1 className="EventCardPro__info--name">{name}</h1>
        <span className="EventCardPro__info--time">{eventHours + 'h'}</span>
        <p className="EventCardPro__info--desc">{description}</p>
      </div>
    </div>
  );
};

export default EventCardPro;
