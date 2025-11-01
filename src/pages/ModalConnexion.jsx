import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Link, useHistory } from 'react-router-dom';
import { connect } from 'react-redux';

import TextField from '@material-ui/core/TextField';
import Alert from '@material-ui/lab/Alert';
import { withStyles } from '@material-ui/core/styles';

import IconButton from '../components/IconButton';
import AlertSuccess from '../components/AlertSuccess';

import {
  changeInputEmail,
  changeInputPassword,
  auth,
  skipLogin,
  getUserInfo
} from '../actions/user';

import logo from '../assets/logo1.png';

const mapStateToProps = (state) => ({
  message: state.user.auth.message,
  successMessage: state.user.signUp.successMessage,
  alertSuccess: state.user.alertSuccess,
  role: state.user.userInfo.role,
});

const mapDispatchToProps = (dispatch) => ({
  handleEmailChange: (event) => {
    dispatch(changeInputEmail(event.target.value));
  },

  handlePasswordChange: (event) => {
    dispatch(changeInputPassword(event.target.value));
  },

  handleSubmit: (event) => {
    event.preventDefault();
    dispatch(auth());
  },

  // handleSkipLoginButton: () => {
  //   localStorage.setItem('token', 'anonymous');
  //    dispatch(skipLogin());
  // },
});

const CustomTextField = withStyles({
  root: {
    '& label.Mui-focused': {
      color: '#ff644f',
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: '#1b2127',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#ff644f',
      },
    },
  },
})(TextField);

const ModalConnexion = ({
  email,
  password,
  handleEmailChange,
  handlePasswordChange,
  handleSubmit,
  
  message,
  alertSuccess,
}) => {

  const history = useHistory();

  const handleSkipLoginButton = () => {
    localStorage.setItem('token', 'anonymous')
    history.push('/')
  }

  return (
    <div className="modal">
      <div className="modal__container">
        <header className="modal__container__header">
          <img className="modal__container__header__logo" src={logo} alt="" />
          <p className="modal__container__header__slogan">
            Où sortir ? La Taupe vous dit tout !
          </p>
          <AlertSuccess 
          open={alertSuccess}
          onClose={alertSuccess}
          message="Vous pouvez vous connectez dès à présent "
          vertical='top'
          horizontal='center'
          />
        </header>
        
        <form
          className="modal__container__form"
          noValidate
          onSubmit={handleSubmit}
        >
          <p className="modal__container__form__title">Se Connecter</p>
          {message !== '' && <Alert severity="error">{message}</Alert>}
          <CustomTextField
            id="email"
            key="email"
            label="Email"
            value={email}
            onChange={handleEmailChange}
            variant="outlined"
            autoFocus
          />
          <CustomTextField
          id="password"
          type="password"
          label="Mot de passe"
          value={password}
          onChange={handlePasswordChange}
          variant="outlined"
          />
          <button type="submit" className="modal__container__form__button">
            <IconButton
            color={4}
            content="Connexion"
            onClick={handleSubmit}
            />
          </button>
          <Link to="/signup">S'inscrire</Link>
        </form>
        <IconButton
          color={2}
          content="Continuer sans connexion"
          onClick={handleSkipLoginButton}
        />
      </div>
    </div>
  );
};

ModalConnexion.propTypes = {
  email: PropTypes.string.isRequired,
  password: PropTypes.string.isRequired,
  handlePasswordChange: PropTypes.func.isRequired,
  handleEmailChange: PropTypes.func.isRequired,
  handleSkipLoginButton: PropTypes.func.isRequired,
};

export default connect(mapStateToProps, mapDispatchToProps)(ModalConnexion);
