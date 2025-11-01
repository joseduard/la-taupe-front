import axios from 'axios';
import geo from '../utils/geo';

const API_URL = 'http://localhost:3000';
// "http://ec2-34-204-95-197.compute-1.amazonaws.com";

export const SHOW_LATEST_EVENTS = 'SHOW_LATEST_EVENTS';
export const CHANGE_INPUT_ADD_EVENT = 'CHANGE_INPUT_ADD_EVENT';
export const CHANGE_INPUT_UPDATE_EVENT = 'CHANGE_INPUT_UPDATE_EVENT';
export const EVENT_ADD_ERROR = 'EVENT_ADD_ERROR';
export const EVENT_ADD_SUCCESS = 'EVENT_ADD_SUCCESS';
export const CHANGE_EVENT_PICTURE = 'CHANGE_EVENT_PICTURE';
export const GET_EVENT_DATAS_SUCCESS = 'GET_EVENT_DATAS_SUCCESS';
export const EVENT_UPDATE_SUCCESS = 'EVENT_UPDATE_SUCCESS';
export const EVENT_UPDATE_ERROR = 'EVENT_UPDATE_ERROR';

export const SHOW_ALL_ESTABLISHMENTS = 'SHOW_ALL_ESTABLISHMENTS';
export const CHANGE_INPUT_ESTABLISHMENT_FORM =
  'CHANGE_INPUT_ESTABLISHMENT_FORM';
export const SHOW_ESTABLISHMENT = 'SHOW_ESTABLISHMENT';
export const GET_ESTABLISHMENT_START = 'GET_ESTABLISHMENT_START';

export const CHANGE_SEARCH_INPUT_VALUE = 'CHANGE_SEARCH_INPUT_VALUE';
export const CHANGE_SEARCH_QUERY = 'CHANGE_SEARCH_QUERY';
export const CHANGE_SEARCH_TYPE = 'CHANGE_SEARCH_TYPE';
export const CHANGE_HOME_SEARCHINPUT_VALUE = 'CHANGE_HOME_SEARCHINPUT_VALUE';
export const SEARCH_START = 'SEARCH_START';
export const SHOW_SEARCH_RESULTS = 'SHOW_SEARCH_RESULTS';

export const SHOW_ALL_TAGS = 'SHOW_ALL_TAGS';
export const SELECT_TAG_CLICK = 'SELECT_TAG_CLICK';
export const UNSELECT_TAG_CLICK = 'UNSELECT_TAG_CLICK';
export const CLEAR_TAGS_SELECTOR = 'CLEAR_TAGS_SELECTOR';

export const CREATE_ESTABLISHMENT_ERROR = 'CREATE_ESTABLISHMENT_ERROR';
export const CREATE_ESTABLISHMENT_SUCCESS = 'CREATE_ESTABLISHMENT_SUCCESS';
export const UPDATE_ESTABLISHMENT_ERROR = 'UPDATE_ESTABLISHMENT_ERROR';
export const UPDATE_ESTABLISHMENT_SUCCESS = 'UPDATE_ESTABLISHMENT_SUCCESS';
export const CHANGE_ESTABLISHMENT_PICTURE = 'CHANGE_ESTABLISHMENT_PICTURE';
export const GET_ESTABLISHMENT_DATAS_SUCCESS =
  'GET_ESTABLISHMENT_DATAS_SUCCESS';
export const DELETE_EVENT_SUCCESS = 'DELETE_EVENT_SUCCESS';
export const OPEN_DELETE_DIALOG_ESTABLISHMENT =
  'OPEN_DELETE_DIALOG_ESTABLISHMENT';
export const CLOSE_DELETE_DIALOG_ESTABLISHMENT =
  'CLOSE_DELETE_DIALOG_ESTABLISHMENT';
export const DELETE_ESTABLISHMENT_SUCCESS = 'DELETE_ESTABLISHMENT_SUCCESS';
export const CHANGE_SEARCH_DISTANCE = 'CHANGE_SEARCH_DISTANCE';
//EVENTS
export const getLatestEvents = () => {
  return async (dispatch) => {
    console.log('getLatestEvents');
    try {
      const response = await axios.get(`${API_URL}/event`);
      console.log('DATA', response.data);

      let events = response.data;

      const filteredEvents = [];

      events.forEach((event) => {
        const eventDate = new Date(event.date);
        if (eventDate >= Date.now()) filteredEvents.push(event);
      });
      filteredEvents.sort((a, b) => {
        return new Date(a.date) - new Date(b.date);
      });

      dispatch(showLatestEvents(filteredEvents));
    } catch (error) {
      console.log('authError');
      // dispatch(authError());
    }
  };
};

