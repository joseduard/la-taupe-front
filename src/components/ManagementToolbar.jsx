import React from 'react';
import Toolbar from '../components/Toolbar';
import { connect } from 'react-redux';

import ToolbarButton from '../components/ToolbarButton';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import SaveAltIcon from '@material-ui/icons/SaveAlt';
import { useHistory } from 'react-router';
import PowerSettingsNewIcon from '@material-ui/icons/PowerSettingsNew';

import { removeToken } from '../actions/user';

const mapStateToProps = (state) => ({});

const mapDispatchToProps = (dispatch) => ({
  removeToken: () => dispatch(removeToken()),
});

const ManagementToolbar = ({ onSaveClick, removeToken }) => {
  const history = useHistory();

  const onDiscoClick = () => {
    removeToken();
    history.push('/');
  };

  const onBackClick = () => {
    history.go(-1);
  };

  return (
    <Toolbar>
      <ToolbarButton
        icon={ArrowBackIosIcon}
        content="Retour"
        onClick={onBackClick}
      />
      <ToolbarButton
        icon={PowerSettingsNewIcon}
        content="Se déconnecter"
        onClick={onDiscoClick}
      />
      <ToolbarButton
        icon={SaveAltIcon}
        content="Enregistrer"
        onClick={onSaveClick}
      />
    </Toolbar>
  );
};
export default connect(mapStateToProps, mapDispatchToProps)(ManagementToolbar);
