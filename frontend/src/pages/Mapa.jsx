import { useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const TIPOS = ["Todos", "Perdidos", "Encontrados", "Posiblemente perdido"]

const TIPO_CONFIG = {
  perdido: { label: "Perdido", bg: "#fff0f0", color: "#DD6600", border: "#f5c6cb" },
  encontrado: { label: "Encontrado", bg: "#e8f5e9", color: "#007A7B", border: "#b2dfdb" },
  posiblementePerdido: { label: "Posiblemente perdido", bg: "#fff8e1", color: "#FFB300", border: "#ffe082" },
}

const reportes = [
  {
    id: 1,
    tipo: "perdido",
    nombre: "Max",
    raza: "Golden Retriever",
    tamaño: "Grande",
    color: "Dorado",
    zona: "Centro",
    fecha: "2025-05-10",
    lat: -15.8402,
    lng: -70.0219,
    foto: "https://images.dog.ceo/breeds/retriever-golden/n02099601_1234.jpg",
    descripcion: "Perdido cerca del mercado central. Lleva collar rojo.",
    contacto: "987 654 321",
  },
  {
    id: 2,
    tipo: "perdido",
    nombre: "Buddy",
    raza: "Jack Russell Terrier",
    tamaño: "Pequeño",
    color: "Blanco y marrón",
    zona: "Bellavista",
    fecha: "2025-05-11",
    lat: -15.8455,
    lng: -70.015,
    foto: "https://images.dog.ceo/breeds/terrier-jack/n02097658_1.jpg",
    descripcion: "Escapó del parque Pino. Muy juguetón.",
    contacto: "976 543 210",
  },
  {
    id: 3,
    tipo: "encontrado",
    nombre: "Luna",
    raza: "Poodle",
    tamaño: "Mediano",
    color: "Blanco",
    zona: "Salcedo",
    fecha: "2025-05-12",
    lat: -15.835,
    lng: -70.03,
    foto: "https://images.dog.ceo/breeds/poodle-standard/n02113799_2280.jpg",
    descripcion: "La encontré en la calle Grau, está en buen estado.",
    contacto: "965 432 109",
  },
  {
    id: 4,
    tipo: "posiblementePerdido",
    nombre: "Desconocido",
    raza: "Mestizo",
    tamaño: "Mediano",
    color: "Negro",
    zona: "Alto Puno",
    fecha: "2025-05-13",
    lat: -15.829,
    lng: -70.025,
    foto: "https://images.dog.ceo/breeds/mix.jpg",
    descripcion: "Lo vi corriendo solo por la Av. Floral.",
    contacto: null,
  },
]

function createFotoIcon(foto, tipo) {
  const cfg = TIPO_CONFIG[tipo === "posiblementePerdido" ? "posiblementePerdido" : tipo]
  const html = `
    <div style="
      width:48px; height:48px; border-radius:50%;
      border: 3px solid ${cfg.color};
      overflow:hidden; background:${cfg.bg};
      box-shadow: 0 2px 8px rgba(0,0,0,0.25);
      cursor:pointer;
    ">
      <img src="${foto}" style="width:100%;height:100%;object-fit:cover;"
        onerror="this.src='https://placedog.net/48/48'" />
    </div>
  `
  return L.divIcon({ html, className: "", iconSize: [48, 48], iconAnchor: [24, 48], popupAnchor: [0, -52] })
}

function ModalAvistamiento({ reporte, onClose }) {
  const [modo, setModo] = useState(null)
  const [foto, setFoto] = useState(null)
  const [nota, setNota] = useState("")
  const [enviado, setEnviado] = useState(false)

  function handleSOS() {
    setModo("sos")
    setTimeout(() => setEnviado(true), 1200)
  }

  function handleEnviar() {
    setTimeout(() => setEnviado(true), 800)
  }

  if (!reporte) return null
  const tipoKey = reporte.tipo === "posiblementePerdido" ? "posiblementePerdido" : reporte.tipo
  const cfg = TIPO_CONFIG[tipoKey]

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
      zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center",
      padding: "16px"
    }} onClick={onClose}>
      <div style={{
        background: "#fff", borderRadius: "20px", width: "100%", maxWidth: "420px",
        overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.18)"
      }} onClick={e => e.stopPropagation()}>

        {/* Foto header */}
        <div style={{ position: "relative", height: "180px", background: "#f5f0e8" }}>
          <img src={reporte.foto} alt={reporte.nombre}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={e => e.target.src = "https://placedog.net/420/180"} />
          <div style={{
            position: "absolute", top: "12px", left: "12px",
            background: cfg.color, color: "#fff",
            fontSize: "11px", fontWeight: 800, padding: "4px 10px",
            borderRadius: "20px", textTransform: "uppercase", letterSpacing: "0.05em"
          }}>{cfg.label}</div>
          <button onClick={onClose} style={{
            position: "absolute", top: "10px", right: "10px",
            background: "rgba(0,0,0,0.4)", border: "none", color: "#fff",
            borderRadius: "50%", width: "30px", height: "30px",
            cursor: "pointer", fontSize: "16px", display: "flex", alignItems: "center", justifyContent: "center"
          }}>✕</button>
        </div>

        <div style={{ padding: "16px 20px" }}>
          <h3 style={{ margin: "0 0 4px", fontSize: "20px", fontWeight: 900, color: "#007A7B" }}>{reporte.nombre}</h3>
          <p style={{ margin: "0 0 12px", fontSize: "13px", color: "#888" }}>
            {reporte.raza} • {reporte.tamaño} • {reporte.color} • {reporte.zona}
          </p>
          <p style={{ fontSize: "13px", color: "#555", margin: "0 0 16px", lineHeight: 1.5 }}>{reporte.descripcion}</p>

          {!modo && !enviado && (
            <>
              <p style={{ fontSize: "11px", fontWeight: 800, color: "#007A7B", textTransform: "uppercase", marginBottom: "10px" }}>
                ¿Viste a este perro?
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <button onClick={handleSOS} style={{
                  background: "#DD6600", color: "#fff", border: "none",
                  borderRadius: "12px", padding: "12px 8px", cursor: "pointer",
                  fontWeight: 900, fontSize: "13px", display: "flex",
                  flexDirection: "column", alignItems: "center", gap: "4px"
                }}>
                  <span style={{ fontSize: "20px" }}>📍</span>
                  Enviar ubicación ya
                  <span style={{ fontSize: "10px", fontWeight: 400, opacity: 0.85 }}>Solo GPS, sin fotos</span>
                </button>
                <button onClick={() => setModo("completo")} style={{
                  background: "#007A7B", color: "#fff", border: "none",
                  borderRadius: "12px", padding: "12px 8px", cursor: "pointer",
                  fontWeight: 900, fontSize: "13px", display: "flex",
                  flexDirection: "column", alignItems: "center", gap: "4px"
                }}>
                  <span style={{ fontSize: "20px" }}>📷</span>
                  Tengo más info
                  <span style={{ fontSize: "10px", fontWeight: 400, opacity: 0.85 }}>Fotos + detalles</span>
                </button>
              </div>
            </>
          )}

          {modo === "sos" && !enviado && (
            <div style={{ textAlign: "center", padding: "8px 0" }}>
              <div style={{ fontSize: "32px", marginBottom: "8px" }}>📡</div>
              <p style={{ fontSize: "14px", fontWeight: 700, color: "#DD6600" }}>Enviando tu ubicación...</p>
            </div>
          )}

          {modo === "completo" && !enviado && (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <p style={{ fontSize: "11px", fontWeight: 800, color: "#007A7B", textTransform: "uppercase", margin: 0 }}>
                Cuéntanos más
              </p>
              <label style={{
                border: "2px dashed #e8dfc8", borderRadius: "12px",
                padding: "12px", textAlign: "center", cursor: "pointer",
                background: "#f8f4ec", fontSize: "13px", color: "#888"
              }}>
                📷 Agregar fotos
                <input type="file" accept="image/*" multiple style={{ display: "none" }}
                  onChange={e => setFoto(e.target.files[0]?.name || null)} />
                {foto && <div style={{ fontSize: "11px", color: "#1a7a60", marginTop: "4px" }}>✓ {foto}</div>}
              </label>
              <textarea value={nota} onChange={e => setNota(e.target.value)}
                placeholder="¿Hacia dónde iba? ¿Cómo estaba? ¿Estaba solo?"
                style={{
                  border: "1.5px solid #e8dfc8", borderRadius: "12px",
                  padding: "10px", fontSize: "13px", resize: "none",
                  height: "80px", fontFamily: "inherit", background: "#f8f4ec"
                }} />
              <button onClick={handleEnviar} style={{
                background: "#007A7B", color: "#fff", border: "none",
                borderRadius: "12px", padding: "12px", cursor: "pointer",
                fontWeight: 900, fontSize: "14px"
              }}>
                Enviar reporte completo
              </button>
            </div>
          )}

          {enviado && (
            <div style={{ textAlign: "center", padding: "12px 0" }}>
              <div style={{ fontSize: "40px", marginBottom: "8px" }}>✅</div>
              <p style={{ fontSize: "15px", fontWeight: 900, color: "#1a7a60", margin: "0 0 4px" }}>¡Reporte enviado!</p>
              <p style={{ fontSize: "13px", color: "#888", margin: 0 }}>
                Le notificaremos al dueño de {reporte.nombre}.
              </p>
              {reporte.contacto && (
                <p style={{ fontSize: "13px", color: "#007A7B", marginTop: "8px", fontWeight: 700 }}>
                  También puedes llamar: {reporte.contacto}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Mapa() {
  const [filtro, setFiltro] = useState("Todos")
  const [zona, setZona] = useState("")
  const [raza, setRaza] = useState("")
  const [fecha, setFecha] = useState("")
  const [seleccionado, setSeleccionado] = useState(null)

  const reportesFiltrados = reportes.filter(r => {
    if (filtro === "Perdidos" && r.tipo !== "perdido") return false
    if (filtro === "Encontrados" && r.tipo !== "encontrado") return false
    if (filtro === "Posiblemente perdido" && r.tipo !== "posiblementePerdido") return false
    if (zona && r.zona !== zona) return false
    if (raza && !r.raza.toLowerCase().includes(raza.toLowerCase())) return false
    if (fecha && r.fecha !== fecha) return false
    return true
  })

  const coloresFiltro = {
    "Todos": { active: { background: "#007A7B", color: "#f0c040" }, inactive: { background: "#e8f5e9", color: "#007A7B" } },
    "Perdidos": { active: { background: "#DD6600", color: "#fff" }, inactive: { background: "#fff0f0", color: "#DD6600" } },
    "Encontrados": { active: { background: "#1a7a60", color: "#fff" }, inactive: { background: "#e8f5e9", color: "#1a7a60" } },
    "Posiblemente perdido": { active: { background: "#FFB300", color: "#fff" }, inactive: { background: "#fff8e1", color: "#FFB300" } },
  }

  return (
    <div
      className="min-h-screen p-5"
      style={{
        backgroundImage: "url('/fondos/fondo.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed"
      }}
    >
      {seleccionado && (
        <ModalAvistamiento reporte={seleccionado} onClose={() => setSeleccionado(null)} />
      )}

      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "280px 1fr", gap: "14px" }}>

        {/* SIDEBAR */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "16px", border: "1.5px solid #e8dfc8", alignSelf: "start" }}>
          <p style={{ fontWeight: 900, fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.08em", color: "#007A7B", marginBottom: "14px" }}>
            Filtros
          </p>

          <label style={{ fontSize: "11px", fontWeight: 800, color: "#007A7B", display: "block", marginBottom: "4px" }}>Zona</label>
          <select value={zona} onChange={e => setZona(e.target.value)}
            style={{ width: "100%", fontSize: "12px", fontWeight: 700, borderRadius: "10px", padding: "8px", marginBottom: "12px", border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#007A7B", fontFamily: "inherit" }}>
            <option value="">Todas las zonas</option>
            {["Centro", "Bellavista", "Salcedo", "Laykakota", "Alto Puno", "Huajsapata", "Barrio Porteño", "Chejoña", "Uros Chulluni", "Yanamayo"].map(z => (
              <option key={z}>{z}</option>
            ))}
          </select>

          <label style={{ fontSize: "11px", fontWeight: 800, color: "#007A7B", display: "block", marginBottom: "4px" }}>Raza</label>
          <input type="text" list="razas" value={raza} onChange={e => setRaza(e.target.value)}
            placeholder="Escribe una raza"
            style={{ width: "100%", fontSize: "12px", fontWeight: 700, borderRadius: "10px", padding: "8px", marginBottom: "12px", border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#007A7B", fontFamily: "inherit", boxSizing: "border-box" }} />
          <datalist id="razas">
            {["Mestizo / Criollo", "Labrador Retriever", "Golden Retriever", "Pastor Alemán", "Schnauzer", "Jack Russell Terrier", "Pug", "Shih Tzu", "Chihuahua", "Yorkshire Terrier", "Rottweiler", "Husky Siberiano", "Border Collie", "Caniche / Poodle", "Beagle", "Pitbull", "Bulldog Francés", "Boxer", "Maltés", "Pomerania", "Gran Danés"].map(r => (
              <option key={r} value={r} />
            ))}
          </datalist>

          <label style={{ fontSize: "11px", fontWeight: 800, color: "#007A7B", display: "block", marginBottom: "4px" }}>Fecha</label>
          <input type="date" value={fecha} onChange={e => setFecha(e.target.value)}
            style={{ width: "100%", fontSize: "12px", fontWeight: 700, borderRadius: "10px", padding: "8px", marginBottom: "16px", border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#007A7B", fontFamily: "inherit", boxSizing: "border-box" }} />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <p style={{ fontSize: "11px", fontWeight: 900, textTransform: "uppercase", color: "#007A7B", margin: 0 }}>
              Resultados
            </p>
            <span style={{ fontSize: "11px", fontWeight: 700, background: "#007A7B", color: "#f0c040", borderRadius: "20px", padding: "2px 8px" }}>
              {reportesFiltrados.length}
            </span>
          </div>

          <div style={{ maxHeight: "320px", overflowY: "auto", paddingRight: "2px" }}>
            {reportesFiltrados.length === 0 && (
              <p style={{ fontSize: "12px", color: "#aaa", textAlign: "center", padding: "20px 0" }}>
                Sin resultados para estos filtros
              </p>
            )}
            {reportesFiltrados.map(r => {
              const tipoKey = r.tipo === "posiblementePerdido" ? "posiblementePerdido" : r.tipo
              const cfg = TIPO_CONFIG[tipoKey]
              return (
                <div key={r.id} onClick={() => setSeleccionado(r)}
                  style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 0", borderBottom: "1px solid #f0ebe0", cursor: "pointer" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "12px", overflow: "hidden", flexShrink: 0, border: `2px solid ${cfg.color}` }}>
                    <img src={r.foto} alt={r.nombre} style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={e => e.target.src = "https://placedog.net/44/44"} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 900, fontSize: "13px", color: "#007A7B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {r.nombre}
                    </div>
                    <div style={{ fontSize: "11px", color: "#888" }}>{r.raza} • {r.zona}</div>
                  </div>
                  <span style={{ fontSize: "10px", fontWeight: 800, padding: "3px 7px", borderRadius: "8px", background: cfg.bg, color: cfg.color, whiteSpace: "nowrap", flexShrink: 0 }}>
                    {cfg.label}
                  </span>
                </div>
              )
            })}
          </div>

          <button onClick={() => setSeleccionado({ tipo: "posiblementePerdido", nombre: "Nuevo avistamiento", descripcion: "", foto: "", zona: "", raza: "", tamaño: "", color: "", contacto: null })}
            style={{ width: "100%", marginTop: "12px", padding: "10px", borderRadius: "12px", background: "#1d9e75", color: "#fff", border: "none", fontWeight: 900, fontSize: "13px", cursor: "pointer" }}>
            + Registrar avistamiento
          </button>
        </div>

        {/* MAPA */}
        <div style={{ background: "#fff", borderRadius: "20px", padding: "16px", border: "1.5px solid #e8dfc8" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
            <h2 style={{ fontWeight: 900, fontSize: "20px", color: "#007A7B", margin: 0 }}>
              Mapa interactivo de reportes
            </h2>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {TIPOS.map(f => {
                const isActive = filtro === f
                const styles = coloresFiltro[f]
                return (
                  <button key={f} onClick={() => setFiltro(f)}
                    style={{ ...(isActive ? styles.active : styles.inactive), fontSize: "12px", fontWeight: 800, padding: "5px 12px", borderRadius: "20px", border: "none", cursor: "pointer", transition: "all 0.15s" }}>
                    {f}
                  </button>
                )
              })}
            </div>
          </div>

          <MapContainer center={[-15.8402, -70.0219]} zoom={13}
            style={{ height: "350px", width: "100%", borderRadius: "16px", marginBottom: "14px" }}>
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {reportesFiltrados.map(r => {
              const tipoKey = r.tipo === "posiblementePerdido" ? "posiblementePerdido" : r.tipo
              const cfg = TIPO_CONFIG[tipoKey]
              return (
                <Marker key={r.id} position={[r.lat, r.lng]} icon={createFotoIcon(r.foto, r.tipo)}
                  eventHandlers={{ click: () => setSeleccionado(r) }}>
                  <Popup>
                    <div style={{ fontFamily: "sans-serif", minWidth: "180px" }}>
                      <img src={r.foto} alt={r.nombre}
                        style={{ width: "100%", height: "100px", objectFit: "cover", borderRadius: "8px", marginBottom: "8px" }}
                        onError={e => e.target.src = "https://placedog.net/180/100"} />
                      <div style={{ fontWeight: 900, fontSize: "14px", color: "#007A7B" }}>{r.nombre}</div>
                      <div style={{ fontSize: "12px", color: "#888", marginBottom: "6px" }}>{r.raza} • {r.zona}</div>
                      <span style={{ background: cfg.bg, color: cfg.color, fontSize: "10px", fontWeight: 800, padding: "3px 8px", borderRadius: "8px" }}>
                        {cfg.label}
                      </span>
                      <button onClick={() => setSeleccionado(r)}
                        style={{ display: "block", width: "100%", marginTop: "10px", padding: "8px", background: "#DD6600", color: "#fff", border: "none", borderRadius: "8px", fontWeight: 800, fontSize: "12px", cursor: "pointer" }}>
                        Ver detalle y reportar
                      </button>
                    </div>
                  </Popup>
                </Marker>
              )
            })}
          </MapContainer>

          {/* TARJETAS ABAJO */}
          <p style={{ fontSize: "11px", fontWeight: 900, textTransform: "uppercase", color: "#007A7B", marginBottom: "10px" }}>
            {filtro === "Todos" ? "Todos los reportes" : filtro} ({reportesFiltrados.length})
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "10px" }}>
            {reportesFiltrados.map(r => {
              const tipoKey = r.tipo === "posiblementePerdido" ? "posiblementePerdido" : r.tipo
              const cfg = TIPO_CONFIG[tipoKey]
              return (
                <div key={r.id} onClick={() => setSeleccionado(r)}
                  style={{ borderRadius: "14px", overflow: "hidden", border: `1.5px solid ${cfg.border}`, background: "#fff", cursor: "pointer", transition: "transform 0.15s, box-shadow 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.1)" }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "" }}>
                  <div style={{ height: "100px", overflow: "hidden" }}>
                    <img src={r.foto} alt={r.nombre}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={e => e.target.src = "https://placedog.net/200/100"} />
                  </div>
                  <div style={{ padding: "10px 12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                      <span style={{ fontWeight: 900, fontSize: "13px", color: "#007A7B" }}>{r.nombre}</span>
                      <span style={{ background: cfg.bg, color: cfg.color, fontSize: "9px", fontWeight: 800, padding: "2px 6px", borderRadius: "6px" }}>
                        {cfg.label}
                      </span>
                    </div>
                    <div style={{ fontSize: "11px", color: "#888", marginBottom: "8px" }}>
                      {r.raza} • {r.zona}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                      <button onClick={e => { e.stopPropagation(); setSeleccionado(r) }}
                        style={{ padding: "6px 4px", background: "#DD6600", color: "#fff", border: "none", borderRadius: "8px", fontSize: "10px", fontWeight: 800, cursor: "pointer" }}>
                        SOS
                      </button>
                      <button onClick={e => { e.stopPropagation(); setSeleccionado(r) }}
                        style={{ padding: "6px 4px", background: "#007A7B", color: "#fff", border: "none", borderRadius: "8px", fontSize: "10px", fontWeight: 800, cursor: "pointer" }}>
                        Info
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
            {reportesFiltrados.length === 0 && (
              <div style={{ gridColumn: "1/-1", textAlign: "center", padding: "30px", color: "#aaa", fontSize: "13px" }}>
                No hay reportes que coincidan con los filtros seleccionados.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}