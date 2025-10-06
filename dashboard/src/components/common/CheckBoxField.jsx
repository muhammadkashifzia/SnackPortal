import React from 'react';
import PropTypes from 'prop-types';

const CheckBoxField = ({
  label,
  checked,
  onChange,
  name,
  disabled = false,
  required = false,
  error,
  className = '',
  labelClassName = '',
}) => {
  const handleChange = (e) => {
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <div className={` ${className}`}>
      <div className="flex items-center space-x-[12px]">
        <div className="flex relative">
          <input
            type="checkbox"
            id={name}
            name={name}
            checked={checked}
            onChange={handleChange}
            disabled={disabled}
            required={required}
            className="custom-checkbox appearance-none h-5 w-5 rounded border border-gray-300 bg-white checked:bg-[#B900B3] checked:border-[#B900B3] focus:outline-none focus:ring-0 focus:ring-[#B900B3] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          />
          {checked && (
            <svg
              className="absolute top-0.5 left-0.5 h-4 w-4 text-white pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
        {label && (
          <div className="flex items-center">
            <label
              htmlFor={name}
              className={`text-[14px] font-normal text-[#1E1C1C] cursor-pointer ${labelClassName} ${
                disabled ? 'opacity-50' : ''
              }`}
            >
              {label}
            </label>
            {required && (
              <span className="ml-[8px] px-1.5 text-[12px] font-normal bg-[#FAD1D6] text-[#A41428] rounded-full">
                必須
              </span>
            )}
          </div>
        )}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

CheckBoxField.propTypes = {
  label: PropTypes.string,
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
  error: PropTypes.string,
  className: PropTypes.string,
  labelClassName: PropTypes.string,
};

export default CheckBoxField; 