export const showLatestEvents = (events) => ({
  type: SHOW_LATEST_EVENTS,
  events,
});

export const changeInputEventAdd = (field, newValue) => ({
  type: CHANGE_INPUT_ADD_EVENT,
  field,
  newValue,
});

export const changeInputUpdateEvent = (field, newValue) => ({
  type: CHANGE_INPUT_UPDATE_EVENT,
  field,
  newValue,
});

export const eventAddError = (errorsList) => ({
  type: EVENT_ADD_ERROR,
  errorsList,
});

export const eventAddSuccess = () => ({
  type: EVENT_ADD_SUCCESS,
});

export const eventAdd = (establishmentId) => {
  return async (dispatch, getState) => {
    try {
      const { name, description, date, hour, eventPicture } =
        getState().establishments.eventAdd;
      const { selectedTags } = getState().establishments.tagsSelector;
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);
      formData.append('date', date);
      formData.append('hour', hour);
      formData.append('event_picture', eventPicture);
      formData.append('tags', JSON.stringify(selectedTags));

      const response = await axios.post(
        `${API_URL}/establishment/${establishmentId}/event`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('DATA', response.data);
      dispatch(eventAddSuccess());
    } catch (error) {
      if (error.response.status === 400) {
        dispatch(eventAddError(error.response.data.errors));
        window.scrollTo(0, 0);
      }
    }
  };
};

export const changeEventPicture = (newFile, form) => (dispatch) => {
  if (newFile) {
    const reader = new FileReader();

    reader.onloadend = () => {
      dispatch({
        type: CHANGE_EVENT_PICTURE,
        image: reader.result,
        newFile,
        form,
      });
    };
    reader.readAsDataURL(newFile);
  }
};

