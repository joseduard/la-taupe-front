import React from 'react';
import classNames from 'classnames';
import { SvgIcon } from '@material-ui/core';

const TagPill = ({ id, name, isActive, onClick, color, icon }) => {
  return (
    <div
      className={classNames({
        TagPill: true,
        active: isActive,
        'color-1': color === 1,
        'color-2': color === 2,
        'color-3': color === 3,
        'color-4': color === 4,
      })}
      onClick={onClick}
    >
      {name}
      {icon && <SvgIcon component={icon} />}
    </div>
  );
};

export default TagPill;
