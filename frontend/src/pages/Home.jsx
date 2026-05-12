import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Home() {
    const navigate = useNavigate()
    const [progress, setProgress] = useState(20)

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => prev >= 85 ? 20 : prev + 5)
        }, 200)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-12 relative overflow-hidden"
            style={{ background: "linear-gradient(160deg, #0d5c4a 0%, #0f7a5a 50%, #1a9e78 100%)" }}>

            {/* Huellas animadas */}
            {["10% / 10%", "20% / 25%", "15% / 75%", "75% / 20%", "70% / 80%"].map((pos, i) => {
                const [top, left] = pos.split(" / ")
                return (
                    <span key={i} className="absolute text-2xl opacity-30 animate-bounce"
                        style={{ top, left, animationDelay: `${i * 0.5}s` }}>🐾</span>
                )
            })}

            {/* Título */}
            <h1 className="text-7xl font-black mb-4"
                style={{
                    fontFamily: "'Fredoka One', cursive", color: "#f0c040",
                    textShadow: "3px 3px 0px #0a3d2d, 6px 6px 0px rgba(0,0,0,0.2)"
                }}>
                PAW🐾FINDER
            </h1>
            <p className="text-lg font-semibold mb-8" style={{ color: "#a8e6cf" }}>
                Encuentra a tu mejor amigo perdido • Reporta avistamientos • Conecta con la comunidad
            </p>

            {/* Estadísticas */}
            <div className="flex gap-10 mb-8">
                {[["1,247", "Mascotas encontradas"], ["3,891", "Reportes activos"], ["89%", "Precisión matching"]].map(([num, label]) => (
                    <div key={label} className="text-center">
                        <div className="text-4xl font-black" style={{ fontFamily: "'Fredoka One', cursive", color: "#f0c040" }}>{num}</div>
                        <div className="text-xs font-bold uppercase tracking-widest" style={{ color: "#a8e6cf" }}>{label}</div>
                    </div>
                ))}
            </div>

            {/* Cards de mascotas */}
            <div className="flex gap-5 mb-8">
                {[
                    { emoji: "🐕", name: "Max", info: "Golden • 2.5km", badge: "PERDIDO", badgeColor: "#e74c3c" },
                    { emoji: "🐶", name: "Buddy", info: "Jack Russell • 1.2km", badge: "AVISTADO", badgeColor: "#27ae60", scale: true },
                    { emoji: "🐩", name: "Luna", info: "Poodle • 4km", badge: "PERDIDA", badgeColor: "#e74c3c" },
                ].map(dog => (
                    <div key={dog.name}
                        className="cursor-pointer transition-transform hover:-translate-y-2 rounded-2xl p-5 text-center"
                        style={{
                            background: "rgba(255,255,255,0.12)", border: "2px solid rgba(240,192,64,0.4)",
                            transform: dog.scale ? "scale(1.1)" : undefined
                        }}
                        onClick={() => navigate("/dashboard")}>
                        <span className="text-5xl block mb-2">{dog.emoji}</span>
                        <div className="font-black text-sm" style={{ color: "#f0c040" }}>{dog.name}</div>
                        <div className="text-xs" style={{ color: "#a8e6cf" }}>{dog.info}</div>
                        <span className="inline-block mt-2 text-white text-xs font-black px-3 py-1 rounded-full"
                            style={{ background: dog.badgeColor }}>{dog.badge}</span>
                    </div>
                ))}
            </div>

            {/* Botones */}
            <div className="flex gap-4 mb-8 flex-wrap justify-center">
                <button onClick={() => navigate("/reportes")}
                    className="px-8 py-4 rounded-full font-black text-base transition-all hover:-translate-y-1"
                    style={{ background: "#f0c040", color: "#0a3d2d", boxShadow: "0 4px 15px rgba(240,192,64,0.4)" }}>
                    📋 Reportar mascota perdida
                </button>
                <button onClick={() => navigate("/mapa")}
                    className="px-8 py-3 rounded-full font-bold text-base border-2 transition-all hover:-translate-y-1"
                    style={{ borderColor: "#f0c040", color: "#f0c040", background: "transparent" }}>
                    🗺️ Ver mapa de reportes
                </button>
            </div>

            {/* Barra de carga */}
            <div className="w-72 rounded-full overflow-hidden mb-3" style={{ background: "rgba(255,255,255,0.15)", height: "10px" }}>
                <div className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${progress}%`, background: "linear-gradient(90deg, #f0c040, #f5a623)" }} />
            </div>
            <p className="text-sm font-semibold" style={{ color: "#a8e6cf" }}>Buscando historias y patitas...</p>
        </div>
    )
}