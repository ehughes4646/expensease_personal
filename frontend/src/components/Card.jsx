const Card = ({ children, style = {} }) => (
  <div style={{ background: palette.card, border: `1px solid ${palette.border}`, borderRadius: 12, padding: 20, ...style }}>
    {children}
  </div>
);

export default Card;