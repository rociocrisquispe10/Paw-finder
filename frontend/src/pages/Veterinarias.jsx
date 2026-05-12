import { useState } from "react"

const lugares = [
    {
        tipo: "veterinaria",
        emoji: "🏥",
        nombre: "Vet. Amigos Fieles",
        direccion: "Av. Gonda Amigos, 33",
        distancia: "0.8km",
        rating: 5,
        horario: "Abierto • hasta 8pm",
        abierto: true,
        telefono: "+51 922 546 880",
        tags: [
            { texto: "Emergencias", bg: "#e8f5e9", color: "#1a7a60" },
            { texto: "24h", bg: "#e8eaf6", color: "#3949ab" },
        ],
    },
    {
        tipo: "refugio",
        emoji: "🏠",
        nombre: "Refugio La Huella",
        direccion: "Calle Morada, 33",
        distancia: "1.2km",
        rating: 4,
        horario: "Abierto • hasta 8pm",
        abierto: true,
        telefono: "+51 952 156 000",
        tags: [
            { texto: "Adopciones", bg: "#fff3e0", color: "#e65100" },
            { texto: "Rescate", bg: "#e8f5e9", color: "#1a7a60" },
        ],
    },
    {
        tipo: "veterinaria",
        emoji: "🏥",
        nombre: "Clínica PetCare",
        direccion: "Jr. Las Flores, 120",
        distancia: "2.1km",
        rating: 4,
        horario: "Cierra a las 6pm",
        abierto: true,
        telefono: "+51 952 346 700",
        tags: [
            { texto: "Cirugías", bg: "#e8eaf6", color: "#3949ab" },
        ],
    },
    {
        tipo: "refugio",
        emoji: "🏠",
        nombre: "Refugio San Isidro",
        direccion: "Calle Norte, 45",
        distancia: "3.5km",
        rating: 5,
        horario: "Cerrado hoy",
        abierto: false,
        telefono: "+51 952 346 800",
        tags: [
            { texto: "Adopciones", bg: "#fff3e0", color: "#e65100" },
        ],
    },
]

