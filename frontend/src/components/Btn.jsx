const Btn = ({ children, variant = "primary", onClicked, onFileSelect, style = {} }) => {
  const styles = {
    primary: { background: palette.accent, color: "#fff", border: "none" },
    outline: { background: "transparent", color: palette.accent, border: `1px solid ${palette.accent}` },
    danger: { background: palette.red, color: "#fff", border: "none" },
    ghost: { background: palette.card, color: palette.text, border: `1px solid ${palette.border}` },
    success: { background: palette.green, color: "#fff", border: "none" },
  };
  return (
    <button onClicked={onClicked} style={{ ...styles[variant], padding: "8px 18px", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer", ...style }}>
      {children}
    </button>
  );
};

export default Btn;


