import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useHistory } from 'react-router';
import Toolbar from '../components/Toolbar';
import ToolbarButton from '../components/ToolbarButton';
import SearchIcon from '@material-ui/icons/Search';
import InfoIcon from '@material-ui/icons/Info';
import PersonIcon from '@material-ui/icons/Person';
import PersonAddIcon from '@material-ui/icons/PersonAdd';
import HomeRoundedIcon from '@material-ui/icons/HomeRounded';

const mapStateToProps = (state) => ({
  isAuth: state.user.auth.isAuth,
});

const mapDispatchToProps = (dispatch) => ({});

const MainToolbar = ({ isAuth }) => {
  useEffect(() => {}, []);

  const history = useHistory();

  //TODO: A REVOIR --------------
  let token = localStorage.getItem('token');
  const clearToken = () => {
    token = null;
    localStorage.clear();

    history.push('/');
  };
  // -------------------------------

  return (
    <Toolbar>
      <ToolbarButton
        icon={HomeRoundedIcon}
        content="Accueil"
        onClick={() => history.push('/')}
      />
      <ToolbarButton
        icon={SearchIcon}
        content="Rechercher"
        onClick={() => history.push('/search')}
      />
      <ToolbarButton
        icon={InfoIcon}
        content="A propos"
        onClick={() => history.push('/about')}
      />
      {isAuth ? (
        <ToolbarButton
          icon={PersonIcon}
          content="Mon compte"
          onClick={() => history.push('/account')}
        />
      ) : (
        <ToolbarButton
          icon={PersonAddIcon}
          content="Se connecter"
          onClick={clearToken}
        />
      )}
    </Toolbar>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(MainToolbar);
