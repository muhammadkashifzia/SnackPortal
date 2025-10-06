import React from 'react';
import PropTypes from 'prop-types';

const InputField = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  className = '',
  disabled = false,
  min,
  max,
  step,
  name, // Make sure name is extracted from props
}) => {
  return (
    <div className={`mb-[32px] ${className}`}>
      {label && (
        <div className="flex items-center">
          <label className="text-[16px] font-[700] text-[#1E1C1C]">
            {label}
          </label>
          {required && (
            <span className="ml-[8px] px-1.5 text-[12px] font-normal bg-[#FAD1D6] text-[#A41428] rounded-full">
              必須
            </span>
          )}
        </div>
      )}
      <input
        type={type}
        name={name} // Pass name to input element
        value={value}
        onChange={onChange} // This now receives the full event
        placeholder={placeholder}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        className={`w-full px-[16px] md:px-[32px] mt-[14px] bg-[#EFEFEF] border-0 rounded focus:outline-none focus:border-[#B900B3] focus:ring-2 focus:ring-[#B900B3] h-[59px] ${
          error ? 'border-red-500' : ''
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

InputField.propTypes = {
  label: PropTypes.string,
  type: PropTypes.oneOf(['text', 'number', 'email', 'password', 'tel']),
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  error: PropTypes.string,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
};

export default InputField;
