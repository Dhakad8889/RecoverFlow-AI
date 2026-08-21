import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: 20, padding: "16px 24px", borderBottom: "1px solid #eee" }}>
      <strong>RecoverFlow AI</strong>
      <Link to="/">Dashboard</Link>
      <Link to="/cases">Cases</Link>
    </nav>
  );
}
