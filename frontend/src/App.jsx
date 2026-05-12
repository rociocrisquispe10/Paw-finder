import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom"
import Home from "./pages/Home"
import Dashboard from "./pages/Dashboard"
import Mapa from "./pages/Mapa"
import Campanas from "./pages/Campanas"
import Mascota from "./pages/Mascota"
import Login from "./pages/Login"
import Veterinarias from "./pages/Veterinarias"
import Cartel from "./pages/Cartel"

function Navbar() {
  const loc = useLocation()
  const links = [
    ["🏠 Inicio", "/"],
    ["📊 Dashboard", "/dashboard"],
    ["🗺️ Mapa", "/mapa"],
    ["📢 Campañas", "/campanas"],
    ["🐕 Mascota", "/mascota"],
    ["🏥 Veterinarias", "/veterinarias"],
    ["🖨️ Cartel", "/cartel"],
  ]

  return (
    <nav style={{ background: "#0a4a3b", borderBottom: "2px solid #1a7a60", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 24px" }}>

      <Link to="/" style={{ textDecoration: "none", fontFamily: "'Fredoka One', cursive", fontSize: 20, fontWeight: 900, color: "#f0c040" }}>
        🐾 PawFinder
      </Link>

      <div style={{ display: "flex", gap: 4 }}>
        {links.map(([name, path]) => (
          <Link
            key={path}
            to={path}
            style={{
              textDecoration: "none",
              fontSize: 12,
              fontWeight: 800,
              padding: "6px 12px",
              borderRadius: 20,
              background: loc.pathname === path ? "#1d9e75" : "transparent",
              color: loc.pathname === path ? "white" : "#a8e6cf",
            }}
          >
            {name}
          </Link>
        ))}
      </div>

      <Link to="/login" style={{ textDecoration: "none" }}>
        <button style={{ background: "#f0c040", color: "#0a3d2d", border: "none", borderRadius: 20, padding: "8px 18px", fontWeight: 900, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
          Ingresar
        </button>
      </Link>

    </nav>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mapa" element={<Mapa />} />
        <Route path="/campanas" element={<Campanas />} />
        <Route path="/mascota" element={<Mascota />} />
        <Route path="/login" element={<Login />} />
        <Route path="/veterinarias" element={<Veterinarias />} />
        <Route path="/cartel" element={<Cartel />} />
      </Routes>
    </BrowserRouter>
  )
}