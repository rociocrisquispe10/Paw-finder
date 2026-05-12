import { useState, useRef } from "react"

const COLORES = ["#0a4a3b", "#1a237e", "#b71c1c", "#4a148c", "#1b5e20"]

export default function Cartel() {
    const [datos, setDatos] = useState({
        nombre: "Max",
        raza: "Golden Retriever",
        color: "Dorado, collar verde con placa",
        lugar: "Zona Norte, San Isidro",
        fecha: "2024-01-20",
        telefono: "+51 999 000 111",
        recompensa: "Sí, se recompensa",
    })
    const [colorFondo, setColorFondo] = useState("#0a4a3b")
    const [copiado, setCopiado] = useState(false)

    const set = (campo, valor) => setDatos(prev => ({ ...prev, [campo]: valor }))

    const copiarEnlace = () => {
        navigator.clipboard.writeText("https://pawfinder.app/reporte/max-123")
        setCopiado(true)
        setTimeout(() => setCopiado(false), 2000)
    }

    const inputStyle = {
        width: "100%", padding: "7px 10px", borderRadius: 9,
        border: "1.5px solid #e8dfc8", background: "#f8f4ec",
        fontFamily: "inherit", fontSize: 12, fontWeight: 700,
        color: "#1a1a1a", marginBottom: 8
    }
    const lblStyle = {
        fontSize: 10, fontWeight: 800, color: "#0a4a3b",
        textTransform: "uppercase", letterSpacing: "0.5px",
        display: "block", marginBottom: 3
    }
    const btnStyle = (bg, color) => ({
        width: "100%", padding: "9px", borderRadius: 10, border: "none",
        background: bg, color: color, fontFamily: "inherit",
        fontWeight: 800, fontSize: 12, cursor: "pointer", marginBottom: 6,
        display: "block"
    })

    return (
        <div className="min-h-screen p-5" style={{ background: "#f5f0e8" }}>
            <div className="max-w-5xl mx-auto" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>

                {/* FORMULARIO */}
                <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                    <h2 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 15, color: "#0a4a3b", marginBottom: 14 }}>
                        📋 Datos del cartel
                    </h2>

                    {[
                        ["nombre", "Nombre de la mascota", "text", "Max"],
                        ["raza", "Raza", "text", "Golden Retriever"],
                        ["color", "Color y señas", "text", "Dorado, collar verde con placa"],
                        ["lugar", "Último avistamiento", "text", "Zona Norte, San Isidro"],
                        ["fecha", "Fecha de pérdida", "date", ""],
                        ["telefono", "Teléfono de contacto", "tel", "+51 999 000 111"],
                    ].map(([campo, label, tipo]) => (
                        <div key={campo}>
                            <label style={lblStyle}>{label}</label>
                            <input type={tipo} value={datos[campo]}
                                onChange={e => set(campo, e.target.value)}
                                style={inputStyle} />
                        </div>
                    ))}

                    <label style={lblStyle}>¿Ofrece recompensa?</label>
                    <select value={datos.recompensa} onChange={e => set("recompensa", e.target.value)}
                        style={{ ...inputStyle, color: "#0a4a3b" }}>
                        <option>Sí, se recompensa</option>
                        <option>No</option>
                    </select>

                    <label style={lblStyle}>Color del cartel</label>
                    <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                        {COLORES.map(c => (
                            <div key={c} onClick={() => setColorFondo(c)} style={{
                                width: 26, height: 26, borderRadius: "50%", background: c, cursor: "pointer",
                                border: colorFondo === c ? "3px solid #f0c040" : "2px solid transparent",
                                transition: "border .2s"
                            }} />
                        ))}
                    </div>

                    {/* DIFUSIÓN */}
                    <h3 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 14, color: "#0a4a3b", marginBottom: 10 }}>
                        📣 Difusión manual
                    </h3>
                    {[
                        ["📱 Compartir en WhatsApp", "#25d366", "#fff"],
                        ["📘 Compartir en Facebook", "#3b5998", "#fff"],
                        ["✈️ Compartir en Telegram", "#0088cc", "#fff"],
                        ["📄 Descargar PDF", "#f0c040", "#0a3d2d"],
                    ].map(([txt, bg, color]) => (
                        <button key={txt} style={btnStyle(bg, color)}
                            onClick={() => alert(`Abriendo ${txt}...`)}>
                            {txt}
                        </button>
                    ))}
                    <button style={btnStyle(copiado ? "#e8f5e9" : "#e8e0d0", copiado ? "#1a7a60" : "#0a4a3b")}
                        onClick={copiarEnlace}>
                        {copiado ? "✓ ¡Enlace copiado!" : "📋 Copiar enlace"}
                    </button>
                </div>

                {/* PREVIEW + STATS */}
                <div>
                    <p style={{ fontFamily: "'Fredoka One',cursive", fontSize: 14, color: "#0a4a3b", marginBottom: 10 }}>
                        👁️ Vista previa en tiempo real
                    </p>

                    {/* CARTEL */}
                    <div style={{
                        background: colorFondo, borderRadius: 16, padding: 20,
                        textAlign: "center", marginBottom: 12,
                        transition: "background .3s"
                    }}>
                        <div style={{ fontFamily: "'Fredoka One',cursive", color: "#f0c040", fontSize: 18, marginBottom: 6 }}>
                            🐾 SE BUSCA 🐾
                        </div>
                        <div style={{ fontSize: 52, margin: "8px 0" }}>🐕</div>
                        <div style={{ fontFamily: "'Fredoka One',cursive", color: "#f0c040", fontSize: 24, marginBottom: 8 }}>
                            {datos.nombre.toUpperCase() || "MASCOTA"}
                        </div>
                        <div style={{ color: "#a8e6cf", fontSize: 12, lineHeight: 1.8 }}>
                            <span>Raza: {datos.raza}</span><br />
                            <span>Color: {datos.color}</span><br />
                            <span>Último avistamiento: {datos.lugar}</span><br />
                            {datos.fecha && <span>Fecha: {new Date(datos.fecha).toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric" })}</span>}
                        </div>
                        <div style={{
                            margin: "12px 0", padding: "8px 0",
                            borderTop: "1px solid rgba(255,255,255,.2)",
                            borderBottom: "1px solid rgba(255,255,255,.2)"
                        }}>
                            <div style={{ fontFamily: "'Fredoka One',cursive", color: "#f0c040", fontSize: 16 }}>
                                📞 {datos.telefono}
                            </div>
                        </div>
                        {/* QR simulado */}
                        <div style={{
                            width: 52, height: 52, background: "#fff", borderRadius: 10,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 26, margin: "0 auto 8px"
                        }}>📱</div>
                        <div style={{ color: "#a8e6cf", fontSize: 10 }}>
                            {datos.recompensa} • pawfinder.app
                        </div>
                    </div>

                    {/* ESTADÍSTICAS */}
                    <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                        <h3 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 13, color: "#0a4a3b", marginBottom: 10 }}>
                            📊 Estadísticas de difusión
                        </h3>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                            {[
                                ["247", "Personas alcanzadas", "#0a4a3b"],
                                ["38", "Compartidos", "#1d9e75"],
                                ["12", "Avistamientos recibidos", "#e65100"],
                                ["5", "Grupos de WhatsApp", "#3949ab"],
                            ].map(([num, label, color]) => (
                                <div key={label} style={{
                                    background: "#f8f4ec", borderRadius: 10, padding: 10, textAlign: "center",
                                    border: "1px solid #e8dfc8"
                                }}>
                                    <div style={{ fontFamily: "'Fredoka One',cursive", fontSize: 24, color }}>{num}</div>
                                    <div style={{ fontSize: 10, color: "#888", fontWeight: 700 }}>{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}