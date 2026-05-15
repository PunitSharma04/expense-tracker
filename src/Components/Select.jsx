import React from "react";

export default function Select({
  className,
  label,
  id,
  name,
  value,
  onChange,
  options,
  defaultOption,
  error,
}) {
  return (
    <div className={className}>
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        // ref={categoryRef}
      >
        {defaultOption && (
          <option value="">
            {defaultOption}
          </option>
        )}

        {options.map((option, i) => {
          return (
            <option key={i} value={option}>
              {option}
            </option>
          );
        })}
      </select>
      {!error ? "" : <p className="error">{error}</p>}
    </div>
  );
}


