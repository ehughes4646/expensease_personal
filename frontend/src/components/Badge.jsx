const Badge = ({ color, children }) => {
  const colors = {
    green: { bg: palette.greenSoft, text: palette.green },
    red: { bg: palette.redSoft, text: palette.red },
    yellow: { bg: palette.yellowSoft, text: palette.yellow },
    blue: { bg: palette.accentSoft, text: palette.accent },
    gray: { bg: "#1e2336", text: palette.muted },
  };
  const c = colors[color] || colors.gray;
  return (
    <span style={{ background: c.bg, color: c.text, padding: "2px 10px", borderRadius: 99, fontSize: 12, fontWeight: 500, letterSpacing: 0.3 }}>
      {children}
    </span>
  );
};

export default Badge;