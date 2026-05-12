import { useState } from "react"

export default function Mapa() {
    const [radio, setRadio] = useState(5)

    const reportes = [
        { emoji: "🐕", nombre: "Max", detalle: "Golden • 2.5km", pct: "85%", high: true },
        { emoji: "🐶", nombre: "Buddy", detalle: "Jack Russell • 1.2km", pct: "72%", high: false },
        { emoji: "🐩", nombre: "Luna", detalle: "Poodle • 4km", pct: "61%", high: false },
    ]

    return (
        <div className="min-h-screen p-5" style={{ background: "#f5f0e8" }}>
            <div className="max-w-5xl mx-auto" style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "14px" }}>

                {/* SIDEBAR FILTROS */}
                <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                    <p className="font-black text-xs uppercase tracking-widest mb-3" style={{ color: "#0a4a3b" }}>Filtros</p>

                    <label className="text-xs font-black block mb-1" style={{ color: "#0a4a3b" }}>Zona</label>
                    <select className="w-full text-xs font-bold rounded-lg p-2 mb-3"
                        style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#0a4a3b", fontFamily: "inherit" }}>
                        <option>Todas las zonas</option>
                        <option>San Isidro</option>
                        <option>Miraflores</option>
                    </select>

                    <label className="text-xs font-black block mb-1" style={{ color: "#0a4a3b" }}>Radio: {radio}km</label>
                    <input type="range" min="1" max="20" value={radio}
                        onChange={e => setRadio(e.target.value)}
                        className="w-full mb-3" style={{ accentColor: "#0a4a3b" }} />

                    <label className="text-xs font-black block mb-1" style={{ color: "#0a4a3b" }}>Raza</label>
                    <select className="w-full text-xs font-bold rounded-lg p-2 mb-3"
                        style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#0a4a3b", fontFamily: "inherit" }}>
                        <option>Todas las razas</option>
                        <option>Golden</option>
                        <option>Jack Russell</option>
                    </select>

                    <label className="text-xs font-black block mb-1" style={{ color: "#0a4a3b" }}>Fecha</label>
                    <input type="date" className="w-full text-xs font-bold rounded-lg p-2 mb-4"
                        style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#0a4a3b", fontFamily: "inherit" }} />

                    <p className="text-xs font-black uppercase mb-2" style={{ color: "#0a4a3b" }}>Resultados</p>
                    {reportes.map(r => (
                        <div key={r.nombre} className="flex items-center gap-2 py-2 border-b last:border-0"
                            style={{ borderColor: "#f0ebe0" }}>
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                                style={{ background: "#e8f5e9" }}>{r.emoji}</div>
                            <div className="flex-1">
                                <div className="font-black text-xs">{r.nombre}</div>
                                <div className="text-xs" style={{ color: "#888" }}>{r.detalle}</div>
                            </div>
                            <span className="text-xs font-black px-2 py-1 rounded-lg"
                                style={{ background: r.high ? "#fff3e0" : "#e8f5e9", color: r.high ? "#e65100" : "#1a7a60" }}>
                                {r.pct}
                            </span>
                        </div>
                    ))}
                    <button className="w-full mt-3 py-2 rounded-xl text-xs font-black text-white"
                        style={{ background: "#1d9e75" }}>+ Registrar avistamiento</button>
                </div>

                {/* MAPA PRINCIPAL */}
                <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-black text-sm" style={{ color: "#0a4a3b" }}>🗺️ Mapa interactivo de reportes</h2>
                        <div className="flex gap-1">
                            {["Todos", "Perdidos", "Avistados"].map((f, i) => (
                                <span key={f} className="text-xs font-black px-3 py-1 rounded-full cursor-pointer"
                                    style={{ background: i === 0 ? "#0a4a3b" : "#e8f5e9", color: i === 0 ? "#f0c040" : "#0a4a3b" }}>
                                    {f}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* 
            AQUÍ VA TU MAPA REAL — instala leaflet:
            npm install react-leaflet leaflet
            
            import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
            import 'leaflet/dist/leaflet.css'

            <MapContainer center={[-12.0464, -77.0428]} zoom={13} style={{ height:'300px', borderRadius:'12px' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <Marker position={[-12.0464, -77.0428]}>
                <Popup>Max — Golden Retriever</Popup>
              </Marker>
            </MapContainer>
          */}

                    {/* PLACEHOLDER hasta tener leaflet */}
                    <div className="rounded-xl flex items-center justify-center relative overflow-hidden mb-3"
                        style={{ height: "260px", background: "linear-gradient(135deg,#c8e6c9,#a5d6a7)" }}>
                        <div className="absolute inset-0 opacity-25"
                            style={{ backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "20px 20px" }} />
                        {[{ top: "18%", left: "28%" }, { top: "45%", left: "55%" }, { top: "28%", left: "72%" }, { top: "60%", left: "40%" }].map((p, i) => (
                            <span key={i} className="absolute text-2xl animate-bounce"
                                style={{ ...p, animationDelay: `${i * 0.3}s` }}>{i % 2 === 0 ? "📍" : "🐾"}</span>
                        ))}
                        <div className="text-center" style={{ color: "#0a4a3b", fontWeight: 800, fontSize: 13 }}>
                            Integra Google Maps o Leaflet aquí
                        </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                        {[
                            { nombre: "Max", detalle: "Raza: Golden • Grande • Dorado", pct: "85%" },
                            { nombre: "Buddy", detalle: "Raza: Jack Russell • Mediano", pct: "72%" },
                        ].map(r => (
                            <div key={r.nombre} className="rounded-xl p-3" style={{ background: "#f8f4ec", border: "1px solid #e8dfc8" }}>
                                <div className="text-xs font-black mb-1" style={{ color: "#0a4a3b" }}>{r.nombre} • Matching {r.pct}</div>
                                <div className="text-xs" style={{ color: "#888" }}>{r.detalle}</div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}