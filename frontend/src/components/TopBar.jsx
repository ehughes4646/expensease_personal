const TopBar = ({ role = "Employee", name = "Alex Johnson", onNotif }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 24px", background: palette.surface, borderBottom: `1px solid ${palette.border}`, position: "sticky", top: 0, zIndex: 10 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ width: 32, height: 32, background: palette.accent, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14 }}>F</div>
      <span style={{ fontWeight: 600, fontSize: 15, color: palette.white }}>FDM <span style={{ color: palette.muted, fontWeight: 400 }}>Expenses</span></span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <button onClick={onNotif} style={{ background: "none", border: "none", cursor: "pointer", color: palette.muted, fontSize: 18, position: "relative" }}>
        🔔 <span style={{ position: "absolute", top: -4, right: -4, width: 8, height: 8, background: palette.red, borderRadius: 99 }}></span>
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 30, height: 30, borderRadius: 99, background: palette.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, color: palette.accent }}>{name[0]}</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: palette.text }}>{name}</div>
          <div style={{ fontSize: 11, color: palette.muted }}>{role}</div>
        </div>
      </div>
    </div>
  </div>
);

export default TopBar;