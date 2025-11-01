import Geocode from 'react-geocode';
import { getDistance } from 'geolib';

Geocode.setApiKey('AIzaSyCdaEawISs5vaSj3c2MUM7G7guQHZD1RGU');
Geocode.setLanguage('fr');
Geocode.setRegion('fr');

Geocode.enableDebug();

const geo = {
  addressToCoordinates: async (address) => {
    try {
      const response = await Geocode.fromAddress(address);
      const coords = response.results[0].geometry.location;
      console.log('addressToCoordinates', address, coords);
      return coords;
    } catch (error) {
      console.error(error);
    }
  },
  distanceTo: (origin, destinationLat, destinationLng) => {
    console.log('DISTANCETO', origin, destinationLat, destinationLng);
    if (origin && destinationLat && destinationLng) {
      const distance = getDistance(
        { latitude: origin.lat, longitude: origin.lng },
        { latitude: destinationLat, longitude: destinationLng }
      );
      console.log('distanceTo', distance);
      if (distance >= 1000) {
        return `${Math.round(distance / 100) / 10} km`;
      } else {
        return `${distance} m`;
      }
    } else {
      console.log('distanceTo: error');
    }
  },
};

export default geo;
