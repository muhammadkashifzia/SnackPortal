import React from 'react';
import PropTypes from 'prop-types';
import fieldArrowIcon from '../../assets/svgs/fieldArrowIcon.svg';

const SelectField = ({
  label,
  value,
  onChange,
  options,
  placeholder = '選択してください',
  required = false,
  error,
  className = '',
  disabled = false,
  bgColor = '#EFEFEF', // Default gray background
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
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
      <div className="relative mt-[16px]">
        <select
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
          className={`w-full pl-[16px] md:pl-[32px] pr-10 border-0 rounded appearance-none focus:outline-none focus:border-[#B900B3] focus:ring-2 focus:ring-[#B900B3] h-[59px] ${
            error ? 'border-red-500' : ''
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          style={{ backgroundColor: bgColor }} // Apply bgColor here
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div
          className="absolute inset-y-0 right-[0px] flex items-center pr-3 pointer-events-none rounded-r"
          style={{ backgroundColor: bgColor }} // Apply same bgColor to arrow container
        >
          <img src={fieldArrowIcon} alt="fieldArrowIcon" />
        </div>
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

SelectField.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ).isRequired,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  error: PropTypes.string,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  bgColor: PropTypes.string,
};

export default SelectField;
