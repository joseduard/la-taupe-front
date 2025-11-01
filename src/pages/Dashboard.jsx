import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { Link, useParams, useHistory } from 'react-router-dom';
import Header from '../components/Header';
import EstablishmentEventCard from '../components/EstablishmentEventCard';
import Toolbar from '../components/Toolbar';
import ToolbarButton from '../components/ToolbarButton';
import AlertSuccess from '../components/AlertSuccess';

import SaveAltIcon from '@material-ui/icons/SaveAlt';
import IconButton from '../components/IconButton';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import AddCircleIcon from '@material-ui/icons/AddCircle';

import EditIcon from '@material-ui/icons/Edit';
import DeleteForeverIcon from '@material-ui/icons/DeleteForever';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';

import {
  changeIsModifiedPlacesState,
  changeSittingPlacesInput,
  changeSittingPlaceEstablishment,
  openDeleteDialog,
  closeDeleteDialog,
  clearAlertSuccess,
} from '../actions/dashboard';
import { getEstablishmentDatas, deleteEvent } from '../actions/establishments';
import LoadingIcon from '../components/LoadingIcon';

const mapStateToProps = (state) => ({
  // sittingPlaces: state.establishments.dashboard.establishment.sitting_places,
  isModified: state.establishments.dashboard.isModified,
  establishment: state.establishments.dashboard.establishment,
  isDeleteDialogOpen: state.establishments.dashboard.isDeleteDialogOpen,
  eventToDelete: state.establishments.dashboard.eventToDelete,
  alertSuccess: state.user.alertSuccess,
  alertSuccessEstablishment: state.establishments.alertSuccess,
});

const mapDispatchToProps = (dispatch) => ({
  deleteEvent: (id, eventId) => dispatch(deleteEvent(id, eventId)),

  loadEstablishmentDatas: (id) => dispatch(getEstablishmentDatas(id)),

  changeSittingPlacesInput: (event) => {
    dispatch(changeSittingPlacesInput(event.target.value));
  },

  changeSittingPlaceEstablishment: (id) => {
    dispatch(changeSittingPlaceEstablishment(id));
  },

  handleSubmitPlaces: (event) => {
    event.preventDefault();
    dispatch(changeIsModifiedPlacesState());
  },

  handleClickDeleteButton: (eventId) => {
    dispatch(openDeleteDialog(eventId));
  },

  handleClickCloseButton: () => {
    dispatch(closeDeleteDialog());
  },

  clearAlertSuccess: () => {
    dispatch(clearAlertSuccess());
  }
});

const Dashboard = ({
  handleSubmitPlaces,
  changeSittingPlacesInput,
  loadEstablishmentDatas,
  establishment,
  deleteEvent,
  changeSittingPlaceEstablishment,
  handleClickDeleteButton,
  isDeleteDialogOpen,
  handleClickCloseButton,
  eventToDelete,
  alertSuccess,
  alertSuccessEstablishment,
  clearAlertSuccess,
}) => {
  const { id } = useParams();

  useEffect(() => {
    loadEstablishmentDatas(id);
  }, []);

  const history = useHistory();
  const handleBackClick = () => {
    history.go(-1);
  };

  return (
    <div className="Dashboard">
      <Header />
      <AlertSuccess open={alertSuccess || alertSuccessEstablishment } 
      onClose={clearAlertSuccess} message="Votre modification a été prise en compte"
      vertical='bottom'
      horizontal='center' />
      <div className="Dashboard__container">
        <span className="Dashboard__EspacePro">Espace professionnel</span>
        {establishment ? (
          <>
            <span className="Dashboard__EstablishmentTitle">
              {establishment ? establishment.name : ''}
            </span>
            <Link to={`/establishment/${id}/update`}>
              <IconButton
                color={1}
                outline={true}
                content="Editer les informations"
                icon={EditIcon}
              />
            </Link>
            <div className="Dashboard__Container">
              <span className="Dashboard__Message">Places disponibles</span>
              {establishment ? (
                <form
                  onSubmit={handleSubmitPlaces}
                  className="Dashboard__InputContainer"
                >
                  <input
                    type="text"
                    className="Dashboard__Input"
                    value={
                      establishment.sitting_places === null
                        ? '0'
                        : establishment.sitting_places
                    }
                    onChange={changeSittingPlacesInput}
                  />
                  <input
                    className="Dashboard__slider"
                    onChange={changeSittingPlacesInput}
                    value={establishment.sitting_places}
                    type="range"
                    min="0"
                    step="1"
                    max="100"
                    class="slider"
                  />
                </form>
              ) : (
                <></>
              )}
              <span className="Dashboard__Message">Evènements</span>
              {establishment ? (
                establishment.events.map((event) => (
                  <div>
                    <EstablishmentEventCard
                      name={event.name}
                      time={event.date}
                      picture_path={event.event_picture}
                      description={event.description}
                    />
                    <div className="Dashboard__buttons">
                      <Link
                        to={`/establishment/${id}/event/${event.id}/update`}
                      >
                        <IconButton
                          className="Dashboard__UpdateButton"
                          color={4}
                          content="Modifier"
                          onClick=""
                          icon={EditIcon}
                        />
                      </Link>
                      <IconButton
                        className="Dashboard__DeleteButton"
                        color={1}
                        content="Supprimer"
                        icon={DeleteForeverIcon}
                        onClick={() => {
                          handleClickDeleteButton(event.id);
                          console.log(id, event.id);
                          // deleteEvent(id, event.id);
                        }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <></>
              )}
              <div className="Dashboard__addButton">
                <Link to={`/establishment/${id}/event/add`}>
                  <IconButton
                    color={1}
                    outline={true}
                    content="Ajouter un évènement"
                    icon={AddCircleIcon}
                  />
                </Link>
              </div>
            </div>
            <Dialog
              open={isDeleteDialogOpen}
              aria-labelledby="alert-dialog-title"
              aria-describedby="alert-dialog-description"
            >
              <DialogTitle id="alert-dialog-title">{`Voulez vous vraiment supprimer cet évènement?`}</DialogTitle>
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
                    deleteEvent(id, eventToDelete);
                    handleClickCloseButton();
                  }}
                />
              </DialogActions>
            </Dialog>
            <Toolbar>
              <ToolbarButton
                icon={ArrowBackIosIcon}
                content="Retour"
                onClick={handleBackClick}
              />
              <ToolbarButton
                icon={SaveAltIcon}
                content="Enregistrer"
                onClick={() => {
                  changeSittingPlaceEstablishment(establishment.id);
                  history.push(`/dashboard/${id}`)
                }}
              />
            </Toolbar>
          </>
        ) : (
          <LoadingIcon />
        )}
      </div>
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(Dashboard);
