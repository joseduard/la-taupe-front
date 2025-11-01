import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { useHistory } from 'react-router';
import Fade from 'react-reveal/Fade';
import Flip from 'react-reveal/Flip';

import TextField from '@material-ui/core/TextField';
import Alert from '@material-ui/lab/Alert';
import { withStyles, makeStyles } from '@material-ui/core/styles';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import SaveAltIcon from '@material-ui/icons/SaveAlt';
import AddAPhotoIcon from '@material-ui/icons/AddAPhoto';

import Toolbar from '../components/Toolbar';
import ToolbarButton from '../components/ToolbarButton';
import IconButton from '../components/IconButton';
import TagsSelector from '../components/TagsSelector';
import Header from '../components/Header';

import {
  changeInputEstablishmentForm,
  createEstablishment,
  changeEstablishmentPicture,
  getAllTags,
  selectTagClick,
  unSelectTagClick,
  clearTagsSelector,
} from '../actions/establishments';
import ManagementToolbar from '../components/ManagementToolbar';

const mapStateToProps = (state) => ({
  picture: state.establishments.createEstablishment.picture,
  picturePath: state.establishments.createEstablishment.picturePath,
  name: state.establishments.createEstablishment.name,
  address: state.establishments.createEstablishment.address,
  phone: state.establishments.createEstablishment.phone,
  siret: state.establishments.createEstablishment.siret,
  email: state.establishments.createEstablishment.email,
  website: state.establishments.createEstablishment.website,
  description: state.establishments.createEstablishment.description,
  formErrorMessage: state.establishments.createEstablishment.formErrorMessage,
  selectedTags: state.establishments.tagsSelector.selectedTags,
  unSelectedTags: state.establishments.tagsSelector.unSelectedTags,
  alertSuccess: state.establishments.alertSuccess,
});

const mapDispatchToProps = (dispatch) => ({
  HandleChangeInput: (field, event) => {
    dispatch(
      changeInputEstablishmentForm(
        field,
        event.target.value,
        'createEstablishment'
      )
    );
  },

  handleSubmit: (event) => {
    event.preventDefault();
    dispatch(createEstablishment());
  },

  HandleChangePicture: (event) => {
    dispatch(
      changeEstablishmentPicture(event.target.files[0], 'createEstablishment')
    );
  },

  loadTags: () => {
    dispatch(getAllTags());
  },

  handleSelectTagClick: (tag) => {
    dispatch(selectTagClick(tag));
  },

  handleUnSelectTagClick: (tag) => {
    dispatch(unSelectTagClick(tag));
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

const CreateEstablishment = ({
  picture,
  name,
  address,
  phone,
  siret,
  email,
  website,
  description,
  formErrorMessage,
  HandleChangeInput,
  HandleChangePicture,
  handleSubmit,
  loadTags,
  picturePath,
  clearTagsSelector,
  alertSuccess,
}) => {
  const classes = useStyles();

  useEffect(() => {
    clearTagsSelector();
    loadTags();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (alertSuccess) history.push(`/account`);
  }, [alertSuccess]);

  const history = useHistory();

  return (
    <div className="CreateEstablishment">
      <Header />
      <Fade bottom>
        <div className="EstablishmentPage__title">
          <Flip top cascade>
            {name ? name : 'Mon établissement'}
          </Flip>
        </div>
      </Fade>
      <div className="CreateEstablishment__container">
        {picturePath && (
          <img
            className="CreateEstablishment__photo"
            src={picturePath}
            alt=""
          />
        )}
        <form className={`${classes.root} CreateEstablishment__form`}>
          {formErrorMessage.length > 0 && (
            <Alert
              className="CreateEstablishment__form__errors"
              severity="error"
            >
              <ul className="CreateEstablishment__form__errors__list">
                {formErrorMessage.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </Alert>
          )}
          <input
            id="picture"
            type="file"
            className="CreateEstablishment__form__input-file"
            onChange={HandleChangePicture}
            file={picture}
          />
          <label
            htmlFor="picture"
            className="CreateEstablishment__form__input-file-label"
          >
            <IconButton color={1} content={<AddAPhotoIcon />} outline />
          </label>
          <CustomTextField
            id="name"
            label="Nom de l'établissement"
            fullWidth
            value={name}
            onChange={(e) => HandleChangeInput('name', e)}
            variant="outlined"
            style={{ width: '80%' }}
            required
          />
          <CustomTextField
            id="address"
            label="Adresse"
            fullWidth
            value={address}
            onChange={(e) => HandleChangeInput('address', e)}
            variant="outlined"
            required
          />
          <CustomTextField
            id="phone"
            type="number"
            label="Numéro de téléphone"
            fullWidth
            value={phone}
            onChange={(e) => HandleChangeInput('phone', e)}
            variant="outlined"
            required
          />
          <CustomTextField
            id="siret"
            type="number"
            label="Numéro Siret"
            fullWidth
            value={siret}
            onChange={(e) => HandleChangeInput('siret', e)}
            variant="outlined"
            required
            helperText="Le SIRET doit contenir 14 chiffres"
          />
          <CustomTextField
            id="email"
            type="email"
            label="Email"
            fullWidth
            value={email}
            onChange={(e) => HandleChangeInput('email', e)}
            variant="outlined"
            required
          />
          <CustomTextField
            id="website"
            type="url"
            label="Site/Page facebook"
            fullWidth
            value={website}
            onChange={(e) => HandleChangeInput('website', e)}
            variant="outlined"
          />
          <CustomTextField
            id="description"
            label="Description"
            fullWidth
            value={description}
            onChange={(e) => HandleChangeInput('description', e)}
            multiline
            rows={4}
            variant="outlined"
          />
          <h2 className="CreateEstablishment__form__tag-title">
            Types d'activités
          </h2>
          <TagsSelector />
        </form>
        <ManagementToolbar onSaveClick={handleSubmit} />
      </div>
    </div>
  );
};

CreateEstablishment.propTypes = {
  name: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  phone: PropTypes.string.isRequired,
  siret: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  website: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  HandleChangeInput: PropTypes.func.isRequired,
  HandleChangePicture: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  formErrorMessage: PropTypes.array.isRequired,
  loadTags: PropTypes.func.isRequired,
};

CreateEstablishment.defaultProps = {
  picture: null,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(CreateEstablishment);
