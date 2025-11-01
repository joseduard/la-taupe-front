import {
  SHOW_LATEST_EVENTS,
  SHOW_ALL_ESTABLISHMENTS,
  SHOW_ESTABLISHMENT,
  GET_ESTABLISHMENT_START,
  CHANGE_HOME_SEARCHINPUT_VALUE,
  SHOW_SEARCH_RESULTS,
  SEARCH_START,
  CHANGE_SEARCH_QUERY,
  CHANGE_SEARCH_DISTANCE,
  CHANGE_SEARCH_TYPE,
  CHANGE_INPUT_ESTABLISHMENT_FORM,
  CHANGE_ESTABLISHMENT_PICTURE,
  CREATE_ESTABLISHMENT_SUCCESS,
  CREATE_ESTABLISHMENT_ERROR,
  CHANGE_INPUT_ADD_EVENT,
  CHANGE_INPUT_UPDATE_EVENT,
  EVENT_ADD_SUCCESS,
  EVENT_ADD_ERROR,
  SHOW_ALL_TAGS,
  GET_ESTABLISHMENT_DATAS_SUCCESS,
  SELECT_TAG_CLICK,
  UNSELECT_TAG_CLICK,
  UPDATE_ESTABLISHMENT_SUCCESS,
  UPDATE_ESTABLISHMENT_ERROR,
  CHANGE_EVENT_PICTURE,
  GET_EVENT_DATAS_SUCCESS,
  EVENT_UPDATE_ERROR,
  EVENT_UPDATE_SUCCESS,
  DELETE_EVENT_SUCCESS,
  CLEAR_TAGS_SELECTOR,
  OPEN_DELETE_DIALOG_ESTABLISHMENT,
  CLOSE_DELETE_DIALOG_ESTABLISHMENT,
} from "../actions/establishments";

import { CHANGE_USER_FAVORITES_SUCCESS, SET_USER_INFO } from "../actions/user";

import {
  CHANGE_SITTING_PLACES_INPUT,
  CHANGE_IS_MODIFIED,
  OPEN_DELETE_DIALOG,
  CLOSE_DELETE_DIALOG,
  CLEAR_ALERT_SUCCESS,
} from "../actions/dashboard";

