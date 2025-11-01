import React from 'react';

const Toolbar = ({ children }) => {
  return (
    <div className="Toolbar">
      <div className="Toolbar__container">{children}</div>
    </div>
  );
};

export default Toolbar;
