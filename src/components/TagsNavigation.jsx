import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { useHistory } from 'react-router';

import TagButton from './TagButton';
import BeachAccessIcon from '@material-ui/icons/BeachAccess';
import MusicNoteOutlinedIcon from '@material-ui/icons/MusicNoteOutlined';
import SportsSoccerIcon from '@material-ui/icons/SportsSoccer';
import LocalBarRoundedIcon from '@material-ui/icons/LocalBarRounded';

import {
  changeSearchQuery,
  changeSearchType,
  searchEstablishments,
} from '../actions/establishments';

const mapStateToProps = (state) => ({
  distance: state.establishments.search.distance,
});

const mapDispatchToProps = (dispatch) => ({
  changeSearchQuery: (query) => dispatch(changeSearchQuery(query)),
  changeSearchType: (type) => dispatch(changeSearchType(type)),
  searchEstablishments: (distance) => dispatch(searchEstablishments(distance)),
});

const TagsNavigation = ({
  changeSearchQuery,
  changeSearchType,
  searchEstablishments,
  distance,
}) => {
  const history = useHistory();
  const rapidTagSearch = (query) => {
    changeSearchType('tag');
    changeSearchQuery(query);
    searchEstablishments(distance);
    history.push('/search');
  };
  return (
    <div className="TagsNavigation">
      <TagButton
        name="Terrasses"
        icon={BeachAccessIcon}
        onClick={() => {
          rapidTagSearch('Terrasses');
        }}
      />
      <TagButton
        name="Concerts"
        icon={MusicNoteOutlinedIcon}
        onClick={() => {
          rapidTagSearch('Concerts');
        }}
      />
      <TagButton
        name="Sports"
        icon={SportsSoccerIcon}
        onClick={() => {
          rapidTagSearch('Sports');
        }}
      />
      <TagButton
        name="Évènements"
        icon={LocalBarRoundedIcon}
        onClick={() => {
          rapidTagSearch('Evènements');
        }}
      />
    </div>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(TagsNavigation);
