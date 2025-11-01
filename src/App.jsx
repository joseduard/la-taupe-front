import React from 'react';
// de aqui fluyen los datos
import { Provider } from 'react-redux';
// le store as le export par defaul alors on n'utilise pas le corchetes pour le importer
import store from './store';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignUp from './pages/SignUp';
import ModalConnexion from './pages/ModalConnexion';
import Search from './pages/Search';
import EstablishmentPage from './pages/EstablishmentPage';
import CreateEstablishment from './pages/CreateEstablishment';
import UpdateEstablishment from './pages/UpdateEstablishment';
import Account from './pages/Account';
import EventAdd from './pages/EventAdd';
import EventUpdate from './pages/EventUpdate';
import Dashboard from './pages/Dashboard';
import AboutUs from './pages/AboutUs';
import { createMuiTheme, ThemeProvider } from '@material-ui/core';

const theme = createMuiTheme({
  palette: {
    primary: {
      main: '#ff644f',
    },
    success: {
      main: '#ff644f',
    },
    secondary: {
      main: '#1b2127',
    },
  },
});
// Provider store vas dire utilise ce store, provider doit englobe toute la fucntion app car toutes las donnees enregistres dans les reducers seran disponibles dans tout le projet
function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <BrowserRouter>
          <ThemeProvider theme={theme}>
            <Switch>
              <Route path="/" exact component={Home} />
              <Route path="/signup" exact component={SignUp} />
              <Route
                path="/establishment/add"
                exact
                component={CreateEstablishment}
              />
              <Route path="/account" exact component={Account} />
              <Route
                path="/establishment/:id/update"
                exact
                component={UpdateEstablishment}
              />
              <Route
                path="/establishment/:id/event/add"
                exact
                component={EventAdd}
              />
              <Route
                path="/establishment/:id/event/:eventId/update"
                exact
                component={EventUpdate}
              />
              <Route path="/auth" exact component={ModalConnexion} />
              <Route path="/search" exact component={Search} />
              <Route path="/search/:type/:query" exact component={Search} />
              <Route
                path="/establishment/:id"
                exact
                component={EstablishmentPage}
              />
              <Route path="/dashboard/:id" exact component={Dashboard} />
              <Route path="/about" exact component={AboutUs} />
            </Switch>
          </ThemeProvider>
        </BrowserRouter>
      </Provider>
    </div>
  );
}

export default App;

// exact path. la racine quan le utilisateur visit la page ... je veus charger montrer le composant .... 