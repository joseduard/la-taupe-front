import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { useParams, useHistory } from 'react-router-dom';
import Fade from 'react-reveal/Fade';
import Flip from 'react-reveal/Flip';

import TextField from '@material-ui/core/TextField';
import Alert from '@material-ui/lab/Alert';
import { withStyles, makeStyles } from '@material-ui/core/styles';
import AddAPhotoIcon from '@material-ui/icons/AddAPhoto';
import DeleteForeverIcon from '@material-ui/icons/DeleteForever';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';

import ManagementToolbar from '../components/ManagementToolbar';
import IconButton from '../components/IconButton';
import TagsSelector from '../components/TagsSelector';
import Header from '../components/Header';

import {
  getEstablishmentDatas,
  changeInputEstablishmentForm,
  updateEstablishment,
  changeEstablishmentPicture,
  clearTagsSelector,
  openDeleteDialogEstablishment,
  closeDeleteDialogEstablishment,
  deleteEstablishment,
} from '../actions/establishments';

const mapStateToProps = (state) => ({
  picture: state.establishments.updateEstablishment.picture,
  picturePath: state.establishments.updateEstablishment.picturePath,
  name: state.establishments.updateEstablishment.name,
  address: state.establishments.updateEstablishment.address,
  phone: state.establishments.updateEstablishment.phone,
  siret: state.establishments.updateEstablishment.siret,
  email: state.establishments.updateEstablishment.email,
  website: state.establishments.updateEstablishment.website,
  description: state.establishments.updateEstablishment.description,
  formErrorMessage: state.establishments.updateEstablishment.formErrorMessage,
  selectedTags: state.establishments.tagsSelector.selectedTags,
  unSelectedTags: state.establishments.tagsSelector.unSelectedTags,
  headerName: state.establishments.updateEstablishment.headerName,
  isDeleteDialogOpen: state.establishments.updateEstablishment.isDeleteDialogOpen,
  alertSuccess: state.establishments.alertSuccess,
});

const mapDispatchToProps = (dispatch) => ({
  loadEstablishmentDatas: (id) => {
    dispatch(getEstablishmentDatas(id));
  },

  HandleChangeInput: (field, event) => {
    dispatch(
      changeInputEstablishmentForm(
        field,
        event.target.value,
        'updateEstablishment'
      )
    );
  },

  handleSubmit: (id, event) => {
    event.preventDefault();
    dispatch(updateEstablishment(id));
  },

  HandleChangePicture: (event) => {
    dispatch(
      changeEstablishmentPicture(event.target.files[0], 'updateEstablishment')
    );
  },

  clearTagsSelector: () => {
    dispatch(clearTagsSelector());
  },

  handleClickDeleteButton: () => {
    dispatch(openDeleteDialogEstablishment());
  },
  handleClickCloseButton: () => {
    dispatch(closeDeleteDialogEstablishment());
  },
  deleteEstablishment: (id) => {
    dispatch(deleteEstablishment(id));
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
    '& .Mui-disabled': {
      '& fieldset': {
        backgroundColor: '#878c9440',
      },
    },
  },
})(TextField);

const useStyles = makeStyles(() => ({
  root: {
    '& .MuiTextField-root': {
      marginTop: '1rem',
    },
  },
}));

const UpdateEstablishment = ({
  loadEstablishmentDatas,
  picturePath,
  picture,
  headerName,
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
  clearTagsSelector,
  isDeleteDialogOpen,
  handleClickDeleteButton,
  handleClickCloseButton,
  deleteEstablishment,
  alertSuccess,
}) => {
  const { id } = useParams();
  const history = useHistory();
  useEffect(() => {
    clearTagsSelector();
    loadEstablishmentDatas(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (alertSuccess) history.push(`/account`);
  }, [alertSuccess]);

  const classes = useStyles();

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
        <img
          className="CreateEstablishment__photo"
          src={picturePath}
          alt={name}
        />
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
            disabled
            variant="outlined"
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
            value={website && website !== 'null' ? website : ''} //! Gérér autrement l'envoie de donnée vide du formData
            onChange={(e) => HandleChangeInput('website', e)}
            variant="outlined"
          />
          <CustomTextField
            id="description"
            label="Description"
            fullWidth
            value={description && description !== 'null' ? description : ''} //! Gérér autrement l'envoie de donnée vide du formData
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
        <IconButton
          icon={DeleteForeverIcon}
          color={1}
          content="Supprimer l'établissement"
          outline
          onClick={() => {
            handleClickDeleteButton(id);
          }}
        />

        <Dialog
          open={isDeleteDialogOpen}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">{`Voulez vous vraiment supprimer cet établissement?`}</DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              Attention! Cette action est irréversible
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <IconButton
              color={2}
              content="Annuler"
              onClick={() => {
                handleClickCloseButton();
              }}
            />
            <IconButton
              color={1}
              content="Confirmer"
              onClick={() => {
                deleteEstablishment(id);
                handleClickCloseButton();
                history.push('/account');
              }}
            />
          </DialogActions>
        </Dialog>

        <ManagementToolbar onSaveClick={(e) => handleSubmit(id, e)} />
      </div>
    </div>
  );
};

UpdateEstablishment.propTypes = {
  picturePath: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  phone: PropTypes.string.isRequired,
  siret: PropTypes.string.isRequired,
  email: PropTypes.string.isRequired,
  website: PropTypes.string,
  description: PropTypes.string,
  HandleChangeInput: PropTypes.func.isRequired,
  HandleChangePicture: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  formErrorMessage: PropTypes.array.isRequired,
};

UpdateEstablishment.defaultProps = {
  picture: null,
  isDeleteDialogOpen: false,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(UpdateEstablishment);
