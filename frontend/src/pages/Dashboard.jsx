export default function Dashboard() {
    return (
        <div className="min-h-screen p-6" style={{ background: "#f5f0e8" }}>
            <div className="grid gap-4 max-w-5xl mx-auto" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>

                {/* MAPA — ocupa 2 columnas */}
                <div className="col-span-2 bg-white rounded-2xl p-4 border" style={{ borderColor: "#e8dfc8" }}>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-black text-base" style={{ color: "#0a4a3b" }}>🗺️ Mapa interactivo de reportes</h2>
                        <div className="flex gap-1">
                            {["Todos", "Perdidos", "Avistados"].map((f, i) => (
                                <span key={f} className="text-xs font-black px-3 py-1 rounded-full cursor-pointer"
                                    style={{ background: i === 0 ? "#0a4a3b" : "#e8f5e9", color: i === 0 ? "#f0c040" : "#0a4a3b" }}>{f}</span>
                            ))}
                        </div>
                    </div>
                    {/* Filtros */}
                    <div className="flex gap-2 mb-3 flex-wrap">
                        {["Zona", "Radio: 5km", "Raza"].map(f => (
                            <select key={f} className="text-xs font-bold px-3 py-1 rounded-lg"
                                style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", color: "#0a4a3b" }}>
                                <option>{f}</option>
                            </select>
                        ))}
                    </div>
                    {/* Mapa placeholder — aquí irá tu Google Maps / Leaflet */}
                    <div className="rounded-xl flex items-center justify-center relative overflow-hidden"
                        style={{ height: "160px", background: "linear-gradient(135deg, #c8e6c9, #a5d6a7)" }}>
                        <div className="absolute inset-0 opacity-30"
                            style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg,#fff 1px,transparent 1px)", backgroundSize: "20px 20px" }} />
                        {[{ top: "20%", left: "30%" }, { top: "50%", left: "60%" }, { top: "30%", left: "75%" }].map((pos, i) => (
                            <span key={i} className="absolute text-2xl animate-bounce" style={{ ...pos, animationDelay: `${i * 0.3}s` }}>📍</span>
                        ))}
                    </div>
                </div>

                {/* REPORTES ACTIVOS */}
                <div className="bg-white rounded-2xl p-4 border" style={{ borderColor: "#e8dfc8" }}>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-black text-sm" style={{ color: "#0a4a3b" }}>🐕 Reportes activos</h2>
                        <span className="text-xs font-black text-white px-2 py-1 rounded-full" style={{ background: "#0a4a3b" }}>12 hoy</span>
                    </div>
                    {[
                        { emoji: "🐕", name: "Max", detail: "Golden • Grande • Dorado", match: "85%", high: true },
                        { emoji: "🐶", name: "Buddy", detail: "Jack Russell • Mediano", match: "72%" },
                        { emoji: "🐩", name: "Luna", detail: "Poodle • Pequeño • Blanco", match: "61%" },
                    ].map(r => (
                        <div key={r.name} className="flex items-center gap-3 py-2 border-b last:border-0" style={{ borderColor: "#f0ebe0" }}>
                            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: "#e8f5e9" }}>{r.emoji}</div>
                            <div className="flex-1">
                                <div className="font-black text-sm">{r.name}</div>
                                <div className="text-xs" style={{ color: "#888" }}>{r.detail}</div>
                            </div>
                            <span className="text-xs font-black px-2 py-1 rounded-lg"
                                style={{ background: r.high ? "#fff3e0" : "#e8f5e9", color: r.high ? "#e65100" : "#1a7a60" }}>{r.match}</span>
                        </div>
                    ))}
                    <button className="mt-3 w-full py-2 rounded-xl text-xs font-black"
                        style={{ background: "#f0c040", color: "#0a3d2d" }}>+ Registrar avistamiento</button>
                </div>

                {/* MATCHING VISUAL */}
                <div className="col-span-2 bg-white rounded-2xl p-4 border" style={{ borderColor: "#e8dfc8" }}>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-black text-sm" style={{ color: "#0a4a3b" }}>🔍 Matching visual</h2>
                        <span className="text-xs font-black text-white px-2 py-1 rounded-full" style={{ background: "#0a4a3b" }}>Nuevo</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex-1 rounded-xl p-3" style={{ background: "#f8f4ec", border: "1.5px solid #e8dfc8" }}>
                            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: "#888" }}>Perro perdido</div>
                            <div className="text-4xl text-center my-2">🐕</div>
                            <div className="font-black text-sm">Max</div>
                            <div className="text-xs" style={{ color: "#888" }}>Golden retriever • Dorado • 2.5km</div>
                        </div>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-black text-sm"
                            style={{ background: "#0a4a3b", color: "#f0c040" }}>VS</div>
                        <div className="flex-1 rounded-xl p-3" style={{ background: "#f8f4ec", border: "1.5px solid #e8dfc8" }}>
                            <div className="text-xs font-black uppercase tracking-widest mb-1" style={{ color: "#888" }}>Avistamiento #456</div>
                            <div className="text-4xl text-center my-2">🐶</div>
                            <div className="font-black text-sm">Avistamiento</div>
                            <div className="text-xs" style={{ color: "#888" }}>25 ene 2024 • GPS zona norte</div>
                        </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between rounded-xl p-3" style={{ background: "#e8f5e9" }}>
                        <div>
                            <div className="text-xs font-bold" style={{ color: "#888" }}>Coincidencia detectada</div>
                            <div className="text-3xl font-black" style={{ fontFamily: "'Fredoka One',cursive", color: "#1a7a60" }}>88%</div>
                        </div>
                        <div className="text-xs font-bold" style={{ color: "#555" }}>Alta probabilidad<br />de ser la misma mascota</div>
                        <button className="text-white text-xs font-black px-4 py-2 rounded-full" style={{ background: "#1d9e75" }}>Matching Visual ✓</button>
                    </div>
                </div>

                {/* VETERINARIAS */}
                <div className="bg-white rounded-2xl p-4 border" style={{ borderColor: "#e8dfc8" }}>
                    <h2 className="font-black text-sm mb-3" style={{ color: "#0a4a3b" }}>🏥 Veterinarias y refugios</h2>
                    {[
                        { icon: "🏥", name: "Vet. Amigos Fieles", dir: "Av. Gonda Amigos, 33" },
                        { icon: "🏠", name: "Refugio La Huella", dir: "Calle Morada, 33" },
                        { icon: "🏠", name: "Refugio San Isidro", dir: "Calle Norte, 45" },
                    ].map(v => (
                        <div key={v.name} className="flex items-start gap-3 py-2 border-b last:border-0" style={{ borderColor: "#f0ebe0" }}>
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: "#e8f5e9" }}>{v.icon}</div>
                            <div className="flex-1">
                                <div className="font-black text-xs">{v.name}</div>
                                <div className="text-xs" style={{ color: "#888" }}>{v.dir}</div>
                                <div className="text-xs font-bold" style={{ color: "#1a7a60" }}>Abierto hasta 8pm</div>
                            </div>
                            <span className="text-xs font-black cursor-pointer underline self-center" style={{ color: "#0a4a3b" }}>Ruta →</span>
                        </div>
                    ))}
                </div>

                {/* DIFUSIÓN */}
                <div className="bg-white rounded-2xl p-4 border" style={{ borderColor: "#e8dfc8" }}>
                    <h2 className="font-black text-sm mb-3" style={{ color: "#0a4a3b" }}>📢 Generar cartel y difusión</h2>
                    <div className="text-center rounded-xl p-3 mb-3" style={{ background: "#f8f4ec", border: "2px dashed #e8dfc8" }}>
                        <div className="text-xs font-black mb-1" style={{ color: "#0a4a3b" }}>SE BUSCA 🐾</div>
                        <div className="text-xs" style={{ color: "#555" }}>Max • Golden Retriever<br />Último visto: zona norte<br />Tel: +51 999 000 111</div>
                    </div>
                    {[
                        ["📄 Descargar PDF", "#f0c040", "#0a3d2d"],
                        ["📱 Compartir WhatsApp", "#25d366", "white"],
                        ["Facebook", "#3b5998", "white"],
                    ].map(([txt, bg, color]) => (
                        <button key={txt} className="w-full py-2 rounded-xl text-xs font-black mb-2"
                            style={{ background: bg, color }}>{txt}</button>
                    ))}
                </div>

                {/* MODERACIÓN */}
                <div className="bg-white rounded-2xl p-4 border" style={{ borderColor: "#e8dfc8" }}>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-black text-sm" style={{ color: "#0a4a3b" }}>🛡️ Moderación automática</h2>
                        <span className="text-xs font-black text-white px-2 py-1 rounded-full" style={{ background: "#0a4a3b" }}>Auto</span>
                    </div>
                    {[
                        ["Avistamiento #123", "#e8f5e9", "#1a7a60", "Verificado"],
                        ["Avistamiento #124", "#fff3e0", "#e65100", "Revisar"],
                        ["Avistamiento #125", "#ffebee", "#c62828", "Falso/Spam"],
                    ].map(([nombre, bg, color, estado]) => (
                        <div key={nombre} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: "#f0ebe0" }}>
                            <span className="text-xs" style={{ color: "#555" }}>{nombre}</span>
                            <span className="text-xs font-black px-2 py-1 rounded-lg" style={{ background: bg, color }}>{estado}</span>
                        </div>
                    ))}
                    <button className="mt-3 w-full py-2 rounded-xl text-xs font-black text-white" style={{ background: "#e74c3c" }}>
                        Marcar como Falso/Spam
                    </button>
                </div>

            </div>
        </div>
    )
}