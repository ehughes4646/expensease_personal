import React from "react";
import palette from "../theme/palette";

interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  readOnly?: boolean;
  type?: string;
  name?: string;
  onChanged?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input = ({
  label,
  placeholder,
  value,
  readOnly,
  type = "text",
  name,
  onChanged,
}: InputProps) => (
  <div style={{ marginBottom: 14 }}>
    {label && (
      <div
        style={{
          fontSize: 12,
          color: palette.accentSoft,
          marginBottom: 5,
          fontWeight: 500,
        }}
      >
        {label}
      </div>
    )}
    <input
      name={name}
      readOnly={readOnly}
      type={type}
      value={value}
      onChange={onChanged}
      placeholder={placeholder}
      style={{
        width: "100%",
        background: palette.surface,
        border: `1px solid ${palette.border}`,
        borderRadius: 8,
        padding: "9px 12px",
        color: palette.text,
        fontSize: 14,
        outline: "none",
        fontFamily: "DM Sans, sans-serif",
      }}
    />
  </div>
);

export default Input;


