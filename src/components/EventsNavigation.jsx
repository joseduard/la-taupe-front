import React from 'react';
import EventButton from './EventButton';
import Fade from 'react-reveal/Fade';
import { Link } from 'react-router-dom';

const EventsNavigation = ({ events }) => {
  return (
    <div className="EventsNavigation">
      {events ? (
        events.map((event) => (
          <Fade key={event.id}>
            <Link to={'/establishment/' + event.establishment.id}>
              <EventButton
                name={event.name}
                establishment={event.establishment.name}
                picture_path={event.event_picture}
                date={event.date}
              />
            </Link>
          </Fade>
        ))
      ) : (
        <div>Aucun évènement aujourd'hui</div>
      )}
    </div>
  );
};

export default EventsNavigation;
