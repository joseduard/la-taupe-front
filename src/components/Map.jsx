import React, { useEffect } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { useHistory } from 'react-router-dom';
const Map = ({ establishments, position, zoom }) => {
  const history = useHistory();

  const handleMapClick = (id) => {
    history.push(`/establishment/${id}`);
  };

  useEffect(() => {
    const loader = new Loader({
      apiKey: 'AIzaSyCdaEawISs5vaSj3c2MUM7G7guQHZD1RGU',
      version: 'weekly',
    });
    loader.load().then(() => {
      if (establishments && position && zoom) {
        setTimeout(() => {
          const map = new window.google.maps.Map(
            document.getElementById('map'),
            {
              center: position,
              zoom: zoom,
            }
          );
          console.log('position props', position);
          console.log('props esta', establishments);
          establishments.forEach((establishment) => {
            const image = {
              url: '/images/pin.png',
              scaledSize: new window.google.maps.Size(60, 60),
            };
            const marker = new window.google.maps.Marker({
              position: {
                lat: parseFloat(establishment.lat),
                lng: parseFloat(establishment.lng),
              },
              map: map,
              title: establishment.name,
              icon: image,
            });
            marker.addListener('click', () => {
              handleMapClick(establishment.id);
            });
            console.log('marker', marker);
          });
        }, 1000);
      }
    });
  }, [establishments]);
  return <></>;
};

export default Map;
