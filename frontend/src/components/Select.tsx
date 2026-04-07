import React from "react";
import palette from "../theme/palette";

interface SelectProps {
  label?: string;
  options: string[];
  value?: string;
  name?: string;
  onChanged?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Select = ({ 
  label, 
  options, 
  value, 
  name, 
  onChanged
}: SelectProps) => (
  <div style={{ marginBottom: 14 }}>
    {label && (
      <div
        style={{
          fontSize: 12,
          color: palette.muted,
          marginBottom: 5,
          fontWeight: 500,
        }}
      >
        {label}
      </div>
    )}

    <select
      name={name}
      value={value}
      onChange={onChanged}
      style={{
        width: "100%",
        background: palette.surface,
        border: `1px solid ${palette.border}`,
        borderRadius: 8,
        padding: "9px 12px",
        color: palette.text,
        fontSize: 14,
        outline: "none",
      }}
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  </div>
);

export default Select;

