import { useState } from "react"

export default function Mascota() {
    const [estado, setEstado] = useState("Perdido")

    const avistamientos = [
        { id: "#456", lugar: "Zona Norte", fecha: "25 ene 2024", pct: "88%", estado: "Verificado", bg: "#e8f5e9", color: "#1a7a60" },
        { id: "#312", lugar: "Av. Principal", fecha: "20 ene 2024", pct: "65%", estado: "Revisar", bg: "#fff3e0", color: "#e65100" },
        { id: "#201", lugar: "Zona Sur", fecha: "15 ene 2024", pct: "40%", estado: "Falso", bg: "#ffebee", color: "#c62828" },
    ]

    return (
        <div className="min-h-screen p-5" style={{ background: "#f5f0e8" }}>
            <div className="max-w-5xl mx-auto" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: "14px" }}>

                {/* PERFIL */}
                <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                    <h2 className="font-black text-sm mb-3" style={{ color: "#0a4a3b", fontFamily: "'Fredoka One',cursive" }}>
                        🐕 Perfil de mascota
                    </h2>

                    <div className="text-center mb-4">
                        <div className="w-20 h-20 rounded-full flex items-center justify-center text-5xl mx-auto mb-2"
                            style={{ background: "#e8f5e9" }}>🐕</div>
                        <div className="font-black text-lg" style={{ fontFamily: "'Fredoka One',cursive", color: "#0a4a3b" }}>Max</div>
                        <span className="text-xs font-black px-3 py-1 rounded-full"
                            style={{ background: estado === "Perdido" ? "#fff3e0" : "#e8f5e9", color: estado === "Perdido" ? "#e65100" : "#1a7a60" }}>
                            {estado.toUpperCase()}
                        </span>
                    </div>

                    {[["Nombre", "Max"], ["Raza", "Golden Retriever"], ["Color", "Dorado"]].map(([label, val]) => (
                        <div key={label}>
                            <label className="text-xs font-black block mb-1" style={{ color: "#0a4a3b" }}>{label}</label>
                            <input defaultValue={val} className="w-full text-xs font-bold rounded-lg p-2 mb-2"
                                style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#1a1a1a", fontFamily: "inherit" }} />
                        </div>
                    ))}

                    <label className="text-xs font-black block mb-1" style={{ color: "#0a4a3b" }}>Tamaño</label>
                    <select className="w-full text-xs font-bold rounded-lg p-2 mb-2"
                        style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#0a4a3b", fontFamily: "inherit" }}>
                        <option>Grande</option><option>Mediano</option><option>Pequeño</option>
                    </select>

                    <label className="text-xs font-black block mb-1" style={{ color: "#0a4a3b" }}>Estado</label>
                    <select className="w-full text-xs font-bold rounded-lg p-2 mb-3"
                        style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#0a4a3b", fontFamily: "inherit" }}
                        value={estado} onChange={e => setEstado(e.target.value)}>
                        <option>Perdido</option><option>Avistado</option><option>Encontrado</option>
                    </select>

                    <button className="w-full py-2 rounded-xl text-xs font-black text-white"
                        style={{ background: "#1d9e75" }}>Guardar cambios</button>
                </div>

                {/* DETALLES */}
                <div className="flex flex-col gap-3">

                    {/* Fotos */}
                    <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                        <h2 className="font-black text-sm mb-3" style={{ color: "#0a4a3b", fontFamily: "'Fredoka One',cursive" }}>
                            📸 Fotos de Max
                        </h2>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "8px" }}>
                            <div className="rounded-xl flex items-center justify-center text-4xl"
                                style={{ height: 70, background: "#e8f5e9", border: "2.5px solid #1d9e75" }}>🐕</div>
                            <div className="rounded-xl flex items-center justify-center text-4xl"
                                style={{ height: 70, background: "#f8f4ec", border: "1.5px dashed #e8dfc8" }}>🐕</div>
                            <div className="rounded-xl flex items-center justify-center text-4xl"
                                style={{ height: 70, background: "#f8f4ec", border: "1.5px dashed #e8dfc8" }}>🐕</div>
                            <div className="rounded-xl flex items-center justify-center text-2xl cursor-pointer"
                                style={{ height: 70, background: "#f8f4ec", border: "1.5px dashed #e8dfc8", color: "#ccc" }}>+</div>
                        </div>
                        <p className="text-xs mt-2 font-bold" style={{ color: "#888" }}>Foto principal marcada en verde</p>
                    </div>

                    {/* Avistamientos */}
                    <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                        <h2 className="font-black text-sm mb-3" style={{ color: "#0a4a3b", fontFamily: "'Fredoka One',cursive" }}>
                            📍 Historial de avistamientos
                        </h2>
                        {avistamientos.map(a => (
                            <div key={a.id} className="flex items-center gap-3 py-2 border-b last:border-0"
                                style={{ borderColor: "#f0ebe0" }}>
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                                    style={{ background: a.bg }}>📍</div>
                                <div className="flex-1">
                                    <div className="font-black text-xs">Avistamiento {a.id}</div>
                                    <div className="text-xs" style={{ color: "#888" }}>{a.lugar} • {a.fecha} • Matching {a.pct}</div>
                                </div>
                                <span className="text-xs font-black px-2 py-1 rounded-lg"
                                    style={{ background: a.bg, color: a.color }}>{a.estado}</span>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    )
}