const initialState = {
  home: {
    events: [],
    establishments: [],
    searchInputValue: "",
  },
  createEstablishment: {
    picture: null,
    picturePath: "",
    name: "",
    address: "",
    phone: "",
    siret: "",
    email: "",
    website: "",
    description: "",
    formErrorMessage: [],
  },
  updateEstablishment: {
    headerName: "",
    picture: null,
    picturePath: "",
    name: "",
    address: "",
    phone: "",
    siret: "",
    email: "",
    website: "",
    description: "",
    formErrorMessage: [],
    isDeleteDialogOpen: false,
  },
  tagsSelector: {
    selectedTags: [],
    unSelectedTags: [],
  },
  search: {
    inputValue: "",
    type: "tag",
    query: "",
    results: [],
    tags: [],
    distance: 50000,
  },
  eventAdd: {
    name: "",
    description: "",
    date: "",
    eventPicture: null,
    eventPicturePath: "",
    formErrorMessage: [],
  },
  eventUpdate: {
    name: "",
    description: "",
    date: "",
    eventPicture: null,
    eventPicturePath: "",
    formErrorMessage: [],
  },
  establishment: {
    distance: "",
  },
  dashboard: {
    establishment: null,
    isModified: false,
    isDeleteDialogOpen: false,
    eventToDelete: null,
  },
  isInFavorites: false,
  alertSuccess: false,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SHOW_LATEST_EVENTS:
      return {
        ...state,
        home: {
          ...state.home,
          events: action.events,
        },
      };
    case CHANGE_HOME_SEARCHINPUT_VALUE:
      return {
        ...state,
        home: {
          ...state.home,
          searchInputValue: action.value,
        },
        search: {
          ...state.search,
          inputValue: action.value,
          type: "tag",
          query: action.value,
        },
      };
    case SHOW_ALL_ESTABLISHMENTS:
      return {
        ...state,
        home: {
          ...state.home,
          establishments: action.establishments,
        },
      };
    case SEARCH_START:
      return {
        ...state,
        search: {
          ...state.search,
          results: [],
          loading: true,
        },
      };
    case GET_ESTABLISHMENT_START:
      return {
        ...state,
        establishment: null,
      };

    case SHOW_ESTABLISHMENT:
      return {
        ...state,
        establishment: action.establishment,
        dashboard: {
          ...state.dashboard,
          establishment: action.establishment,
        },
        search: {
          ...state.search,
          loading: false,
        },
      };
    case SHOW_SEARCH_RESULTS:
      return {
        ...state,
        search: {
          ...state.search,
          results: action.results,
          loading: false,
        },
      };
    case CHANGE_SEARCH_QUERY:
      return {
        ...state,
        search: {
          ...state.search,
          query: action.value,
          inputValue: action.value,
        },
      };
    case CHANGE_SEARCH_TYPE:
      return {
        ...state,
        search: {
          ...state.search,
          type: action.searchType,
          inputValue: "",
        },
      };
    case CHANGE_SEARCH_DISTANCE:
      return {
        ...state,
        search: {
          ...state.search,
          distance: action.distance,
        },
      };
    case CHANGE_INPUT_ESTABLISHMENT_FORM:
      return {
        ...state,
        [action.form]: {
          ...state[action.form],
          [action.field]: action.newValue,
        },
      };
    case CREATE_ESTABLISHMENT_ERROR:
      return {
        ...state,
        createEstablishment: {
          ...state.createEstablishment,
          formErrorMessage: action.errorsList,
        },
      };
    case CREATE_ESTABLISHMENT_SUCCESS:
      return {
        ...state,
        alertSuccess: true,
        createEstablishment: {
          ...state.createEstablishment,
          formErrorMessage: [],
          headerName: "",
          picture: null,
          picturePath: "",
          name: "",
          address: "",
          phone: "",
          siret: "",
          email: "",
          website: "",
          description: "",
        },
      };
    case UPDATE_ESTABLISHMENT_SUCCESS:
      return {
        ...state,
        alertSuccess: true,
        updateEstablishment: {
          ...state.updateEstablishment,
          formErrorMessage: [],
        },
      };
    case UPDATE_ESTABLISHMENT_ERROR:
      return {
        ...state,
        updateEstablishment: {
          ...state.updateEstablishment,
          formErrorMessage: action.errorsList,
        },
      };
    case CHANGE_ESTABLISHMENT_PICTURE:
      return {
        ...state,
        [action.form]: {
          ...state[action.form],
          picture: action.newFile,
          picturePath: action.image,
        },
      };
    case GET_ESTABLISHMENT_DATAS_SUCCESS:
      const newState = { ...state.updateEstablishment };
      const fields = Object.keys(newState);
      //Pour chaque élément du tableau fields si l'élément correspond
      fields.forEach((field) => {
        return (newState[field] = action.establishmentDatas[field]);
      });
      //à une clé du state updateEstablishment on ajoute
      //la valeur de action.establishmentDatas correspondant à cette clé
      return {
        ...state,
        updateEstablishment: {
          ...newState,
          picture: null,
          picturePath: action.establishmentDatas.pictures[0].picture_path,
          formErrorMessage: [],
          headerName: action.establishmentDatas.name,
        },
        tagsSelector: {
          ...state.tagsSelector,
          selectedTags: action.establishmentDatas.tags,
        },
        dashboard: {
          ...state.dashboard,
          establishment: action.establishmentDatas,
        },
      };
    case CHANGE_INPUT_ADD_EVENT:
      return {
        ...state,
        eventAdd: {
          ...state.eventAdd,
          [action.field]: action.newValue,
        },
      };
    case CHANGE_INPUT_UPDATE_EVENT:
      return {
        ...state,
        eventUpdate: {
          ...state.eventUpdate,
          [action.field]: action.newValue,
        },
      };
    case CLEAR_TAGS_SELECTOR:
      return {
        ...state,
        tagsSelector: {
          selectedTags: [],
          unSelectedTags: [],
        },
        // alertSuccess: false,
      };
    case SHOW_ALL_TAGS: {
      const unSelectedTagsNewState = action.tags.filter(
        (tag) =>
          !state.tagsSelector.selectedTags.some(
            (selectedTag) => tag.id === selectedTag.id
          )
      );
      return {
        ...state,
        search: {
          ...state.search,
          tags: action.tags,
        },
        tagsSelector: {
          ...state.tagsSelector,
          unSelectedTags: unSelectedTagsNewState,
        },
        // alertSuccess: false,
      };
    }
    case SELECT_TAG_CLICK:
      return {
        ...state,
        tagsSelector: {
          ...state.tagsSelector,
          unSelectedTags: state.tagsSelector.unSelectedTags.filter(
            (tag) => tag !== action.tag
          ),
          selectedTags: [...state.tagsSelector.selectedTags, action.tag],
        },
      };
    case UNSELECT_TAG_CLICK:
      return {
        ...state,
        tagsSelector: {
          ...state.tagsSelector,
          selectedTags: state.tagsSelector.selectedTags.filter(
            (tag) => tag !== action.tag
          ),
          unSelectedTags: [...state.tagsSelector.unSelectedTags, action.tag],
        },
      };
    case EVENT_ADD_ERROR:
      return {
        ...state,
        eventAdd: {
          ...state.eventAdd,
          formErrorMessage: action.errorsList,
        },
      };
    case EVENT_ADD_SUCCESS:
      return {
        ...state,
        alertSuccess: true,
        eventAdd: {
          ...state.eventAdd,
          formErrorMessage: [],
          name: "",
          description: "",
          date: "",
          eventPicture: null,
          eventPicturePath: "",
        },
      };
    case CHANGE_EVENT_PICTURE:
      return {
        ...state,
        [action.form]: {
          ...state[action.form],
          eventPicture: action.newFile,
          eventPicturePath: action.image,
        },
      };
    case GET_EVENT_DATAS_SUCCESS:
      const newEventState = { ...state.eventUpdate };
      const eventField = Object.keys(newEventState);
      eventField.forEach((field) => {
        action.eventDatas.date = action.eventDatas.date.substring(0, 16);
        return (newEventState[field] = action.eventDatas[field]);
      });
      return {
        ...state,
        eventUpdate: {
          ...newEventState,
          eventPicture: null,
          eventPicturePath: action.eventDatas.event_picture,
          formErrorMessage: [],
        },
        tagsSelector: {
          ...state.tagsSelector,
          selectedTags: action.eventDatas.tags,
        },
      };
    case EVENT_UPDATE_ERROR:
      return {
        ...state,
        eventUpdate: {
          ...state.eventUpdate,
          formErrorMessage: action.errorsList,
        },
      };
    case EVENT_UPDATE_SUCCESS:
      return {
        ...state,
        alertSuccess: true,
        eventUpdate: {
          ...state.eventUpdate,
          formErrorMessage: [],
        },
      };
    case CHANGE_USER_FAVORITES_SUCCESS:
      return {
        ...state,
        isInFavorites: !state.isInFavorites,
      };
    case CHANGE_SITTING_PLACES_INPUT:
      return {
        ...state,
        dashboard: {
          ...state.dashboard,
          establishment: {
            ...state.dashboard.establishment,
            sitting_places: action.newValue,
          },
        },
      };
    case CHANGE_IS_MODIFIED:
      return {
        ...state,
        dashboard: {
          ...state.dashboard,
          isModified: true,
        },
        alertSuccess: true,
      };
    case SET_USER_INFO:
      const isInFavorites = state.establishment.favoritesUsers
        ? state.establishment.favoritesUsers.some(
            (user) => user.id === action.userInfo.id
          )
        : false;
      return {
        ...state,
        isInFavorites: isInFavorites,
      };
    case OPEN_DELETE_DIALOG:
      return {
        ...state,
        dashboard: {
          ...state.dashboard,
          isDeleteDialogOpen: true,
          eventToDelete: action.eventId,
        },
      };
    case CLOSE_DELETE_DIALOG:
      return {
        ...state,
        dashboard: {
          ...state.dashboard,
          isDeleteDialogOpen: false,
        },
      };
    case DELETE_EVENT_SUCCESS:
      let newEstablishmentState = { ...state.dashboard.establishment };
      const newEvents = newEstablishmentState.events.filter(
        (event) => event.id !== action.eventId
      );
      return {
        ...state,
        dashboard: {
          ...state.dashboard,
          establishment: {
            ...state.dashboard.establishment,
            events: newEvents,
          },
        },
      };
    case OPEN_DELETE_DIALOG_ESTABLISHMENT:
      return {
        ...state,
        updateEstablishment: {
          ...state.updateEstablishment,
          isDeleteDialogOpen: true,
        },
      };
    case CLOSE_DELETE_DIALOG_ESTABLISHMENT:
      return {
        ...state,
        updateEstablishment: {
          ...state.updateEstablishment,
          isDeleteDialogOpen: false,
        },
      };
    case CLEAR_ALERT_SUCCESS:
      return {
        ...state,
        alertSuccess: false,
      };
  
    default:
      return state;
  }
};

export default reducer;
