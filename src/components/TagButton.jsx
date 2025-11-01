import React from 'react';
import { SvgIcon } from '@material-ui/core';

const TagButton = ({ id, name, icon, onClick }) => {
  return (
    <div className="TagButton" onClick={onClick}>
      <SvgIcon component={icon} />
      <div className="TagButton__name">{name}</div>
    </div>
  );
};

export default TagButton;
