/* eslint-disable react/jsx-pascal-case */
// import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { auth, getLatestEvents } from '../store/actions';
import IconButton from '../components/IconButton';
import Toolbar from '../components/Toolbar';
import ToolbarButton from '../components/ToolbarButton';
import AccessAlarmIcon from '@material-ui/icons/AccessAlarm';
import AcUnitIcon from '@material-ui/icons/AcUnit';

const mapStateToProps = (state) => ({
  state: state,
});

const mapDispatchToProps = (dispatch) => ({
  auth: () => dispatch(auth()),
  getLatestEvents: () => dispatch(getLatestEvents()),
});

const TestAuth = ({ state, auth, getLatestEvents }) => {
  return (
    <div>
      <div>
        <IconButton color={1} content="Auth test" onClick={auth} />
        {state.auth.message}
      </div>
      <div>
        <IconButton
          color={2}
          content="Latest Events"
          onClick={getLatestEvents}
        />
        {state.home.events.map((event) => (
          <div>{event.name}</div>
        ))}
      </div>
      <Toolbar>
        <ToolbarButton icon={AccessAlarmIcon} content="Test1" />
        <ToolbarButton icon={AcUnitIcon} content="Test1" />
        <ToolbarButton icon={AccessAlarmIcon} content="Test1" />
      </Toolbar>
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(TestAuth);
