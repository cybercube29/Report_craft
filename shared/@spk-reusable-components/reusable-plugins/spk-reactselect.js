"use client";

import Select from "react-select";

const SpkSelect = ({
  option,
  menuplacement,
  id,
  autofocus,
  noOptionsmessage,
  classNameprefix,
  defaultvalue,
  mainClass,
  onfunchange,
  disabled,
  name,
  getValue,
  clearable,
  multi,
  searchable,
  placeholder,
  height = 25,
  fontSize = 9,
  ...rest
}) => {
  const customStyles = {
    control: (provided) => ({
      ...provided,
      minHeight: `${height}px`,
      height: `${height}px`,
    }),
    valueContainer: (provided) => ({
      ...provided,
      padding: "0 6px",
      maxHeight: `${height}px`,
      overflowY: "auto", 
      display: "flex",
      flexWrap: "wrap",
    }),
    input: (provided) => ({
      ...provided,
      margin: 0,
      padding: 0,
      fontSize: `${fontSize}px`,
      fontWeight: 400,
    }),
    indicatorsContainer: (provided) => ({
      ...provided,
      height: `${height}px`,
    }),
    option: (provided, state) => ({
      ...provided,
      padding: "3px 6px",
      fontSize: `${fontSize}px`,
      backgroundColor: state.isSelected
        ? "#5d87ff"
        : state.isFocused
        ? "#f0f4ff"
        : "white",
      color: state.isSelected ? "white" : "#333",
      cursor: "pointer",
    }),
    menu: (provided) => ({
      ...provided,
      fontSize: "12px",
    }),
    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
  };

  return (
    <Select
      name={name}
      options={option}
      className={mainClass}
      id={id}
      onChange={onfunchange}
      isDisabled={disabled}
      isMulti={multi}
      menuPlacement={menuplacement}
      classNamePrefix={classNameprefix}
      defaultValue={defaultvalue}
      value={getValue}
      isClearable={clearable}
      isSearchable={searchable}
      placeholder={placeholder}
      autoFocus={autofocus}
      noOptionsMessage={noOptionsmessage}
      styles={customStyles}
      menuPortalTarget={document.body}
      {...rest}
    />
  );
};

export default SpkSelect;
