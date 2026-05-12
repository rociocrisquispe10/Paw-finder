import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Login() {
    const navigate = useNavigate()
    const [modo, setModo] = useState("login")

    return (
        <div className="min-h-screen flex items-center justify-center"
            style={{ background: "linear-gradient(160deg,#0d5c4a,#0f7a5a)" }}>
            <div className="bg-white rounded-3xl p-8 w-full text-center"
                style={{ maxWidth: 340, border: "2px solid #e8dfc8" }}>
                <div className="text-5xl mb-2">🐾</div>
                <h1 className="font-black text-2xl mb-1" style={{ fontFamily: "'Fredoka One',cursive", color: "#0a4a3b" }}>
                    PawFinder
                </h1>
                <p className="text-xs font-bold mb-6" style={{ color: "#888" }}>
                    {modo === "login" ? "Ingresa a tu cuenta" : "Crea tu cuenta gratuita"}
                </p>

                {modo === "registro" && (
                    <input placeholder="Tu nombre" className="w-full text-sm rounded-xl p-3 mb-3"
                        style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", fontFamily: "inherit", color: "#1a1a1a" }} />
                )}

                <input placeholder="tu@email.com" type="email" className="w-full text-sm rounded-xl p-3 mb-3"
                    style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", fontFamily: "inherit", color: "#1a1a1a" }} />
                <input placeholder="Contraseña" type="password" className="w-full text-sm rounded-xl p-3 mb-4"
                    style={{ border: "1.5px solid #e8dfc8", background: "#f8f4ec", fontFamily: "inherit", color: "#1a1a1a" }} />

                <button onClick={() => navigate("/")}
                    className="w-full py-3 rounded-xl font-black text-sm mb-3"
                    style={{ background: "#f0c040", color: "#0a3d2d", border: "none", cursor: "pointer" }}>
                    {modo === "login" ? "Ingresar" : "Crear cuenta"}
                </button>

                <button onClick={() => setModo(modo === "login" ? "registro" : "login")}
                    className="w-full py-3 rounded-xl font-bold text-sm mb-4"
                    style={{ background: "#f8f4ec", color: "#0a4a3b", border: "1.5px solid #e8dfc8", cursor: "pointer" }}>
                    {modo === "login" ? "Crear cuenta nueva" : "Ya tengo cuenta"}
                </button>

                {modo === "login" && (
                    <p className="text-xs mb-4 cursor-pointer" style={{ color: "#888" }}>¿Olvidaste tu contraseña?</p>
                )}

                <div className="text-xs mb-3" style={{ color: "#bbb" }}>— o ingresa con —</div>
                <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded-xl text-xs font-black"
                        style={{ background: "#fff", border: "1.5px solid #e8dfc8", color: "#444", cursor: "pointer" }}>
                        G Google
                    </button>
                    <button className="flex-1 py-2 rounded-xl text-xs font-black text-white"
                        style={{ background: "#3b5998", cursor: "pointer" }}>
                        f Facebook
                    </button>
                </div>
            </div>
        </div>
    )
}