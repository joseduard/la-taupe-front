import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useHistory } from 'react-router';
import LoadingIcon from '../components/LoadingIcon';
import ManagementToolbar from '../components/ManagementToolbar';
import EstablishmentCard from '../components/EstablishmentCard';
import TextField from '@material-ui/core/TextField';
import Header from '../components/Header';
import Alert from '@material-ui/lab/Alert';
import IconButton from '../components/IconButton';
import AddIcon from '@material-ui/icons/Add';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import FavoriteIcon from '@material-ui/icons/Favorite';
import { SvgIcon } from '@material-ui/core';
import AlertSuccess from '../components/AlertSuccess';

import {
  changeInputEmailAccount,
  changeInputPasswordAccount,
  changeInputConfirmPasswordAccount,
  accountSave,
  getUserInfo,
} from '../actions/user';

import {
  clearAlertSuccess,
} from '../actions/dashboard';

import PropTypes from 'prop-types';

const mapStateToProps = (state) => ({
  email: state.user.Account.emailAccount,
  formErrorMessage: state.user.Account.formErrorMessage,
  userInfo: state.user.userInfo,
  alertSuccess: state.user.alertSuccess,
  alertSuccessEstablishment: state.establishments.alertSuccess,
});

const mapDispatchToProps = (dispatch) => ({
  getUserInfo: () => dispatch(getUserInfo()),

  handleEmailChange: (event) => {
    dispatch(changeInputEmailAccount(event.target.value));
  },
  handlePasswordChange: (event) => {
    dispatch(changeInputPasswordAccount(event.target.value));
  },

  handleConfirmPasswordChange: (event) => {
    dispatch(changeInputConfirmPasswordAccount(event.target.value));
  },

  handleSubmit: (event) => {
    event.preventDefault();
    dispatch(accountSave());
  },

  clearAlertSuccess: () => {
    dispatch(clearAlertSuccess());
  },
});

const Account = ({
  email,
  password,
  confirmPassword,
  handleEmailChange,
  handlePasswordChange,
  handleConfirmPasswordChange,
  handleSubmit,
  getUserInfo,
  formErrorMessage,
  userInfo,
  alertSuccess,
  alertSuccessEstablishment,
  clearAlertSuccess
}) => {
  useEffect(() => {
    getUserInfo();
  }, []);

  const history = useHistory();
  const handleAddButtonClick = () => {
    history.push('/establishment/add');
  };

  return (
    <div className="Account">
      <Header />
      <AlertSuccess 
      open={alertSuccess || alertSuccessEstablishment} onClose={clearAlertSuccess}
      message="Vos modifications ont bien été prise en compte"
      vertical='bottom'
      horizontal='center' />
      <div className="Account__container">
        {userInfo ? (
          <div>
            <p className="Account__Title">Mon compte</p>
            {userInfo.role === 'manager' &&
              userInfo.establishments[0] &&
              userInfo.establishments.map((establishment) => (
                <>
                  <EstablishmentCard establishment={establishment} pro={true} />
                </>
              ))}
            {userInfo.role === 'manager' && (
              <IconButton
                icon={AddIcon}
                color={1}
                outline={true}
                content="Ajouter un établissement"
                onClick={handleAddButtonClick}
              />
            )}
            {userInfo.role === 'user' && (
              <div className="LoginInfo">
                <p className="LoginInfo__Text">
                  <SvgIcon component={FavoriteIcon} /> Mes Favoris
                </p>
                {userInfo.favoritesEstablishments &&
                  userInfo.favoritesEstablishments.map((establishment) => (
                    <EstablishmentCard establishment={establishment} />
                  ))}
              </div>
            )}

            <div className="LoginInfo">
              <p className="LoginInfo__Text">
                <SvgIcon component={AccountCircleIcon} />
                Mes infos de connexion
              </p>
              <form
                className="Formulaire"
                action="submit"
                onSubmit={handleSubmit}
              >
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
                <p className="Formulaire__infos">Changer d'email</p>
                <div className="Formulaire__emailChange">
                  <TextField
                    id="outlined-input"
                    label=""
                    variant="outlined"
                    placeholder="user@gmail.com"
                    size="small"
                    value={email}
                    onChange={handleEmailChange}
                  />
                </div>
                <p className="Formulaire__infos">Changer de mot de passe</p>
                <div className="Formulaire__passwordChange">
                  <TextField
                    id="outlined-password-input"
                    label="Nouveau mot de passe"
                    type="password"
                    autoComplete="current-password"
                    variant="outlined"
                    value={password}
                    onChange={handlePasswordChange}
                    size="small"
                  />
                </div>
                <TextField
                  id="outlined-password-input"
                  label="Confirmation"
                  type="password"
                  autoComplete="current-password"
                  variant="outlined"
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  size="small"
                />
              </form>
            </div>
          </div>
        ) : (
          <LoadingIcon />
        )}
      </div>
      <div className="Toolbar">
        <ManagementToolbar onSaveClick={handleSubmit} />
      </div>
    </div>
  );
};

Account.propTypes = {
  email: PropTypes.string.isRequired,
  password: PropTypes.string.isRequired,
  confirmPassword: PropTypes.string.isRequired,
  handleEmailChange: PropTypes.string.isRequired,
  handlePasswordChange: PropTypes.string.isRequired,
  handleConfirmPasswordChange: PropTypes.string.isRequired,
  handleSubmit: PropTypes.func.isRequired,
};

export default connect(mapStateToProps, mapDispatchToProps)(Account);
