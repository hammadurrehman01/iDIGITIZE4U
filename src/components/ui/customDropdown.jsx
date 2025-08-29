"use client";

import { ChevronDown, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function CustomDropdown({
  options = [],
  selected,
  onSelect,
  placeholder = "",
  className = "",
  optionsClassName = "",
  multiSelect = false,
  showRemoveicon = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    if (multiSelect) {
      const current = selected || [];
      const isSelected = current.includes(option.value);
      const updated = isSelected
        ? current.filter((item) => item !== option.value)
        : [...current, option.value];
      onSelect(updated);
    } else {
      onSelect(option.value);
      setIsOpen(false);
    }
  };

  const isOptionSelected = (value) =>
    multiSelect ? selected?.includes(value) : selected === value;

  const displayValue = () => {
    if (multiSelect) {
      if (!selected?.length) return placeholder;
      return options
        .filter((opt) => selected.includes(opt.value))
        .map((opt) => opt.label?.split("-").join(" "))
        .join(", ");
    }
    const found = options.find((opt) => opt.value === selected);
    return found?.label?.split("-").join(" ") || placeholder;
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full border border-[#6B6B6B] rounded-2xl h-[50px] px-4 py-3 text-left cursor-pointer flex justify-between items-center ${className}`}
      >
        <span
          className={`text-sm truncate flex items-center justify-between w-full ${
            !selected ? "text-[#6B6B6B]" : ""
          }`}
        >
          {displayValue()}
          <span
            className="block"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(null);
            }}
          >
            {selected && showRemoveicon && <X height={20} width={20} />}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul
          className={`absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto ${optionsClassName}`}
        >
          {options.map((option) => (
            <li
              key={option.value}
              onClick={() => handleSelect(option)}
              className={`px-4 py-2 text-sm cursor-pointer hover:bg-gray-100 capitalize flex justify-between ${
                isOptionSelected(option.value)
                  ? "bg-gray-100 font-semibold"
                  : ""
              }`}
            >
              {option.label?.split("-").join(" ")}
              {isOptionSelected(option.value) && (
                <span className="text-green-500 text-xs">✔</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
