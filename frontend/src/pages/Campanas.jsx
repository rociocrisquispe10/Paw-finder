export default function Campanas() {
    const campanas = [
        { nombre: "Vacunación San Isidro", zona: "San Isidro", estado: "Activa", color: "#e8f5e9", textColor: "#1a7a60" },
        { nombre: "Vacunación Miraflores", zona: "Miraflores", estado: "Futuro", color: "#e8eaf6", textColor: "#3949ab" },
        { nombre: "Jack Russell — Paliso", zona: "San Isidro", estado: "Futuro", color: "#e8eaf6", textColor: "#3949ab" },
    ]

    const reportesMod = [
        { id: "#001", nombre: "Max Golden", estado: "Verificado", bg: "#e8f5e9", color: "#1a7a60" },
        { id: "#002", nombre: "Avistamiento", estado: "Verificado", bg: "#e8f5e9", color: "#1a7a60" },
        { id: "#003", nombre: "Sospechoso", estado: "Revisar", bg: "#fff3e0", color: "#e65100" },
        { id: "#004", nombre: "Duplicado", estado: "Falso/Spam", bg: "#ffebee", color: "#c62828" },
    ]

    return (
        <div className="min-h-screen p-5" style={{ background: "#f5f0e8" }}>
            <div className="max-w-5xl mx-auto" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>

                {/* CAMPAÑAS */}
                <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-black text-sm" style={{ color: "#0a4a3b", fontFamily: "'Fredoka One',cursive" }}>
                            📋 Campañas y eventos
                        </h2>
                        <span className="text-xs font-black text-white px-2 py-1 rounded-full" style={{ background: "#0a4a3b" }}>
                            {campanas.length} activas
                        </span>
                    </div>

                    {campanas.map(c => (
                        <div key={c.nombre} className="flex items-start gap-3 py-3 border-b last:border-0"
                            style={{ borderColor: "#f0ebe0" }}>
                            <div className="flex-1">
                                <div className="font-black text-xs mb-1">{c.nombre}</div>
                                <div className="text-xs mb-2" style={{ color: "#888" }}>{c.zona} • Geo-referenciada</div>
                                <div className="rounded-lg flex items-center justify-center"
                                    style={{ height: "36px", background: "linear-gradient(135deg,#dcedc8,#c5e1a5)", position: "relative" }}>
                                    <span style={{ fontSize: 14 }}>📍</span>
                                </div>
                            </div>
                            <span className="text-xs font-black px-2 py-1 rounded-lg flex-shrink-0"
                                style={{ background: c.color, color: c.textColor }}>{c.estado}</span>
                        </div>
                    ))}

                    <button className="w-full mt-3 py-2 rounded-xl text-xs font-black"
                        style={{ background: "#f0c040", color: "#0a3d2d" }}>+ Nueva campaña</button>
                </div>

                {/* MODERACIÓN */}
                <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8" }}>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-black text-sm" style={{ color: "#0a4a3b", fontFamily: "'Fredoka One',cursive" }}>
                            🛡️ Panel de moderación
                        </h2>
                        <span className="text-xs font-black text-white px-2 py-1 rounded-full" style={{ background: "#0a4a3b" }}>Auto</span>
                    </div>

                    <p className="text-xs font-black uppercase mb-2" style={{ color: "#888" }}>Reportes bajo revisión</p>
                    {reportesMod.map(r => (
                        <div key={r.id} className="flex items-center justify-between py-2 border-b last:border-0"
                            style={{ borderColor: "#f0ebe0" }}>
                            <span className="text-xs" style={{ color: "#555" }}>Reporte {r.id} — {r.nombre}</span>
                            <span className="text-xs font-black px-2 py-1 rounded-lg"
                                style={{ background: r.bg, color: r.color }}>{r.estado}</span>
                        </div>
                    ))}

                    <div className="mt-3 p-3 rounded-xl" style={{ background: "#f8f4ec", border: "1px solid #e8dfc8" }}>
                        <p className="text-xs font-black mb-2" style={{ color: "#0a4a3b" }}>Moderación automática</p>
                        {[
                            { ok: true, texto: "Reportes ocultos (+5 marcados)" },
                            { ok: false, texto: "Cuentas suspendidas (3 advertencias)" },
                        ].map(item => (
                            <div key={item.texto} className="flex items-center gap-2 text-xs py-1" style={{ color: "#555" }}>
                                <div className="w-5 h-5 rounded flex items-center justify-center text-xs flex-shrink-0"
                                    style={{ background: item.ok ? "#e8f5e9" : "#ffebee", color: item.ok ? "#1a7a60" : "#c62828" }}>
                                    {item.ok ? "✓" : "✗"}
                                </div>
                                {item.texto}
                            </div>
                        ))}
                    </div>

                    <button className="w-full mt-3 py-2 rounded-xl text-xs font-black text-white"
                        style={{ background: "#e74c3c" }}>Marcar como Falso/Spam</button>
                </div>

                {/* NOTIFICACIONES — fila completa */}
                <div className="bg-white rounded-2xl p-4" style={{ border: "1.5px solid #e8dfc8", gridColumn: "span 2" }}>
                    <h2 className="font-black text-sm mb-3" style={{ color: "#0a4a3b", fontFamily: "'Fredoka One',cursive" }}>
                        🔔 Sistema de notificaciones automáticas
                    </h2>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
                        {[
                            {
                                titulo: "📱 Notificaciones push", items: [
                                    { ok: true, txt: "Avistamiento de Max" }, { ok: true, txt: "Matching verificado 88%" }, { ok: false, txt: "Avistamiento falso" }
                                ]
                            },
                            {
                                titulo: "📧 Emails automáticos", items: [
                                    { ok: true, txt: "Reporte recibido" }, { ok: true, txt: "Coincidencia detectada" }, { ok: true, txt: "Campaña activa" }
                                ]
                            },
                            {
                                titulo: "📊 Estadísticas hoy", items: [
                                    { ok: true, txt: "Reportes: 12" }, { ok: true, txt: "Matching avg: 88%" }, { ok: true, txt: "Resueltos: 7" }
                                ]
                            },
                        ].map(seccion => (
                            <div key={seccion.titulo} className="rounded-xl p-3" style={{ background: "#f8f4ec", border: "1px solid #e8dfc8" }}>
                                <p className="text-xs font-black mb-2" style={{ color: "#0a4a3b" }}>{seccion.titulo}</p>
                                {seccion.items.map(item => (
                                    <div key={item.txt} className="flex items-center gap-2 text-xs py-1" style={{ color: "#555" }}>
                                        <div className="w-4 h-4 rounded flex items-center justify-center text-xs flex-shrink-0"
                                            style={{ background: item.ok ? "#e8f5e9" : "#ffebee", color: item.ok ? "#1a7a60" : "#c62828" }}>
                                            {item.ok ? "✓" : "✗"}
                                        </div>
                                        {item.txt}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}