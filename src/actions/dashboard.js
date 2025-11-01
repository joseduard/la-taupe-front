import axios from "axios";
import geo from "../utils/geo";

const API_URL = "http://localhost:3000";
// "http://ec2-34-204-95-197.compute-1.amazonaws.com";

export const CHANGE_IS_MODIFIED = "CHANGE_IS_MODIFIED";
export const CHANGE_SITTING_PLACES_INPUT = "CHANGE_SITTING_PLACES_INPUT";
export const ADD_EVENTS_TO_STATE = "ADD_EVENTS_TO_STATE";
export const OPEN_DELETE_DIALOG = "OPEN_DELETE_DIALOG";
export const CLOSE_DELETE_DIALOG = "CLOSE_DELETE_DIALOG";
export const CLEAR_ALERT_SUCCESS = "CLEAR_ALERT_SUCCESS";

export const changeSittingPlaceEstablishment = (id) => {
  return async (dispatch, getState) => {
    const { picture, name, address, phone, email, website, description, sitting_places } =
      getState().establishments.dashboard.establishment;
    const { selectedTags } = getState().establishments.tagsSelector;
    const token = localStorage.getItem("token");
    let geoResponse;
    if (address) {
      geoResponse = await geo.addressToCoordinates(address);
    }

    const formData = new FormData();
    formData.append("picture", picture);
    formData.append("name", name);
    formData.append("address", address);
    formData.append("phone", phone);
    formData.append("email", email);
    formData.append("website", website);
    formData.append("description", description);
    formData.append("sitting_places", sitting_places);
    formData.append("tags", JSON.stringify(selectedTags));
    if (address) {
      formData.append("lng", geoResponse.lng);
      formData.append("lat", geoResponse.lat);
    }
    try {
      const response = await axios.patch(
        `${API_URL}/establishment/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("DATA", response.data);
      dispatch(changeIsModifiedPlacesState());
    } catch (error) {
      if (error.response.status === 500) {
        console.log(error.response.data.errors);
      }
    }
  };}

export const changeIsModifiedPlacesState = () => ({
  type: CHANGE_IS_MODIFIED,
});

export const changeSittingPlacesInput = (newValue) => ({
  type: CHANGE_SITTING_PLACES_INPUT,
  newValue,
});

export const getEventsByEstablishment = (id) => {
  return async (dispatch) => {
    try {
      const response = await axios.get(`${API_URL}/establishment/${id}/event`);
      console.log("REPONSE  API: ", response.data);
      const establishment = response.data;
      dispatch(addEventsToState(establishment));
    } catch (error) {
      console.trace(error);
    }
  };
};

export const addEventsToState = (establishment) => ({
  type: ADD_EVENTS_TO_STATE,
  establishment,
});

export const openDeleteDialog = (eventId) => ({
  type: OPEN_DELETE_DIALOG,
  eventId
});

export const closeDeleteDialog = () => ({
  type: CLOSE_DELETE_DIALOG,
})

export const clearAlertSuccess = () => ({
  type: CLEAR_ALERT_SUCCESS,
})