import React from 'react';
import { SvgIcon } from '@material-ui/core';

const ToolbarButton = ({ icon, content, onClick }) => {
  return (
    <div className="ToolbarButton" onClick={onClick}>
      <SvgIcon component={icon} />
      <div className="content">{content}</div>
    </div>
  );
};

export default ToolbarButton;
