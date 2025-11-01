import axios from 'axios';
import { useHistory } from 'react-router';

const API_URL = 'http://localhost:3000';
// "http://ec2-34-204-95-197.compute-1.amazonaws.com";

export const AUTH_START = 'AUTH_START';
export const AUTH_SUCCESS = 'AUTH_SUCCESS';
export const AUTH_ERROR = 'AUTH_ERROR';
export const DISCONNECT = 'DISCONNECT';
export const CHANGE_INPUT_EMAIL = 'CHANGE_INPUT_EMAIL';
export const CHANGE_INPUT_PASSWORD = 'CHANGE_INPUT_PASSWORD';
export const SKIP_LOGIN = 'SKIP_LOGIN';

export const CHANGE_EMAIL_INPUT_ACCOUNT = 'CHANGE_EMAIL_INPUT_ACCOUNT';
export const CHANGE_PASSWORD_INPUT_ACCOUNT = 'CHANGE_PASSWORD_INPUT_ACCOUNT';
export const CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNT =
  'CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNT';

export const UPDATE_ACCOUNT_ERROR = 'UPDATE_ACCOUNT_ERROR';
export const UPDATE_ACCOUNT_SUCCESS = 'UPDATE_ACCOUNT_SUCCESS';

export const CHANGE_EMAIL_INPUT_ACCOUNTPRO = 'CHANGE_EMAIL_INPUT_ACCOUNTPRO';
export const CHANGE_PASSWORD_INPUT_ACCOUNTPRO =
  'CHANGE_PASSWORD_INPUT_ACCOUNTPRO';
export const CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNTPRO =
  'CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNTPRO';

export const CHANGE_EMAIL_INPUT_SIGNUP = 'CHANGE_EMAIL_INPUT_SIGNUP';
export const CHANGE_PASSWORD_INPUT_SIGNUP = 'CHANGE_PASSWORD_INPUT_SIGNUP';
export const CHANGE_PASSWORDCONFIRM_INPUT_SIGNUP =
  'CHANGE_PASSWORDCONFIRM_INPUT_SIGNUP';
export const CHANGE_ROLE = 'CHANGE_ROLE';
export const SIGN_UP_SUCCESS = 'SIGN_UP_SUCCESS';
export const SIGN_UP_ERROR = 'SIGN_UP_ERROR';

export const SET_USER_POSITION = 'SET_USER_POSITION';
export const SET_USER_INFO = 'SET_USER_INFO';

export const CHANGE_USER_FAVORITES_SUCCESS = "CHANGE_USER_FAVORITES_SUCCESS"
export const ROLE_USER = "ROLE_USER";
export const ROLE_MANAGER = "ROLE_MANAGER";
export const SELECT_ROLE = "SELECT_ROLE";


//AUTH
export const auth = () => {
  return async (dispatch, getState) => {
    console.log('authStart');
    dispatch(authStart());
    const { emailInputValue, passwordInputValue } = getState().user.auth;
    try {
      console.log(emailInputValue, passwordInputValue);
      const response = await axios.post(`${API_URL}/auth`, {
        email: emailInputValue,
        password: passwordInputValue,
      });
      console.log('DATA', response.data);
      if (response.status === 200) {
        localStorage.setItem("token", response.data.token);
        dispatch(authSuccess());
      } else {
        dispatch(authError());
      }
      dispatch(getUserInfo)
    } catch (error) {
      console.log('authError');
      dispatch(authError());
    }
  };
};

export const removeToken = () => {
  return (dispatch) => {
    localStorage.removeItem('token');

    dispatch(disconnect());
  };
};

export const disconnect = () => ({
  type: DISCONNECT,
});

export const authStart = () => ({
  type: AUTH_START,
});
export const authSuccess = (token) => ({
  type: AUTH_SUCCESS,
  token,
});
export const authError = () => ({
  type: AUTH_ERROR,
});

export const changeInputEmail = (newValue) => ({
  type: CHANGE_INPUT_EMAIL,
  newValue,
});

export const changeInputPassword = (newValue) => ({
  type: CHANGE_INPUT_PASSWORD,
  newValue,
});

export const skipLogin = () => ({
  type: SKIP_LOGIN,
});

//SIGN UP

export const changeEmailInputSignUp = (newValue) => ({
  type: CHANGE_EMAIL_INPUT_SIGNUP,
  newValue,
});

export const changePasswordInputSignUp = (newValue) => ({
  type: CHANGE_PASSWORD_INPUT_SIGNUP,
  newValue,
});

export const changePasswordConfirmInputSignUp = (newValue) => ({
  type: CHANGE_PASSWORDCONFIRM_INPUT_SIGNUP,
  newValue,
});

