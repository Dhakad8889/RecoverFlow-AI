export default function Button({ children, variant = "primary", onClick, disabled, ...props }) {
  const styles = {
    primary: { background: "#185FA5", color: "#fff" },
    danger: { background: "#A32D2D", color: "#fff" },
    ghost: { background: "transparent", color: "#185FA5", border: "1px solid #185FA5" },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "8px 16px",
        borderRadius: 6,
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        ...styles[variant],
      }}
      {...props}
    >
      {children}
    </button>
  );
}
