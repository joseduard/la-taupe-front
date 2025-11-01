import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { connect } from 'react-redux';
import { useHistory } from 'react-router';

import TextField from '@material-ui/core/TextField';
import {  withStyles } from '@material-ui/core/styles';
import Tabs from '@material-ui/core/Tabs';
import Tab from '@material-ui/core/Tab';
import Alert from '@material-ui/lab/Alert';

import { 
  changeEmailInputSignUp,
  changePasswordConfirmInputSignUp,
  changePasswordInputSignUp,
  signUp,
  setRoleUser,
  setRoleManager,
  selectRole
  } from '../actions/user';

import IconButton from '../components/IconButton';

import logo from "../assets/logo1.png";


const CustomTextField = withStyles({
  root: {
    "& label.Mui-focused": {
      color: "#ff644f"
    },
    "& .MuiOutlinedInput-root": {
      "& fieldset": {
        borderColor: "#1b2127"
      },
      "&.Mui-focused fieldset": {
        borderColor: "#ff644f"
      }
    },
    marginBottom: '1rem'
  }
})(TextField);

const CustomTabs = withStyles({
  root: {
    marginBottom: '1rem',
  },
  indicator: {
    backgroundColor: '#ff644f', 
  },
})(Tabs);

const CustomTab = withStyles({
  root: {
    '&:focus': {
      color: 'transparent',
    },
    "& .MuiTab-wrapper": {
      color: '#1b2127',
    },
  },
})(Tab);

const mapStateToProps = (state) => ({
  formErrorMessage: state.user.signUp.formErrorMessage,
  selectedRole: state.user.signUp.selectedRole,
  alertSuccess: state.user.alertSuccess,
});

const mapDispatchToProps = (dispatch) => ({
  setRoleUser: () => dispatch(setRoleUser()),

  setRoleManager: () => dispatch(setRoleManager()),

  handleEmailInputChange: (event) => {
    dispatch(changeEmailInputSignUp(event.target.value))
  },
  handlePasswordInputChange: (event) => {
    dispatch(changePasswordInputSignUp(event.target.value))
  },
  handlePasswordConfirmInputChange: (event) => {
    dispatch(changePasswordConfirmInputSignUp(event.target.value))
  },

  handleSignUpSumbmit: (event) => {
    event.preventDefault();
    dispatch(signUp())
  },
  handleSelectRole : (e, value) => {
    dispatch(selectRole(value));
  }
})

const SignUp = ({
  handleEmailInputChange,
  handlePasswordInputChange,
  handlePasswordConfirmInputChange,
  email,
  password,
  passwordConfirm,
  handleSignUpSumbmit,
  setRoleManager,
  setRoleUser,
  formErrorMessage,
  handleSelectRole,
  selectedRole,
  alertSuccess,
}) => {
  const history = useHistory();
  useEffect(() => {
    if (alertSuccess) history.push('/');
  }, [alertSuccess]);

  
  return (
    <div className="modal">
      <div className="modal__container">
        <header className="modal__container__header">
          <img className="modal__container__header__logo" src={logo} alt="" />
          <p className="modal__container__header__slogan">Où sortir ? La Taupe vous dit tout !</p>
        </header>
        <form className="modal__container__form modal__container__form--signup" noValidate onSubmit={handleSignUpSumbmit}>
        {formErrorMessage.length > 0 
        && <Alert className="modal__container__form__errors" severity="error">
          <ul className="modal__container__form__errors__list">
            {formErrorMessage.map((error) => 
            (<li key={error}>{error}</li>)
            )}
          </ul>
          </Alert>}
          <p className="modal__container__form__title">S'inscrire</p>
          <CustomTabs 
              textColor="primary"
              centered
              value={selectedRole}
              onChange={handleSelectRole}
            >
              <CustomTab onClick={setRoleUser} label="Utilisateur" />
              <CustomTab onClick={setRoleManager} label="Propriétaire" />
            </CustomTabs>
          <CustomTextField
          id="email"
          label="Email"
          variant="outlined"
          value={email}
          onChange={handleEmailInputChange}
          autoFocus
          />
          <CustomTextField
          id="password"
          type="password"
          label="Mot de passe"
          variant="outlined"
          value={password}
          onChange={handlePasswordInputChange}
          />
          <CustomTextField
          type="password"
          id="passwordConfirm"
          label="Confirmation mot de passe"
          variant="outlined"
          value={passwordConfirm}
          onChange={handlePasswordConfirmInputChange}
          />
          <button type="submit" className="modal__container__form__button">
           <IconButton
           color={4}
           content="S'inscrire"
            />
          </button>
          <p>Déja inscrit? <Link to="/">Se connecter</Link></p>
        </form>
      </div>
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(SignUp);