export const signUp = () => {
  return async (dispatch, getState) => {
    console.log("SignUp start");
    const role = getState().user.signUp.role;
    console.log(role)
    const { emailSignUp, passwordSignUp, passwordConfirm } =
      getState().user.signUp;
    try {
      const response = await axios.post(`${API_URL}/me`, {
        email: emailSignUp,
        password: passwordSignUp,
        passwordConfirm: passwordConfirm,
        role: role,
      });
      console.log(response.data.message)
      dispatch(signUpSuccess(response.data.message));
    } catch (error) {
      if (error.response.status === 400) {
        console.log(error.response.data.errors);
        dispatch(signUpError(error.response.data.errors));
      }
    }
  };
};

export const signUpSuccess = (successMessage) => ({
  type: SIGN_UP_SUCCESS,
  successMessage
})

export const signUpError = (errorsList) => ({
  type: SIGN_UP_ERROR,
  errorsList
})

export const selectRole = (role) => ({
  type: SELECT_ROLE,
  role
})

export const setRoleUser = () => ({
  type: ROLE_USER,
});

export const setRoleManager = () => ({
  type: ROLE_MANAGER,
});

  

//ACCOUNTPRO

export const changeInputEmailAccountPro = (newValue) => ({
  type: CHANGE_EMAIL_INPUT_ACCOUNTPRO,
  newValue,
});

export const changeInputPasswordAccountPro = (newValue) => ({
  type: CHANGE_PASSWORD_INPUT_ACCOUNTPRO,
  newValue,
});

export const changeInputConfirmPasswordAccountPro = (newValue) => ({
  type: CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNTPRO,
  newValue,
});

export const accountPro = () => {
  return async (dispatch, getState) => {
    console.log('enregistrement efféctué');
    const { emailAccountPro, passwordAccountPro, passwordConfirmAccountPro } =
      getState().user.accountPro;
    try {
      console.log(
        emailAccountPro,
        passwordAccountPro,
        passwordConfirmAccountPro
      );
      const response = await axios.patch(`${API_URL}/Pro`, {
        email: emailAccountPro,
        password: passwordAccountPro,
        passwordConfirmAccountPro: passwordConfirmAccountPro,
      });
      console.log('DATA', response.data);
      if (response.status === 200) {
        console.log('données modifié: ', response.data);
      } else {
        console.log('error de création');
      }
    } catch (error) {
      console.log(error);
    }
  };
};

//ACCOUNT

export const changeInputEmailAccount = (newValue) => ({
  type: CHANGE_EMAIL_INPUT_ACCOUNT,
  newValue,
});

export const changeInputPasswordAccount = (newValue) => ({
  type: CHANGE_PASSWORD_INPUT_ACCOUNT,
  newValue,
});

export const changeInputConfirmPasswordAccount = (newValue) => ({
  type: CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNT,
  newValue,
});

export const getUserInfo = () => {
  return async (dispatch) => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const response = await axios.get(`${API_URL}/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const userInfo = response.data.user;
        dispatch(setUserInfo(userInfo));
        dispatch(changeInputEmailAccount(userInfo.email));
      }
    } catch (error) {
      console.log(error);
    }
  };
};

export const setUserInfo = (userInfo) => ({
  type: SET_USER_INFO,
  userInfo,
});

export const accountSave = () => {
  return async (dispatch, getState) => {
    console.log('enregistrement effectué');
    const token = localStorage.getItem('token');
    const { emailAccount, passwordAccount, confirmPasswordAccount } =
      getState().user.Account;
    try {
      console.log(emailAccount, passwordAccount, confirmPasswordAccount);
      const response = await axios.patch(
        `${API_URL}/me`,
        {
          email: emailAccount,
          password: passwordAccount,
          passwordConfirm: confirmPasswordAccount,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('DATA', response.data);
      console.log('données modifiées: ', response.data);
      dispatch(accountSaveSuccess());
    } catch (error) {
      console.log('error de création', error.response.data.errors);
      dispatch(accountSaveError(error.response.data.errors));
    }
  };
};

export const accountSaveError = (errorsList) => ({
  type: UPDATE_ACCOUNT_ERROR,
  errorsList,
});

export const accountSaveSuccess = () => ({
  type: UPDATE_ACCOUNT_SUCCESS,
});

//GEO

export const setUserPosition = (position) => ({
  type: SET_USER_POSITION,
  position,
});

//FAVORITES

export const changeUserFavorites = (establishmentId) => {
  return async (dispatch, getState) => {
    const { isInFavorites } =
      getState().establishments;
    const token = localStorage.getItem("token");
    try {
      let response;
      const configHeaders = {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      }
      if (!isInFavorites){
        console.log('AJOUT')
        response = await axios.get(`${API_URL}/favorite/${establishmentId}`, configHeaders);
      }else {
        console.log('DELETE')
        response = await axios.delete(`${API_URL}/favorite/${establishmentId}`, configHeaders)
      }
      console.log("DATA", response.data);
      dispatch(changeUserFavoritesSuccess())
    } catch (error) {
      console.log(error);
    }
  };
};

export const changeUserFavoritesSuccess = () => ({
  type: CHANGE_USER_FAVORITES_SUCCESS,
})