export default function Veterinarias() {
    const [filtro, setFiltro] = useState("todos")
    const [radio, setRadio] = useState("5km")
    const [busqueda, setBusqueda] = useState("")

    const filtrados = lugares.filter(l => {
        const coincideTipo = filtro === "todos" || l.tipo === filtro
        const coincideBusqueda = l.nombre.toLowerCase().includes(busqueda.toLowerCase())
        return coincideTipo && coincideBusqueda
    })

    return (
        <div className="min-h-screen p-5" style={{ background: "#f5f0e8" }}>
            <div className="max-w-5xl mx-auto" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>

                {/* COLUMNA IZQUIERDA — Mapa + filtros */}
                <div>
                    <div className="bg-white rounded-2xl p-4 mb-3" style={{ border: "1.5px solid #e8dfc8" }}>
                        <h2 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 15, color: "#0a4a3b", marginBottom: 12 }}>
                            📍 Buscar cerca de mí
                        </h2>

                        {/* Filtro radio */}
                        <p style={{ fontSize: 10, fontWeight: 800, color: "#0a4a3b", textTransform: "uppercase", marginBottom: 6 }}>
                            Radio de búsqueda
                        </p>
                        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                            {["5km", "10km", "20km"].map(r => (
                                <span key={r} onClick={() => setRadio(r)}
                                    style={{
                                        fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 20, cursor: "pointer",
                                        background: radio === r ? "#0a4a3b" : "#e8f5e9",
                                        color: radio === r ? "#f0c040" : "#0a4a3b",
                                    }}>
                                    {r}
                                </span>
                            ))}
                        </div>

                        {/* Filtro tipo */}
                        <p style={{ fontSize: 10, fontWeight: 800, color: "#0a4a3b", textTransform: "uppercase", marginBottom: 6 }}>
                            Tipo de lugar
                        </p>
                        <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
                            {[["todos", "Todos"], ["veterinaria", "🏥 Veterinarias"], ["refugio", "🏠 Refugios"]].map(([val, label]) => (
                                <span key={val} onClick={() => setFiltro(val)}
                                    style={{
                                        fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 20, cursor: "pointer",
                                        background: filtro === val ? "#0a4a3b" : "#e8f5e9",
                                        color: filtro === val ? "#f0c040" : "#0a4a3b",
                                    }}>
                                    {label}
                                </span>
                            ))}
                        </div>

                        {/* Mapa placeholder — reemplaza con Leaflet/Google Maps */}
                        <div style={{
                            height: 200, borderRadius: 12, marginBottom: 12, position: "relative", overflow: "hidden",
                            background: "linear-gradient(135deg, #c8e6c9, #a5d6a7)"
                        }}>
                            <div style={{
                                position: "absolute", inset: 0, opacity: 0.2,
                                backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
                                backgroundSize: "18px 18px"
                            }} />
                            {[
                                { top: "20%", left: "30%", icon: "🏥" },
                                { top: "50%", left: "55%", icon: "🏠" },
                                { top: "30%", left: "72%", icon: "🏥" },
                                { top: "65%", left: "40%", icon: "🏠" },
                            ].map((p, i) => (
                                <span key={i} className="animate-bounce" style={{
                                    position: "absolute", fontSize: 20, top: p.top, left: p.left,
                                    animationDelay: `${i * 0.3}s`
                                }}>{p.icon}</span>
                            ))}
                            {/* Tu ubicación */}
                            <div style={{
                                position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
                                background: "rgba(10,74,59,.85)", color: "#f0c040", borderRadius: "50%",
                                width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14
                            }}>📌</div>
                        </div>

                        {/* Buscador */}
                        <input
                            placeholder="🔍 Buscar por nombre o dirección..."
                            value={busqueda}
                            onChange={e => setBusqueda(e.target.value)}
                            style={{
                                width: "100%", padding: "8px 12px", borderRadius: 10,
                                border: "1.5px solid #e8dfc8", background: "#f8f4ec",
                                fontFamily: "inherit", fontSize: 12, fontWeight: 700, color: "#1a1a1a"
                            }}
                        />
                    </div>
                </div>

                {/* COLUMNA DERECHA — Lista */}
                <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                        <h2 style={{ fontFamily: "'Fredoka One',cursive", fontSize: 15, color: "#0a4a3b" }}>
                            🏥 Resultados cercanos
                        </h2>
                        <span style={{
                            fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 20,
                            background: "#0a4a3b", color: "#f0c040"
                        }}>
                            {filtrados.length} encontrados
                        </span>
                    </div>

                    {filtrados.map(v => (
                        <div key={v.nombre} style={{
                            display: "flex", alignItems: "flex-start", gap: 10,
                            padding: "10px 0", borderBottom: "1px solid #f0ebe0"
                        }}>
                            <div style={{
                                width: 42, height: 42, borderRadius: 12, flexShrink: 0,
                                background: v.abierto ? "#e8f5e9" : "#fce4ec",
                                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20
                            }}>
                                {v.emoji}
                            </div>

                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 800, fontSize: 13, color: "#1a1a1a" }}>{v.nombre}</div>
                                <div style={{ color: "#f0c040", fontSize: 11 }}>{"★".repeat(v.rating)}{"☆".repeat(5 - v.rating)}</div>
                                <div style={{ fontSize: 11, color: "#888" }}>{v.direccion} • {v.distancia}</div>
                                <div style={{
                                    fontSize: 11, fontWeight: 800,
                                    color: v.abierto ? "#1a7a60" : "#c62828"
                                }}>{v.horario}</div>
                                <div style={{ display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" }}>
                                    {v.tags.map(tag => (
                                        <span key={tag.texto} style={{
                                            fontSize: 9, fontWeight: 800, padding: "2px 8px", borderRadius: 10,
                                            background: tag.bg, color: tag.color
                                        }}>{tag.texto}</span>
                                    ))}
                                </div>
                            </div>

                            <div style={{ display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
                                <button style={{
                                    background: "#1d9e75", color: "#fff", border: "none", borderRadius: 8,
                                    padding: "5px 10px", fontFamily: "inherit", fontWeight: 800, fontSize: 10, cursor: "pointer"
                                }}>📍 Ruta</button>
                                <button style={{
                                    background: v.abierto ? "#f0c040" : "#e8e0d0",
                                    color: v.abierto ? "#0a3d2d" : "#888",
                                    border: "none", borderRadius: 8,
                                    padding: "5px 10px", fontFamily: "inherit", fontWeight: 800, fontSize: 10,
                                    cursor: v.abierto ? "pointer" : "default"
                                }}>
                                    {v.abierto ? "📞 Llamar" : "Cerrado"}
                                </button>
                            </div>
                        </div>
                    ))}

                    {filtrados.length === 0 && (
                        <div style={{ textAlign: "center", padding: "30px 0", color: "#888" }}>
                            <div style={{ fontSize: 36, marginBottom: 8 }}>🔍</div>
                            <p style={{ fontWeight: 800, fontSize: 13 }}>No se encontraron resultados</p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}