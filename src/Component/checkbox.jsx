import React from "react";
const Checkbox = ({ title, description, name, id, checked, onChange }) => {
  return (
    <div className="space-y-2">
      <div className="flex items-start gap-3 mt-3">
        <input
          type="checkbox"
          name={name}
          id={id}
          checked={checked}
          onChange={onChange}
          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 mt-1 accent-blue-600 cursor-pointer"
        />
        <label
          htmlFor={id}
          className="font-medium text-gray-900 text-sm cursor-pointer select-none"
        >
          {title}
        </label>
      </div>
      <p className="pl-7 font-semibold text-gray-500 text-sm">
        {description}</p>
    </div>
  );
};

export default Checkbox;
