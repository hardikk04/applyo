import React from "react";

type DropdownProps = {
  title: string;
  option: string[];
  handleCategory: (value: string) => void;
};

function Dropdown({ title, option, handleCategory }: DropdownProps) {
  return (
    <div className="select">
      <select
        onChange={(e) => handleCategory(e.target.value)}
        defaultValue="0"
        name="format"
        id="format"
      >
        <option value="0" disabled>
          {title}
        </option>
        {option.map((t, index) => (
          <option key={index} value={t}>
            {t.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Dropdown;
