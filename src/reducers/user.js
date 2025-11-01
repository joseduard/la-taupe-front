import {
  CHANGE_INPUT_EMAIL,
  CHANGE_INPUT_PASSWORD,
  AUTH_START,
  AUTH_SUCCESS,
  AUTH_ERROR,
  DISCONNECT,
  SKIP_LOGIN,
  CHANGE_EMAIL_INPUT_SIGNUP,
  CHANGE_PASSWORD_INPUT_SIGNUP,
  CHANGE_PASSWORDCONFIRM_INPUT_SIGNUP,
  CHANGE_EMAIL_INPUT_ACCOUNTPRO,
  CHANGE_PASSWORD_INPUT_ACCOUNTPRO,
  CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNTPRO,
  CHANGE_EMAIL_INPUT_ACCOUNT,
  CHANGE_PASSWORD_INPUT_ACCOUNT,
  CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNT,
  CHANGE_ROLE,
  UPDATE_ACCOUNT_ERROR,
  UPDATE_ACCOUNT_SUCCESS,
  SET_USER_POSITION,
  SET_USER_INFO,
  ROLE_USER,
  ROLE_MANAGER,
  SIGN_UP_SUCCESS,
  SIGN_UP_ERROR,
  SELECT_ROLE,
} from "../actions/user";

import { DELETE_ESTABLISHMENT_SUCCESS } from "../actions/establishments";
import { CLEAR_ALERT_SUCCESS } from "../actions/dashboard";

let token = null;

const checkLocalToken = () => {
  token = localStorage.getItem("token");
  if (token) {
    if (token === "anonymous") return false;
    console.log("token trouve");
    return true;
  } else return false;
};

const initialState = {
  auth: {
    emailInputValue: "",
    passwordInputValue: "",
    isAuth: checkLocalToken() ? true : false,
    token: checkLocalToken() ? token : "",
    message: "",
    successMessage: "",
  },
  signUp: {
    emailSignUp: "",
    passwordSignUp: "",
    passwordConfirm: "",
    role: "user",
    formErrorMessage: [],
    successMessage: "",
    selectedRole: 0, //0 => user, 1 => manager
  },
  AccountPro: {
    emailAccountPro: "",
    passwordAccountPro: "",
    confirmPasswordAccountPro: "",
  },
  position: {},
  Account: {
    emailAccount: "",
    passwordAccount: "",
    confirmPasswordAccount: "",
    formErrorMessage: [],
    updateSuccess: false,
  },
  userInfo: {},
  alertSuccess: false,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case CHANGE_INPUT_EMAIL:
      return {
        ...state,
        auth: {
          ...state.auth,
          emailInputValue: action.newValue,
        },
      };
    case CHANGE_INPUT_PASSWORD:
      return {
        ...state,
        auth: {
          ...state.auth,
          passwordInputValue: action.newValue,
        },
      };
    case AUTH_START:
      return {
        ...state,
        auth: {
          ...state.auth,
          // message: "Authentification en cours",
        },
      };
    case AUTH_SUCCESS:
      return {
        ...state,
        auth: {
          ...state.auth,
          isAuth: true,
          emailInputValue: "",
          passwordInputValue: "",
          message: "",
          token: action.token,
        },
      };
    case AUTH_ERROR:
      return {
        ...state,
        auth: {
          ...state.auth,
          isAuth: false,
          message: "Email ou mot de passe invalide",
        },
      };
    case DISCONNECT:
      return {
        ...state,
        auth: {
          ...state.auth,
          isAuth: false,
          token: "",
        },
      };
    case SKIP_LOGIN:
      return {
        ...state,
      };

    case CHANGE_EMAIL_INPUT_SIGNUP:
      return {
        ...state,
        signUp: {
          ...state.signUp,
          emailSignUp: action.newValue,
        },
      };
    case CHANGE_PASSWORD_INPUT_SIGNUP:
      return {
        ...state,
        signUp: {
          ...state.signUp,
          passwordSignUp: action.newValue,
        },
      };
    case CHANGE_PASSWORDCONFIRM_INPUT_SIGNUP:
      return {
        ...state,
        signUp: {
          ...state.signUp,
          passwordConfirm: action.newValue,
        },
      };
    case CHANGE_ROLE:
      return {
        ...state,
        signUp: {
          ...state.signUp,
          role: action.newValue,
        },
      };

    case CHANGE_EMAIL_INPUT_ACCOUNTPRO:
      return {
        ...state,
        AccountPro: {
          ...state.AccountPro,
          emailAccountPro: action.newValue,
        },
      };

    case CHANGE_PASSWORD_INPUT_ACCOUNTPRO:
      return {
        ...state,
        AccountPro: {
          ...state.AccountPro,
          passwordAccountPro: action.newValue,
        },
      };

    case CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNTPRO:
      return {
        ...state,
        AccountPro: {
          ...state.AccountPro,
          confirmPasswordAccountPro: action.newValue,
        },
      };

    case SET_USER_POSITION:
      return {
        ...state,
        position: action.position,
      };
    case SET_USER_INFO:
      return {
        ...state,
        userInfo: action.userInfo,
        alertSuccess: false,
      };
    case CHANGE_EMAIL_INPUT_ACCOUNT:
      return {
        ...state,
        Account: {
          ...state.Account,
          emailAccount: action.newValue,
          updateSuccess: false,
        },
      };

    case CHANGE_PASSWORD_INPUT_ACCOUNT:
      return {
        ...state,
        Account: {
          ...state.Account,
          passwordAccount: action.newValue,
          updateSuccess: false,
        },
      };

    case CHANGE_PASSWORDCONFIRM_INPUT_ACCOUNT:
      return {
        ...state,
        Account: {
          ...state.Account,
          confirmPasswordAccount: action.newValue,
          updateSuccess: false,
        },
      };
    case UPDATE_ACCOUNT_SUCCESS:
      return {
        ...state,
        Account: {
          ...state.Account,
          formErrorMessage: [],
        },
        alertSuccess: true,
      };
    case UPDATE_ACCOUNT_ERROR:
      return {
        ...state,
        Account: {
          ...state.Account,
          formErrorMessage: action.errorsList,
        },
        alertSuccess: false,
      };
    case ROLE_USER:
      return {
        ...state,
        signUp: {
          ...state.signUp,
          role: "user",
        },
      };
    case ROLE_MANAGER:
      return {
        ...state,
        signUp: {
          ...state.signUp,
          role: "manager",
        },
      };
    case SIGN_UP_SUCCESS:
      return {
        ...state,
        signUp: {
          ...state.signUp,
          successMessage: state.signUp.successMessage,
        },
        alertSuccess: true,
      };
    case SIGN_UP_ERROR:
      return {
        ...state,
        signUp: {
          ...state.signUp,
          formErrorMessage: action.errorsList,
        },
      };
    case SELECT_ROLE:
      return {
        ...state,
        signUp: {
          ...state.signUp,
          selectedRole: action.role,
        },
      };
    case DELETE_ESTABLISHMENT_SUCCESS:
      console.log(action.establishmentId);
      const newEstablishment = state.userInfo.establishments.filter(
        (establishment) => establishment.id != action.establishmentId
      );
      console.log(newEstablishment);
      return {
        ...state,
        userInfo: {
          ...state.userInfo,
          establishments: newEstablishment,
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
