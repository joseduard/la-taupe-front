import React from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';

import TagPill from './TagPill';

import {
    selectTagClick,
    unSelectTagClick,
  } from '../actions/establishments';

const mapStateToProps = (state) => ({
    selectedTags: state.establishments.tagsSelector.selectedTags,
    unSelectedTags: state.establishments.tagsSelector.unSelectedTags,
  });
  
const mapDispatchToProps = (dispatch) => ({
  handleSelectTagClick: (tag) => {
    dispatch(selectTagClick(tag))
  },

  handleUnSelectTagClick:(tag) => {
    dispatch(unSelectTagClick(tag))
  },
  });

const TagsSelector = ({unSelectedTags, selectedTags, handleSelectTagClick,  handleUnSelectTagClick}) => (
  <div className="TagSelector">
    <div className="TagSelector__unSelectedTags">
      {unSelectedTags.map((tag) => (
        <TagPill key={tag.id}
          name={tag.name}
          color={4}
          onClick={() => {
            handleSelectTagClick(tag);
          }}
        />))}
    </div>
    <div className="TagSelector__selectedTags">
      {selectedTags.map((tag)  =>  (
        <TagPill key={tag.id}
          name={tag.name}
          onClick={() => {
            handleUnSelectTagClick(tag);
          }}
        />
      ))}
    </div>
  </div>
)

TagsSelector.propTypes = {
    selectedTags: PropTypes.array.isRequired,
    unSelectedTags: PropTypes.array.isRequired,
    handleSelectTagClick: PropTypes.func.isRequired,
    handleUnSelectTagClick: PropTypes.func.isRequired,
  };

export default connect(mapStateToProps, mapDispatchToProps)(TagsSelector);