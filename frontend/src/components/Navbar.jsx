import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>✨ Productivity</h2>
      <div>
        <Link to="/tasks">Tasks</Link>
        <Link to="/planner">Planner</Link>
        <Link to="/focus">Focus</Link>
        <Link to="/notes">Notes</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 10,

    background: "rgba(0,0,0,0.85)",
    backdropFilter: "blur(14px)",

    padding: "20px 50px",

    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",

    borderBottom: "1px solid rgba(255,215,0,0.2)"
  },
  logo: {
    margin: 0,
    fontWeight: "800",
    color: "#ffd700"
  }
};