export const getEventDatas = (id, eventId) => {
  return async (dispatch) => {
    try {
      const response = await axios.get(
        `${API_URL}/establishment/${id}/event/${eventId}`
      );
      response.data.date = response.data.date.substring(0, 16);
      dispatch(getEventDatasSuccess(response.data));
      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };
};

export const getEventDatasSuccess = (eventDatas) => ({
  type: GET_EVENT_DATAS_SUCCESS,
  eventDatas,
});

export const updateEvent = (eventId, establishmentId) => {
  return async (dispatch, getState) => {
    try {
      const { name, description, date, hour, eventPicture } =
        getState().establishments.eventUpdate;
      const { selectedTags } = getState().establishments.tagsSelector;
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);
      formData.append('date', date);
      formData.append('hour', hour);
      formData.append('event_picture', eventPicture);
      formData.append('tags', JSON.stringify(selectedTags));

      const response = await axios.patch(
        `${API_URL}/establishment/${establishmentId}/event/${eventId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('DATA', response.data);
      dispatch(eventUpdateSuccess());
    } catch (error) {
      if (error.response.status === 400) {
        console.log(error.response.data.errors);
        dispatch(eventUpdateError(error.response.data.errors));
        window.scrollTo(0, 0);
      }
    }
  };
};

export const eventUpdateError = (errorsList) => ({
  type: EVENT_UPDATE_ERROR,
  errorsList,
});

export const eventUpdateSuccess = () => ({
  type: EVENT_UPDATE_SUCCESS,
});

//ESTABLISHMENTS
export const getAllEstablishments = (distance, limit) => {
  //distance en mètres
  return async (dispatch, getState) => {
    const userPosition = getState().user.position;

    console.log('getAllEstablishments');
    try {
      let response;
      if (userPosition.lat && userPosition.lng && distance) {
        response = await axios.get(
          `${API_URL}/establishment?lat=${userPosition.lat}&lng=${userPosition.lng}&distance=${distance}`
        );
      } else {
        response = await axios.get(`${API_URL}/establishment`);
      }
      console.log('DATA', response.data);
      if (limit) {
        response.data.length = limit;
      }
      dispatch(showAllEstablishments(response.data));
    } catch (error) {
      console.log('authError');
    }
  };
};

export const getEstablishmentInfo = (establishmentId) => {
  return async (dispatch) => {
    console.log('getEstablishmentInfo');
    try {
      dispatch(getEstablishmentStart());
      const response = await axios.get(
        `${API_URL}/establishment/${establishmentId}`
      );
      console.log('DATA', response.data);

      const establishment = response.data;

      dispatch(showEstablishment(establishment));
    } catch (error) {
      console.log('authError');
    }
  };
};

export const getEstablishmentStart = () => ({
  type: GET_ESTABLISHMENT_START,
});

export const showEstablishment = (establishment) => ({
  type: SHOW_ESTABLISHMENT,
  establishment,
});

export const createEstablishment = () => {
  return async (dispatch, getState) => {
    const {
      picture,
      name,
      address,
      phone,
      siret,
      email,
      website,
      description,
    } = getState().establishments.createEstablishment;
    const { selectedTags } = getState().establishments.tagsSelector;
    const token = localStorage.getItem('token');
    let geoResponse;
    if (address) {
      geoResponse = await geo.addressToCoordinates(address);
    }

    const formData = new FormData();
    formData.append('picture', picture);
    formData.append('name', name);
    formData.append('address', address);
    formData.append('phone', phone);
    formData.append('siret', siret);
    formData.append('email', email);
    formData.append('website', website);
    formData.append('description', description);
    formData.append('tags', JSON.stringify(selectedTags));
    if (address) {
      formData.append('lng', geoResponse.lng);
      formData.append('lat', geoResponse.lat);
    }

    try {
      const response = await axios.post(`${API_URL}/establishment`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });
      console.log('DATA', response.data);
      dispatch(createEstablishmentSuccess());
    } catch (error) {
      if (error.response && error.response.status === 400) {
        dispatch(createEstablishmentError(error.response.data.errors));
        window.scrollTo(0, 0);
      }
    }
  };
};

export const updateEstablishment = (establishmentId) => {
  return async (dispatch, getState) => {
    const { picture, name, address, phone, email, website, description } =
      getState().establishments.updateEstablishment;
    const { selectedTags } = getState().establishments.tagsSelector;
    const token = localStorage.getItem('token');
    let geoResponse;
    if (address) {
      geoResponse = await geo.addressToCoordinates(address);
    }

    const formData = new FormData();
    formData.append('picture', picture);
    formData.append('name', name);
    formData.append('address', address);
    formData.append('phone', phone);
    formData.append('email', email);
    formData.append('website', website);
    formData.append('description', description);
    formData.append('tags', JSON.stringify(selectedTags));
    if (address) {
      formData.append('lng', geoResponse.lng);
      formData.append('lat', geoResponse.lat);
    }
    try {
      const response = await axios.patch(
        `${API_URL}/establishment/${establishmentId}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('DATA', response.data);
      dispatch(updateEstablishmentSuccess(response.data));
    } catch (error) {
      if (error.response.status === 400) {
        console.log(error.response.data.errors);
        dispatch(updateEstablishmentError(error.response.data.errors));
        window.scrollTo(0, 0);
      }
    }
  };
};

export const createEstablishmentError = (errorsList) => ({
  type: CREATE_ESTABLISHMENT_ERROR,
  errorsList,
});

export const createEstablishmentSuccess = () => ({
  type: CREATE_ESTABLISHMENT_SUCCESS,
});

export const updateEstablishmentError = (errorsList) => ({
  type: UPDATE_ESTABLISHMENT_ERROR,
  errorsList,
});

export const updateEstablishmentSuccess = () => ({
  type: UPDATE_ESTABLISHMENT_SUCCESS,
});

export const changeInputEstablishmentForm = (field, newValue, form) => ({
  type: CHANGE_INPUT_ESTABLISHMENT_FORM,
  field,
  newValue,
  form,
});

export const changeEstablishmentPicture = (newFile, form) => (dispatch) => {
  if (newFile) {
    const reader = new FileReader();

    reader.onloadend = () => {
      dispatch({
        type: CHANGE_ESTABLISHMENT_PICTURE,
        image: reader.result,
        newFile,
        form,
      });
    };
    reader.readAsDataURL(newFile);
  }
};

export const getEstablishmentDatas = (establishmentId) => {
  return async (dispatch) => {
    try {
      const response = await axios.get(
        `${API_URL}/establishment/${establishmentId}`
      );
      console.log(response.data);
      dispatch(getEstablishmentDatasSuccess(response.data));
      dispatch(getAllTags());
    } catch (error) {
      console.log(error);
    }
  };
};

export const getEstablishmentDatasSuccess = (establishmentDatas) => ({
  type: GET_ESTABLISHMENT_DATAS_SUCCESS,
  establishmentDatas,
});

export const showAllEstablishments = (establishments) => ({
  type: SHOW_ALL_ESTABLISHMENTS,
  establishments,
});

export const searchEstablishments = () => {
  return async (dispatch, getState) => {
    dispatch(searchStart()); //pour clean la page de destination d'un etablissement et les résultats de la recherche
    console.log('searchEstablishments');
    const { type, query, distance } = getState().establishments.search;
    const userPosition = getState().user.position;

    try {
      let response;
      if (type === 'address') {
        const coords = await geo.addressToCoordinates(query);
        response = await axios.get(
          `${API_URL}/establishment?lat=${coords.lat}&lng=${
            coords.lng
          }&distance=${10000}`
        );
      } else {
        if (userPosition.lat && userPosition.lng && distance) {
          response = await axios.post(
            `${API_URL}/search/establishment?lat=${userPosition.lat}&lng=${userPosition.lng}&distance=${distance}`,
            {
              type: type,
              query: query,
            }
          );
        } else {
          response = await axios.post(`${API_URL}/search/establishment`, {
            type: type,
            query: query,
          });
        }
      }
      console.log('DATA', response.data);
      dispatch(showSearchResults(response.data));
    } catch (error) {
      console.log('error');
    }
  };
};

export const searchStart = () => ({
  type: SEARCH_START,
});
export const showSearchResults = (results) => ({
  type: SHOW_SEARCH_RESULTS,
  results,
});

export const openDeleteDialogEstablishment = () => ({
  type: OPEN_DELETE_DIALOG_ESTABLISHMENT,
});

export const closeDeleteDialogEstablishment = () => ({
  type: CLOSE_DELETE_DIALOG_ESTABLISHMENT,
});

export const deleteEstablishment = (establishmentId) => {
  return async (dispatch) => {
    console.log('DeleteEvent');
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const response = await axios.delete(
          `${API_URL}/establishment/${establishmentId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log(response);
        dispatch(deleteEstablishmentSuccess(establishmentId));
      }
    } catch (error) {
      console.trace(error);
    }
  };
};

export const deleteEstablishmentSuccess = (establishmentId) => ({
  type: DELETE_ESTABLISHMENT_SUCCESS,
  establishmentId,
});

//HOME
export const changeHomeSearchInputValue = (value) => ({
  type: CHANGE_HOME_SEARCHINPUT_VALUE,
  value,
});

//SEARCH
export const changeSearchQuery = (value) => ({
  type: CHANGE_SEARCH_QUERY,
  value,
});
export const changeSearchType = (searchType) => ({
  type: CHANGE_SEARCH_TYPE,
  searchType,
});
export const changeSearchDistance = (distance) => ({
  type: CHANGE_SEARCH_DISTANCE,
  distance,
});

//TAGS
export const getAllTags = () => {
  return async (dispatch) => {
    console.log('getAllEstablishments');
    try {
      const response = await axios.get(`${API_URL}/tag`);
      dispatch(showAllTags(response.data));
    } catch (error) {
      console.log(error);
    }
  };
};

export const showAllTags = (tags) => ({
  type: SHOW_ALL_TAGS,
  tags,
});

export const selectTagClick = (tag) => ({
  type: SELECT_TAG_CLICK,
  tag,
});

export const unSelectTagClick = (tag) => ({
  type: UNSELECT_TAG_CLICK,
  tag,
});

export const clearTagsSelector = () => ({
  type: CLEAR_TAGS_SELECTOR,
});

export const deleteEvent = (id, eventId) => {
  return async (dispatch) => {
    console.log('DeleteEvent');
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const response = await axios.delete(
          `${API_URL}/establishment/${id}/event/${eventId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log(response);
        dispatch(deleteEventSucces(eventId));
      }
    } catch (error) {
      console.trace(error);
    }
  };
};

export const deleteEventSucces = (eventId) => ({
  type: DELETE_EVENT_SUCCESS,
  eventId,
});
