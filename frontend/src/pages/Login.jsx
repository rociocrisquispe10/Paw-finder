import {
    signInWithPopup,
    signInWithRedirect,
    getRedirectResult,
    FacebookAuthProvider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail
} from "firebase/auth";

import { auth, provider } from "../firebase/firebaseConfig";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import loadingImg from "../assets/login.jpg";

export default function Login() {
    const navigate = useNavigate();

    const [modo, setModo] = useState("login");
    const [isLoading, setIsLoading] = useState(false);
    const [showRecoveryModal, setShowRecoveryModal] = useState(false);
    const [recoveryEmail, setRecoveryEmail] = useState("");
    const [recoveryMessage, setRecoveryMessage] = useState("");
    const [errors, setErrors] = useState({});
    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        password: ""
    });



    useEffect(() => {
        getRedirectResult(auth).then((result) => {
            if (result?.user) navigate("/");
        }).catch(console.error);
    }, []);


    // Paleta de colores (misma que Home)
    const colors = {
        azulOscuro: "#384d51",
        azulMedio: "#0b2643",
        celesteVerdoso: "#4A9DA4",
        naranjaPrincipal: "#eda51f",
        naranjaClaro: "#d2991f",
        mostaza: "#d4a017",
        mostazaOscuro: "#b8860b",
        beige: "#F5E6D3",
        blanco: "#FFFFFF",
        grisClaro: "#E8ECEF",
        azulTexto: "#2C5F8A",
        footerBg: "#0c5962",
        facebook: "#1877F2"
    };

    // Huellas flotantes
    const floatingPaws = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 15,
        duration: 20 + Math.random() * 20,
        size: 15 + Math.random() * 35,
        opacity: 0.03 + Math.random() * 0.05
    }));

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
        if (errors[e.target.name]) {
            setErrors(prev => ({ ...prev, [e.target.name]: "" }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (modo === "registro" && !formData.nombre.trim()) {
            newErrors.nombre = "El nombre es requerido";
        }

        {
            if (!formData.email.trim()) {
                newErrors.email = "El email es requerido";
            } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
                newErrors.email = "Email inválido";
            }
        }


        {
            if (!formData.password) {
                newErrors.password = "La contraseña es requerida";
            } else if (formData.password.length < 6) {
                newErrors.password = "Mínimo 6 caracteres";
            }
        }



        return newErrors;
    };


    const sendLog = async (action, detail) => {

        try {

            await fetch("http://127.0.0.1:8000/log", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    action,
                    detail,
                }),

            });

        } catch (error) {

            console.error("Error enviando log:", error);

        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsLoading(true);

        try {
            if (modo === "registro") {
                await createUserWithEmailAndPassword(auth, formData.email, formData.password);
                await sendLog("REGISTRO", `Usuario registrado: ${formData.email}`);
            } else {
                await signInWithEmailAndPassword(auth, formData.email, formData.password);
                await sendLog("LOGIN", `Usuario inició sesión: ${formData.email}`);
            }
            navigate("/");
        } catch (error) {
            console.error(error);
            if (error.code === "auth/email-already-in-use") {
                setErrors({ email: "Este email ya está registrado" });
            } else if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
                setErrors({ email: "Email o contraseña incorrectos" });
            } else {
                alert("Error: " + error.message);
            }
        } finally {
            setIsLoading(false);
        }
    };








    const handleGoogleLogin = async () => {
        try {
            setIsLoading(true);

            const result = await signInWithPopup(auth, provider);
            await sendLog("GOOGLE_LOGIN", `Ingreso con Google: ${result.user.email}`);
            console.log(result.user);

            navigate("/");

        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    };



    const handleFacebookLogin = async () => {
        try {
            setIsLoading(true);
            const facebookProvider = new FacebookAuthProvider();
            facebookProvider.setCustomParameters({
                auth_type: 'rerequest',
                scope: 'public_profile'
            });

            // Detectar si es móvil
            const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

            if (isMobile) {
                await signInWithRedirect(auth, facebookProvider);
            } else {
                const result = await signInWithPopup(auth, facebookProvider);
                await sendLog("FACEBOOK_LOGIN", `Ingreso con Facebook: ${result.user.email}`);
                console.log("✅ Usuario:", result.user);
                navigate("/");
            }

        } catch (error) {
            if (error.code === 'auth/popup-closed-by-user') return;
            console.error("❌ Error:", error.code, error.message);
            alert("Error: " + error.message);
        } finally {
            setIsLoading(false);
        }
    };





    const handleRecoveryPassword = async (e) => {
        e.preventDefault();
        if (!recoveryEmail) {
            setRecoveryMessage("Por favor ingresa tu email");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(recoveryEmail)) {
            setRecoveryMessage("Email inválido");
            return;
        }
        try {
            await sendPasswordResetEmail(auth, recoveryEmail);
            await sendLog("RECOVERY_PASSWORD", `Recuperación solicitada: ${recoveryEmail}`);
            setRecoveryMessage("📧 Se ha enviado un enlace de recuperación a tu correo");
            setTimeout(() => {
                setShowRecoveryModal(false);
                setRecoveryEmail("");
                setRecoveryMessage("");
            }, 3000);
        } catch (error) {
            if (error.code === "auth/user-not-found") {
                setRecoveryMessage("No existe una cuenta con ese email");
            } else {
                setRecoveryMessage("Error al enviar el correo");
            }
        }
    };








    if (isLoading) {
        return (
            <div className="fixed inset-0 flex items-center justify-center z-50"
                style={{ background: `linear-gradient(135deg, ${colors.azulOscuro}, ${colors.azulMedio}, ${colors.celesteVerdoso})` }}>
                <div className="text-center">
                    <div className="relative w-48 h-48 mx-auto mb-8">
                        <img
                            src={loadingImg}
                            alt="Cargando"
                            className="w-full h-full rounded-full object-cover animate-pulse-slow shadow-2xl"
                        />
                        <div className="absolute inset-0 rounded-full border-4 border-t-transparent animate-spin"
                            style={{ borderColor: colors.naranjaPrincipal, borderTopColor: 'transparent' }}></div>
                    </div>
                    <div className="flex gap-3 justify-center">
                        <div className="w-4 h-4 rounded-full animate-bounce" style={{ backgroundColor: colors.naranjaPrincipal, animationDelay: '0s' }}></div>
                        <div className="w-4 h-4 rounded-full animate-bounce" style={{ backgroundColor: colors.naranjaClaro, animationDelay: '0.2s' }}></div>
                        <div className="w-4 h-4 rounded-full animate-bounce" style={{ backgroundColor: colors.celesteVerdoso, animationDelay: '0.4s' }}></div>
                    </div>
                    <p className="mt-6 text-2xl font-semibold text-white animate-pulse">
                        {modo === "login" ? "Ingresando a Paw Finder" : "Creando tu cuenta"}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
            style={{
                background: `linear-gradient(135deg, ${colors.azulOscuro} 0%, ${colors.azulMedio} 30%, ${colors.celesteVerdoso} 60%, ${colors.naranjaPrincipal} 100%)`,
                fontFamily: "'Montserrat', sans-serif"
            }}>

            {/* Modal de recuperación de contraseña */}
            {showRecoveryModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
                    <div className="rounded-3xl p-8 w-full max-w-md mx-4 animate-slideUp"
                        style={{
                            backgroundColor: colors.beige,
                            border: `2px solid ${colors.naranjaPrincipal}`,
                            boxShadow: `0 20px 40px rgba(0,0,0,0.3)`
                        }}>
                        <h2 className="text-2xl font-black text-center mb-4" style={{ color: colors.azulOscuro }}>
                            Recuperar contraseña
                        </h2>
                        <p className="text-sm text-center mb-6" style={{ color: colors.azulMedio }}>
                            Ingresa tu email y te enviaremos un enlace para restablecer tu contraseña
                        </p>
                        <form onSubmit={handleRecoveryPassword}>
                            <input
                                type="email"
                                value={recoveryEmail}
                                onChange={(e) => setRecoveryEmail(e.target.value)}
                                placeholder="tu@email.com"
                                className="w-full text-sm rounded-xl p-3 mb-4 transition-all duration-300 focus:scale-[1.02]"
                                style={{
                                    border: `1.5px solid ${colors.naranjaPrincipal}`,
                                    background: colors.blanco,
                                    outline: "none"
                                }}
                            />
                            {recoveryMessage && (
                                <p className="text-sm text-center mb-4 animate-pulse" style={{ color: colors.celesteVerdoso }}>
                                    {recoveryMessage}
                                </p>
                            )}
                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="flex-1 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                                    style={{
                                        background: `linear-gradient(135deg, ${colors.naranjaPrincipal}, ${colors.mostaza})`,
                                        color: colors.blanco
                                    }}>
                                    Enviar
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowRecoveryModal(false);
                                        setRecoveryEmail("");
                                        setRecoveryMessage("");
                                    }}
                                    className="flex-1 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                                    style={{
                                        background: colors.blanco,
                                        border: `1.5px solid ${colors.naranjaPrincipal}`,
                                        color: colors.naranjaPrincipal
                                    }}>
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Huellas flotantes */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {floatingPaws.map((paw) => (
                    <svg
                        key={paw.id}
                        className="absolute animate-float-slow"
                        style={{
                            left: `${paw.left}%`,
                            top: `${paw.top}%`,
                            animationDelay: `${paw.delay}s`,
                            animationDuration: `${paw.duration}s`,
                            opacity: paw.opacity,
                            width: paw.size,
                            height: paw.size
                        }}
                        viewBox="0 0 100 100"
                    >
                        <path d="M20,10 Q25,5 30,10 Q35,5 40,10 Q42,15 40,20 Q35,25 30,20 Q25,25 20,20 Q18,15 20,10Z" fill="white" />
                        <circle cx="28" cy="26" r="3" fill="white" />
                        <circle cx="20" cy="28" r="3" fill="white" />
                        <circle cx="36" cy="28" r="3" fill="white" />
                        <circle cx="28" cy="34" r="4" fill="white" />
                    </svg>
                ))}
            </div>

            <div className="relative z-10 w-full"
                style={{ maxWidth: 420 }}>

                {/* Tarjeta de login */}
                <div className="rounded-3xl p-8 backdrop-blur-md transition-all duration-500 hover:shadow-2xl animate-slideUp"
                    style={{
                        backgroundColor: `${colors.beige}ee`,
                        border: `2px solid ${colors.naranjaPrincipal}`,
                        boxShadow: `0 20px 40px rgba(0,0,0,0.2)`
                    }}>

                    {/* Logo */}
                    <div className="flex justify-center mb-4">
                        <div className="relative group">
                            <div className="absolute inset-0 rounded-full opacity-75 blur-md group-hover:opacity-100 transition duration-500"
                                style={{ background: colors.naranjaPrincipal }}></div>
                            <img
                                src={loadingImg}
                                alt="PawFinder Logo"
                                className="relative w-28 h-28 object-cover rounded-full border-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6"
                                style={{ borderColor: colors.naranjaPrincipal }}
                            />
                        </div>
                    </div>

                    {/* Título */}
                    <h1 className="font-black text-3xl text-center mb-1 transition-all duration-300 hover:tracking-wider"
                        style={{ fontFamily: "'Fredoka One', cursive", color: colors.azulOscuro }}>
                        PawFinder
                    </h1>
                    <p className="text-xs font-bold text-center mb-6 relative inline-block w-full"
                        style={{ color: colors.azulMedio }}>
                        {modo === "login" && "Ingresa a tu cuenta"}
                        {modo === "registro" && "Crea tu cuenta con email"}

                        <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-0.5 rounded-full animate-pulse"
                            style={{ backgroundColor: colors.naranjaPrincipal }}></span>
                    </p>

                    <form onSubmit={handleSubmit}>
                        {/* Campo nombre (solo registro) */}
                        {modo === "registro" && (
                            <div className="mb-3 animate-slideDown">
                                <input
                                    name="nombre"
                                    value={formData.nombre}
                                    onChange={handleChange}
                                    placeholder="Tu nombre completo"
                                    className={`w-full text-sm rounded-xl p-3 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg ${errors.nombre ? 'border-red-500' : ''
                                        }`}
                                    style={{
                                        border: `1.5px solid ${errors.nombre ? '#ef4444' : colors.naranjaPrincipal}`,
                                        background: colors.blanco,
                                        fontFamily: "inherit",
                                        color: colors.azulOscuro,
                                        outline: "none"
                                    }}
                                />
                                {errors.nombre && (
                                    <p className="text-xs text-red-500 mt-1 ml-2 animate-shake">{errors.nombre}</p>
                                )}
                            </div>
                        )}

                        {/* Campo email (solo login y registro normal) */}
                        {(modo === "login" || modo === "registro") && (
                            <div className="mb-3">
                                <input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="tu@email.com"
                                    className={`w-full text-sm rounded-xl p-3 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg ${errors.email ? 'border-red-500' : ''
                                        }`}
                                    style={{
                                        border: `1.5px solid ${errors.email ? '#ef4444' : colors.naranjaPrincipal}`,
                                        background: colors.blanco,
                                        fontFamily: "inherit",
                                        color: colors.azulOscuro,
                                        outline: "none"
                                    }}
                                />
                                {errors.email && (
                                    <p className="text-xs text-red-500 mt-1 ml-2 animate-shake">{errors.email}</p>
                                )}
                            </div>
                        )}






                        {/* campo de contraseña */}

                        <div className="mb-4">
                            <input
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Contraseña"
                                className={`w-full text-sm rounded-xl p-3 transition-all duration-300 focus:scale-[1.02] focus:shadow-lg ${errors.password ? 'border-red-500' : ''
                                    }`}
                                style={{
                                    border: `1.5px solid ${errors.password ? '#ef4444' : colors.naranjaPrincipal}`,
                                    background: colors.blanco,
                                    fontFamily: "inherit",
                                    color: colors.azulOscuro,
                                    outline: "none"
                                }}
                            />

                            {errors.password && (
                                <p className="text-xs text-red-500 mt-1 ml-2 animate-shake">
                                    {errors.password}
                                </p>
                            )}
                        </div>






                        {/* Botón principal */}
                        <button
                            type="submit"
                            className="group relative w-full py-3 rounded-xl font-black text-sm mb-3 overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-xl"
                            style={{ background: `linear-gradient(135deg, ${colors.naranjaPrincipal}, ${colors.mostaza})` }}>
                            <span className="relative z-10 text-white flex items-center justify-center gap-2">
                                <span>
                                    {modo === "login" && "Ingresar"}
                                    {modo === "registro" && "Crear cuenta con email"}

                                </span>
                                <span className="transition-all duration-300 group-hover:translate-x-1">→</span>
                            </span>
                            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 skew-x-12"></div>
                        </button>

                        {/* Botones para cambiar modo */}
                        <div className="flex gap-2 mb-4">
                            {modo !== "login" && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setModo("login");
                                        setErrors({});
                                        setFormData({ nombre: "", email: "", password: "" });
                                    }}
                                    className="flex-1 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-md group"
                                    style={{
                                        background: colors.blanco,
                                        color: colors.naranjaPrincipal,
                                        border: `1.5px solid ${colors.naranjaPrincipal}`,
                                        cursor: "pointer"
                                    }}>
                                    🔙 Iniciar sesión
                                </button>
                            )}

                            {modo === "login" && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setModo("registro");
                                            setErrors({});
                                            setFormData({ nombre: "", email: "", password: "" });
                                        }}
                                        className="flex-1 py-2 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-md group"
                                        style={{
                                            background: colors.blanco,
                                            color: colors.naranjaPrincipal,
                                            border: `1.5px solid ${colors.naranjaPrincipal}`,
                                            cursor: "pointer"
                                        }}>
                                        ✨ Crear Cuenta nueva
                                    </button>

                                </>
                            )}
                        </div>

                        {/* Olvidé contraseña */}
                        {modo === "login" && (
                            <p
                                onClick={() => setShowRecoveryModal(true)}
                                className="text-xs mb-4 cursor-pointer text-center transition-all duration-300 hover:scale-105 hover:underline inline-block w-full"
                                style={{ color: colors.azulMedio }}>
                                ¿Olvidaste tu contraseña?
                            </p>
                        )}
                    </form>

                    {/* Separador */}
                    <div className="relative mb-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t" style={{ borderColor: `${colors.naranjaPrincipal}50` }}></div>
                        </div>
                        <div className="relative flex justify-center text-xs">
                            <span className="px-3 bg-transparent" style={{ color: colors.azulMedio }}>— o ingresa con —</span>
                        </div>
                    </div>

                    {/* Botón Google y Facebook */}
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={handleGoogleLogin}
                            className="flex-1 py-2.5 rounded-xl text-sm font-black transition-all duration-300 hover:scale-[1.02] hover:shadow-lg flex items-center justify-center gap-2"
                            style={{
                                background: colors.blanco,
                                border: `1.5px solid ${colors.naranjaPrincipal}`,
                                color: colors.azulOscuro,
                                cursor: "pointer"
                            }}>
                            <svg className="w-4 h-4" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            Google
                        </button>
                        <button
                            type="button"
                            onClick={handleFacebookLogin}
                            className="flex-1 py-2.5 rounded-xl text-sm font-black transition-all duration-300 hover:scale-[1.02] hover:shadow-lg flex items-center justify-center gap-2"
                            style={{
                                background: colors.facebook,
                                border: `1.5px solid ${colors.facebook}`,
                                color: colors.blanco,
                                cursor: "pointer"
                            }}>
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.49h-2.8V24C19.62 23.1 24 18.1 24 12.07z" />
                            </svg>
                            Facebook
                        </button>
                    </div>

                    {/* Texto extra */}
                    <p className="text-center text-xs mt-4" style={{ color: colors.azulMedio, opacity: 0.6 }}>
                        Al continuar aceptas nuestros <a href="/terms.html" className="underline cursor-pointer hover:opacity-100 transition" style={{ color: colors.azulMedio }}>Términos</a>
                    </p>
                </div>
            </div>

            <style>{`
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(40px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }
                @keyframes pulse-slow {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.8; transform: scale(1.03); }
                }
                @keyframes float-slow {
                    0%, 100% { transform: translateY(0) translateX(0); }
                    25% { transform: translateY(-15px) translateX(8px); }
                    50% { transform: translateY(-8px) translateX(-8px); }
                    75% { transform: translateY(-22px) translateX(4px); }
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-slideUp { animation: slideUp 0.6s ease-out; }
                .animate-slideDown { animation: slideDown 0.4s ease-out; }
                .animate-shake { animation: shake 0.3s ease-in-out; }
                .animate-bounce { animation: bounce 2s ease-in-out infinite; }
                .animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
                .animate-float-slow { animation: float-slow linear infinite; }
                .animate-spin { animation: spin 1s linear infinite; }
                .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
            `}</style>
        </div>
    );
}