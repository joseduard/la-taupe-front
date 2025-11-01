import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { useParams } from 'react-router-dom';
import Fade from 'react-reveal/Fade';
import Flip from 'react-reveal/Flip';
import { useHistory } from 'react-router';

import Toolbar from '../components/Toolbar';
import ToolbarButton from '../components/ToolbarButton';
import IconButton from '../components/IconButton';
import Header from '../components/Header';

import TextField from '@material-ui/core/TextField';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import SaveAltIcon from '@material-ui/icons/SaveAlt';
import TagsSelector from '../components/TagsSelector';
import Alert from '@material-ui/lab/Alert';
import AddAPhotoIcon from '@material-ui/icons/AddAPhoto';
import { withStyles, makeStyles } from '@material-ui/core/styles';

import {
  getEventDatas,
  changeInputUpdateEvent,
  updateEvent,
  getAllTags,
  changeEventPicture,
  clearTagsSelector,
} from '../actions/establishments';
import ManagementToolbar from '../components/ManagementToolbar';

const mapStateToProps = (state) => ({
  name: state.establishments.eventUpdate.name,
  description: state.establishments.eventUpdate.description,
  date: state.establishments.eventUpdate.date,
  hour: state.establishments.eventUpdate.hour,
  eventPicture: state.establishments.eventUpdate.eventPicture,
  eventPicturePath: state.establishments.eventUpdate.eventPicturePath,
  formErrorMessage: state.establishments.eventUpdate.formErrorMessage,
  alertSuccess: state.establishments.alertSuccess,
});

const mapDispatchToProps = (dispatch) => ({
  loadEventDatas: (id, eventId) => {
    dispatch(getEventDatas(id, eventId));
  },

  HandleChangeInput: (field, e) => {
    dispatch(changeInputUpdateEvent(field, e.target.value, 'eventUpdate'));
  },

  handleSubmit: (event, eventId, establishmentId) => {
    event.preventDefault();
    dispatch(updateEvent(eventId, establishmentId));
  },

  loadTags: () => {
    dispatch(getAllTags());
  },

  HandleChangePicture: (event) => {
    dispatch(changeEventPicture(event.target.files[0], 'eventUpdate'));
  },

  clearTagsSelector: () => {
    dispatch(clearTagsSelector());
  },
});

const CustomTextField = withStyles({
  root: {
    '& label.Mui-focused': {
      color: '#ff644f',
    },
    '& .MuiOutlinedInput-root': {
      backgroundColor: '#fff',

      '& fieldset': {
        borderColor: '#1b2127',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#ff644f',
      },
      '& .MuiOutlinedInput-input': {
        color: '#13161a',
      },
    },
  },
})(TextField);

const useStyles = makeStyles(() => ({
  root: {
    '& .MuiTextField-root': {
      marginTop: '1rem',
    },
    listStyle: 'none',
  },
}));

const EventUpdate = ({
  loadEventDatas,
  name,
  description,
  date,
  HandleChangeInput,
  handleSubmit,
  loadTags,
  HandleChangePicture,
  eventPicture,
  eventPicturePath,
  formErrorMessage,
  clearTagsSelector,
  alertSuccess,
}) => {
  const classes = useStyles();

  const history = useHistory();

  const { id, eventId } = useParams();

  useEffect(() => {
    clearTagsSelector();
    loadTags();
    loadEventDatas(id, eventId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (alertSuccess) history.push(`/dashboard/${id}`);
  }, [alertSuccess]);

  return (
    <div className="EventAdd">
      <Header />
      <Fade bottom>
        <div className="EstablishmentPage__title">
          <Flip top cascade>
            {name}
          </Flip>
        </div>
      </Fade>
      {eventPicturePath && (
        <img
          className="CreateEstablishment__photo"
          src={eventPicturePath}
          alt={name}
        />
      )}
      <form className={`${classes.root} EventAdd__form`}>
        {formErrorMessage.length > 0 && (
          <Alert className="EventAdd__form__errors" severity="error">
            <ul className="EventAdd__form__errors__list">
              {formErrorMessage.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </Alert>
        )}
        <input
          id="event_picture"
          type="file"
          className="EventAdd__form__input-file"
          onChange={HandleChangePicture}
          file={eventPicture}
        />
        <label
          htmlFor="event_picture"
          className="EventAdd__form__input-file-label"
        >
          <IconButton color={1} content={<AddAPhotoIcon />} outline />
        </label>
        <CustomTextField
          id="name"
          label="Titre"
          variant="outlined"
          value={name}
          fullWidth
          style={{ width: '79%' }}
          onChange={(e) => HandleChangeInput('name', e)}
        />
        <CustomTextField
          id="description"
          label="Description"
          variant="outlined"
          value={description}
          onChange={(e) => HandleChangeInput('description', e)}
          multiline
          fullWidth
          rows={4}
        />
        <CustomTextField
          id="date"
          label="Date et heure"
          variant="outlined"
          type="datetime-local"
          value={date}
          fullWidth
          onChange={(e) => HandleChangeInput('date', e)}
          InputLabelProps={{
            shrink: true,
          }}
        />
        <h2 className="EventAdd__form__tag-title">Types d'activités</h2>
        <TagsSelector />
      </form>

      <div className="Toolbar">
        <ManagementToolbar
          onSaveClick={(e) => {
            handleSubmit(e, eventId, id);
          }}
        />
      </div>
    </div>
  );
};

EventUpdate.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  formErrorMessage: PropTypes.array.isRequired,
  HandleChangePicture: PropTypes.func.isRequired,
};

export default connect(mapStateToProps, mapDispatchToProps)(EventUpdate);
