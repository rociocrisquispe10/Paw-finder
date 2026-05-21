import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom"
import Home from "./pages/Home"
import Mapa from "./pages/Mapa"
import Campanas from "./pages/Campanas"
import Login from "./pages/Login"
import Veterinarias from "./pages/Veterinarias"
import Reportes from "./pages/Reportes"
import Dashboard from "./pages/Dashboard"
import logo from "./assets/logo.jpg"

const boneStyle = `
  .bone-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    text-decoration: none;
    padding: 0;
    background: none;
    border: none;
    transition: transform 0.15s;
  }

  .bone-btn:hover {
    transform: scale(1.07);
  }

  .bone-svg {
    width: 160px;
    height: 80px;
  }

  .bone-body {
    fill: #e3d7bd;
    transition: fill 0.15s;
  }

  .bone-btn.active .bone-body,
  .bone-btn:hover .bone-body {
    fill: #e5b95b;
  }

  .bone-text {
    position: absolute;
    font-family: 'Montserrat', sans-serif;
    font-weight: 600;
    font-size: 12px;
    color: #0e3e46;
    pointer-events: none;
    white-space: nowrap;
  }

  .bone-btn.active .bone-text,
  .bone-btn:hover .bone-text {
    color: white;
  }

  * {
    font-family: 'Montserrat', sans-serif;
  }
`

function BoneLink({ name, path }) {
  const loc = useLocation()
  const active = loc.pathname === path

  return (
    <Link
      to={path}
      className={`bone-btn${active ? " active" : ""}`}
    >
      <svg
        className="bone-svg"
        viewBox="0 0 80 32"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          className="bone-body"
          x="10"
          y="8"
          width="60"
          height="16"
          rx="8"
        />

        <ellipse className="bone-body" cx="10" cy="9" rx="7" ry="6" />
        <ellipse className="bone-body" cx="10" cy="23" rx="7" ry="6" />
        <ellipse className="bone-body" cx="70" cy="9" rx="7" ry="6" />
        <ellipse className="bone-body" cx="70" cy="23" rx="7" ry="6" />
      </svg>

      <span className="bone-text">
        {name}
      </span>
    </Link>
  )
}

function Navbar() {
  const links = [
    ["Inicio", "/"],
    ["Panel de resumen", "/dashboard"],
    ["Reportar mascota", "/Reportes"],
    ["Mapa de reportes", "/mapa"],
    ["Campañas de vacunación", "/campanas"],
    ["Veterinarias", "/veterinarias"],
  ]

  return (
    <>
      <style>{boneStyle}</style>
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;900&display=swap"
        rel="stylesheet"
      />

      <nav
        style={{
          background: "#036668",
          borderBottom: "3px solid #0e2c36",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 24px",
          flexWrap: "wrap",
          gap: 14,
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            textDecoration: "none",
          }}
        >
          <img
            src={logo}
            alt="PawFinder Logo"
            style={{
              height: 70,
              width: "auto",
              borderRadius: 12,
            }}
          />
        </Link>

        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {links.map(([name, path]) => (
            <BoneLink
              key={path}
              name={name}
              path={path}
            />
          ))}
        </div>

        <Link to="/login">
          <button
            style={{
              background: "#f0c040",
              color: "#0a3d2d",
              border: "none",
              borderRadius: 20,
              padding: "10px 20px",
              fontWeight: 900,
              cursor: "pointer",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Ingresar
          </button>
        </Link>
      </nav>
    </>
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
        <Route path="/login" element={<Login />} />
        <Route path="/veterinarias" element={<Veterinarias />} />
        <Route path="/Reportes" element={<Reportes />} />
      </Routes>
    </BrowserRouter>
  )
}