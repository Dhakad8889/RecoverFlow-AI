export default function Card({ children, style }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 10,
        padding: 16,
        background: "#fff",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
