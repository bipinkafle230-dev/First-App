import React from 'react';
import PropTypes from 'prop-types';

const Button = ({ onClick, children, className, disabled }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg transition duration-300 ease-in-out ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  onClick: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  disabled: PropTypes.bool,
};

Button.defaultProps = {
  className: 'bg-blue-500 text-white',
  disabled: false,
};

export default Button;