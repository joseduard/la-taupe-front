import { combineReducers } from 'redux';

import establishmentsReducer from './establishments';
import userReducer from './user';

const rootReducer = combineReducers({
    user: userReducer,
    establishments: establishmentsReducer,
  });
  
  export default rootReducer;