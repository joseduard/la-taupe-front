import React from 'react';
import classNames from 'classnames';
import { SvgIcon } from '@material-ui/core';

const IconButton = ({ icon, color, outline, content, onClick }) => {
  const IconButtonClassnames = classNames({
    IconButton: true,
    'color-1': color === 1,
    'color-2': color === 2,
    'color-3': color === 3,
    'color-4': color === 4,
    outline: outline,
  });
  return (
    <div className={IconButtonClassnames} onClick={onClick}>
      {icon && <SvgIcon component={icon} />}
      <div className="IconButton__label">{content}</div>
    </div>
  );
};

export default IconButton;
