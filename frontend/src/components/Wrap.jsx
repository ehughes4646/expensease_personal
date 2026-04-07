const Wrap = ({ children, role, name, onNotif }) => (
  <div style={{ minHeight: "100vh", background: palette.bg }}>
    <style>{css}</style>
    <TopBar role={role} name={name} onNotif={onNotif} />
    <div style={{ padding: "24px", maxWidth: 760, margin: "0 auto" }}>{children}</div>
  </div>
);

export default Wrap;