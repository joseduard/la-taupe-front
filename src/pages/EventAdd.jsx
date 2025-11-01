import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { useParams, Link } from 'react-router-dom';
import { useHistory } from 'react-router';
import Fade from 'react-reveal/Fade';
import Flip from 'react-reveal/Flip';
import ManagementToolbar from '../components/ManagementToolbar';
import IconButton from '../components/IconButton';
import Header from '../components/Header';

import TextField from '@material-ui/core/TextField';
import TagsSelector from '../components/TagsSelector';
import Alert from '@material-ui/lab/Alert';
import AddAPhotoIcon from '@material-ui/icons/AddAPhoto';
import { withStyles, makeStyles } from '@material-ui/core/styles';

import {
  changeInputEventAdd,
  eventAdd,
  getAllTags,
  changeEventPicture,
  clearTagsSelector,
} from '../actions/establishments';

const mapStateToProps = (state) => ({
  name: state.establishments.eventAdd.name,
  description: state.establishments.eventAdd.description,
  date: state.establishments.eventAdd.date,
  hour: state.establishments.eventAdd.hour,
  eventPicture: state.establishments.eventAdd.eventPicture,
  eventPicturePath: state.establishments.eventAdd.eventPicturePath,
  formErrorMessage: state.establishments.eventAdd.formErrorMessage,
  alertSuccess: state.establishments.alertSuccess,
});

const mapDispatchToProps = (dispatch) => ({
  HandleChangeInput: (field, e) => {
    dispatch(changeInputEventAdd(field, e.target.value, 'eventAdd'));
  },

  handleSubmit: (event, establishmentId) => {
    event.preventDefault();
    dispatch(eventAdd(establishmentId));
  },

  loadTags: () => {
    dispatch(getAllTags());
  },

  HandleChangePicture: (event) => {
    dispatch(changeEventPicture(event.target.files[0], 'eventAdd'));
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

const EventAdd = ({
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

  const { id } = useParams();

  useEffect(() => {
    clearTagsSelector();
    loadTags();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (alertSuccess) history.push(`/dashboard/${id}`);
  }, [alertSuccess]);

  const history = useHistory();

  return (
    <div className="EventAdd">
      <Header />
      <Fade bottom>
        <div className="EstablishmentPage__title">
          <Flip top cascade>
            Mon évenement
          </Flip>
        </div>
      </Fade>
      <form className={`${classes.root} EventAdd__form`}>
        {eventPicturePath && (
          <img
            className="CreateEstablishment__photo"
            src={eventPicturePath}
            alt={name}
          />
        )}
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
          required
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
          required
        />
        <CustomTextField
          id="date"
          label="Date et heure"
          variant="outlined"
          type="datetime-local"
          value={date}
          fullWidth
          defaultValue="2021-05-24T10:30"
          onChange={(e) => HandleChangeInput('date', e)}
          InputLabelProps={{
            shrink: true,
          }}
          required
        />
        <h2 className="EventAdd__form__tag-title">Types d'activités</h2>
        <TagsSelector />
      </form>

      <div className="Toolbar">
        <ManagementToolbar
          onSaveClick={(e) => {
            handleSubmit(e, id);
          }}
        />
      </div>
    </div>
  );
};

EventAdd.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  hour: PropTypes.string.isRequired,
  formErrorMessage: PropTypes.array.isRequired,
  HandleChangePicture: PropTypes.func.isRequired,
};

export default connect(mapStateToProps, mapDispatchToProps)(EventAdd);
