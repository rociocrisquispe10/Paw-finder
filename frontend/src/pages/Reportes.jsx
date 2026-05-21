import { useState, useRef, useEffect, useCallback } from "react"
import ModalCartel from "./Cartel"

// ── PALETA DE COLORES ─────────────────────────────────
const C = {
    orange: "#E07B27",
    orangeLight: "#F5E6D0",
    beige: "#D9C4A0",
    beigeLight: "#F2EDE3",
    tealDark: "#0B5C5C",
    teal: "#1A7A7A",
    tealLight: "#E0F2F2",
    white: "#FFFFFF",
    text: "#1a1a1a",
    muted: "#6b6b6b",
    success: "#27ae60",
    successLight: "#d5f5e3",
}

// ── CONFIGURACIÓN DE TIPOS ──────────────────────────────
const TIPO_CONFIG = {
    perdido: { label: "Perdido", bg: "#fff0f0", color: "#DD6600", border: "#f5c6cb" },
    encontrado: { label: "Encontrado", bg: "#e8f5e9", color: "#007A7B", border: "#b2dfdb" },
    posible_perdido: { label: "Posiblemente Perdido", bg: "#FEA02F20", color: "#FEA02F", border: "#ffe082" },
}

// ── COLORES DE PERROS ──────────────────────────────────
const COLORES_PERROS = [
    "Blanco", "Negro", "Marrón", "Cafe", "Dorado", "Gris",
    "Atigrado", "Manchado", "Bicolor", "Tricolor", "Otro"
]

// ── CALLES DE PUNO ──────────────────────────────────────
const CALLES_PUNO = [
    "Jr. Lima", "Jr. Ica", "Jr. Tacna", "Jr. Arequipa", "Jr. Moquegua",
    "Jr. Ayacucho", "Jr. Cusco", "Jr. Apurímac", "Jr. Junín", "Jr. Huancavelica",
    "Av. El Sol", "Av. La Cultura", "Av. Simón Bolívar", "Av. Costanera",
    "Av. Circunvalación", "Av. Chulluni", "Av. Titicaca", "Av. Los Incas",
    "Plaza de Armas", "Barrio Mañazo", "Barrio Bellavista", "Barrio Salcedo",
    "Barrio Vallecito", "Barrio 4 de Noviembre", "Barrio Azoguini", "Barrio Huaje",
    "Urb. Los Uros", "Urb. Las Mercedes", "Urb. Santa Rosa", "Urb. San Antonio",
    "Mercado Central", "Mercado Unión", "Mercado Laykakota", "Malecon Bahía",
    "Malecon Ecoturístico", "Isla Esteves", "Carretera a Chucuito"
]

// ── RAZAS ──────────────────────────────────────────────────
const RAZAS = [
    "No lo sé", "Golden Retriever", "Labrador Retriever", "Pastor Alemán",
    "Bulldog Francés", "Bulldog Inglés", "Beagle", "Caniche / Poodle",
    "Rottweiler", "Yorkshire Terrier", "Chihuahua", "Dachshund / Salchicha",
    "Shih Tzu", "Husky Siberiano", "Doberman", "Boxer", "Border Collie",
    "Cocker Spaniel", "Maltés", "Schnauzer", "Pomerania", "Samoyedo",
    "Gran Danés", "Akita Inu", "Mestizo / Criollo", "Otro",
]

// ── IMÁGENES REALES PERROS ───────────────────────────────
const FOTOS_PERROS = [
    "https://images.unsplash.com/photo-1552053831-71594a27632d?w=200&h=200&fit=crop",
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop",
    "https://images.unsplash.com/photo-1558788353-f76d92427f16?w=200&h=200&fit=crop",
    "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=200&h=200&fit=crop",
]

// ── USUARIO SIMULADO ─────────────────────────────────
const USUARIO_ACTUAL = {
    id: 1,
    nombre: "Usuario Demo",
    email: "usuario@example.com",
    fotoPerfil: "https://ui-avatars.com/api/?name=UD&background=1A7A7A&color=fff"
}

const REPORTES_INICIALES = [
    { id: 1, nombre: "Max", raza: "Golden Retriever", color: "Dorado", colorOtro: "", lugar: "Av. El Sol, Puno", lat: -15.8402, lng: -70.0219, direccionCompleta: "Av. El Sol 123, Puno", fecha: "20/01/2025", telefono: "+51 999 000 111", estado: "activo", diasActivo: 5, fotos: [FOTOS_PERROS[0]], descripcion: "Muy amigable, responde a su nombre", activoParaTodos: true, comentarios: [], tipo: "perdido", usuarioId: 1 },
    { id: 2, nombre: "Luna", raza: "Caniche / Poodle", color: "Blanco", colorOtro: "", lugar: "Barrio Salcedo, Puno", lat: -15.835, lng: -70.03, direccionCompleta: "Calle Grau 456, Barrio Salcedo", fecha: "10/01/2025", telefono: "+51 977 000 333", estado: "activo", diasActivo: 15, fotos: [FOTOS_PERROS[2]], descripcion: "Muy asustadiza, no se acerca a extraños", activoParaTodos: true, comentarios: [], tipo: "perdido", usuarioId: 2 },
    { id: 3, nombre: "Rocky", raza: "Rottweiler", color: "Negro con cafe", colorOtro: "", lugar: "Plaza de Armas, Puno", lat: -15.829, lng: -70.025, direccionCompleta: "Plaza de Armas s/n, Puno", fecha: "18/01/2025", telefono: "+51 966 111 222", estado: "activo", diasActivo: 7, fotos: [FOTOS_PERROS[3]], descripcion: "Grande, muy docil a pesar de su apariencia", activoParaTodos: true, comentarios: [], tipo: "perdido", usuarioId: 3 },
]

const ESTADO_STYLE = {
    activo: { bg: C.orangeLight, color: C.orange, label: "Activo" },
    posible_perdido: { bg: "#FEA02F20", color: "#FEA02F", label: "Posiblemente Perdido" },
    resuelto: { bg: C.tealLight, color: C.teal, label: "Encontrado" },
}

// ── COMPONENTE DE ALERTA ────────────────────────────────
function Alerta({ mensaje, tipo, onCerrar }) {
    useEffect(() => {
        const timer = setTimeout(onCerrar, 3000)
        return () => clearTimeout(timer)
    }, [onCerrar])

    const colores = {
        success: { bg: C.successLight, text: C.success, border: C.success },
        error: { bg: "#ffe0e0", text: "#e74c3c", border: "#e74c3c" },
        info: { bg: C.tealLight, text: C.teal, border: C.teal }
    }

    return (
        <div style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            background: colores[tipo].bg,
            color: colores[tipo].text,
            padding: "12px 20px",
            borderRadius: 12,
            borderLeft: `4px solid ${colores[tipo].border}`,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            zIndex: 2000,
            animation: "slideInRight 0.3s ease"
        }}>
            {mensaje}
        </div>
    )
}

// ── COMPONENTE DE COMENTARIOS ────────────────────────────────
function ComentariosModal({ reporte, onCerrar, onAgregarComentario }) {
    const [nuevoComentario, setNuevoComentario] = useState("")

    const handleEnviar = () => {
        if (nuevoComentario.trim()) {
            onAgregarComentario(reporte.id, {
                id: Date.now(),
                usuario: USUARIO_ACTUAL.nombre,
                texto: nuevoComentario,
                fecha: new Date().toLocaleString("es-PE"),
                fotoPerfil: USUARIO_ACTUAL.fotoPerfil,
            })
            setNuevoComentario("")
        }
    }

    return (
        <div style={styles.modalOverlay} onClick={onCerrar}>
            <div style={styles.modalContainer} onClick={e => e.stopPropagation()}>
                <div style={styles.modalHeader}>
                    <h3 style={styles.modalTitle}>Comentarios - {reporte.nombre}</h3>
                    <button onClick={onCerrar} style={styles.closeButton}>×</button>
                </div>

                <div style={styles.comentariosLista}>
                    {reporte.comentarios && reporte.comentarios.length > 0 ? (
                        reporte.comentarios.map(c => (
                            <div key={c.id} style={styles.comentarioItem}>
                                <img src={c.fotoPerfil} alt={c.usuario} style={styles.avatar} />
                                <div style={styles.comentarioBurbuja}>
                                    <div style={styles.comentarioHeader}>
                                        <strong style={{ color: C.teal }}>{c.usuario}</strong>
                                        <small style={{ color: C.muted }}>{c.fecha}</small>
                                    </div>
                                    <p style={styles.comentarioTexto}>{c.texto}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={styles.vacioContainer}>
                            <p>No hay comentarios aún.</p>
                            <p style={{ fontSize: 12 }}>Sé el primero en comentar</p>
                        </div>
                    )}
                </div>

                <div style={styles.comentarioFooter}>
                    <div style={styles.usuarioInfo}>
                        <img src={USUARIO_ACTUAL.fotoPerfil} alt="Tu perfil" style={styles.avatarSmall} />
                        <span style={{ fontWeight: 600, color: C.teal }}>{USUARIO_ACTUAL.nombre}</span>
                    </div>
                    <div style={styles.inputGroup}>
                        <input
                            type="text"
                            placeholder="Escribe un comentario..."
                            value={nuevoComentario}
                            onChange={(e) => setNuevoComentario(e.target.value)}
                            onKeyPress={(e) => e.key === "Enter" && handleEnviar()}
                            style={styles.inputComentario}
                        />
                        <button onClick={handleEnviar} style={styles.enviarButton}>
                            Enviar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

// ── BARRA DIAS ──────────────────────────────────────────────
function BarraDias({ dias }) {
    const diasValidos = Math.min(dias, 30)
    const restantes = 30 - diasValidos
    const porcentaje = (diasValidos / 30) * 100

    let colorBarra = C.teal
    if (diasValidos >= 25) colorBarra = "#e74c3c"
    else if (diasValidos >= 20) colorBarra = C.orange

    return (
        <div style={styles.barraDiasContainer}>
            <div style={styles.barraDiasLabels}>
                <span>Dias activo: {diasValidos}/30</span>
                <span>{restantes} dias restantes</span>
            </div>
            <div style={styles.barraDiasFondo}>
                <div style={{ ...styles.barraDiasProgreso, width: `${porcentaje}%`, background: colorBarra }} />
            </div>
        </div>
    )
}

// ── BUSCADOR DE CALLES ─────────────────────────────────────
function BuscadorCalles({ value, onChange, placeholder }) {
    const [sugerencias, setSugerencias] = useState([])
    const [mostrarSugerencias, setMostrarSugerencias] = useState(false)

    const handleChange = (e) => {
        const valor = e.target.value
        onChange(valor)
        if (valor.length > 1) {
            const filtradas = CALLES_PUNO.filter(calle =>
                calle.toLowerCase().includes(valor.toLowerCase())
            )
            setSugerencias(filtradas.slice(0, 8))
            setMostrarSugerencias(true)
        } else {
            setSugerencias([])
            setMostrarSugerencias(false)
        }
    }

    const seleccionarCalle = (calle) => {
        onChange(calle)
        setMostrarSugerencias(false)
    }

    return (
        <div style={{ position: "relative", flex: 1 }}>
            <input
                value={value}
                onChange={handleChange}
                onBlur={() => setTimeout(() => setMostrarSugerencias(false), 200)}
                placeholder={placeholder || "Buscar calle en Puno..."}
                style={styles.input}
            />
            {mostrarSugerencias && sugerencias.length > 0 && (
                <div style={styles.sugerenciasLista}>
                    {sugerencias.map((calle, idx) => (
                        <div key={idx} onClick={() => seleccionarCalle(calle)} style={styles.sugerenciaItem}>
                            {calle}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

// ── SELECTOR DE MÚLTIPLES FOTOS ───────────────────────────
function MultiFotoUploader({ fotos, onFotosChange, maxFotos = 3 }) {
    const fileInputRef = useRef(null)

    const handleFotoChange = (e) => {
        const files = Array.from(e.target.files)
        const nuevasFotos = files.map(file => URL.createObjectURL(file))
        const todasLasFotos = [...fotos, ...nuevasFotos].slice(0, maxFotos)
        onFotosChange(todasLasFotos)
    }

    const eliminarFoto = (index) => {
        const nuevasFotos = fotos.filter((_, i) => i !== index)
        onFotosChange(nuevasFotos)
    }

    const abrirCamara = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click()
        }
    }

    return (
        <div>
            <input type="file" ref={fileInputRef} accept="image/*" capture="environment" onChange={handleFotoChange} multiple style={{ display: "none" }} />
            <div style={styles.botoneraFotos}>
                {fotos.length < maxFotos && (
                    <>
                        <button type="button" onClick={abrirCamara} style={styles.botonSecundario}>Tomar foto</button>
                        <button type="button" onClick={() => fileInputRef.current.click()} style={styles.botonSecundario}>Subir fotos</button>
                    </>
                )}
            </div>
            <div style={styles.galeriaFotos}>
                {fotos.map((foto, idx) => (
                    <div key={idx} style={styles.fotoContainer}>
                        <img src={foto} alt={`Foto ${idx + 1}`} style={styles.fotoPreview} />
                        <button onClick={() => eliminarFoto(idx)} style={styles.eliminarFotoBtn}>×</button>
                    </div>
                ))}
            </div>
            <div style={styles.contadorFotos}>{fotos.length}/{maxFotos} fotos</div>
        </div>
    )
}

// ── SELECTOR DE COLOR CON OPCIÓN OTRO ─────────────────────
function SelectorColor({ value, otroValor, onChange, onOtroChange }) {
    const [mostrarOtro, setMostrarOtro] = useState(value === "Otro")

    const handleChange = (e) => {
        const newValue = e.target.value
        onChange(newValue)
        if (newValue === "Otro") {
            setMostrarOtro(true)
        } else {
            setMostrarOtro(false)
            onOtroChange("")
        }
    }

    return (
        <div>
            <select value={value} onChange={handleChange} style={styles.input}>
                {COLORES_PERROS.map(c => <option key={c}>{c}</option>)}
            </select>
            {mostrarOtro && (
                <input
                    type="text"
                    placeholder="Escribe el color..."
                    value={otroValor}
                    onChange={(e) => onOtroChange(e.target.value)}
                    style={{ ...styles.input, marginTop: 8 }}
                />
            )}
        </div>
    )
}

// ── MODAL DETALLE ──────────────────────────────────────────
function ModalDetalle({ reporte, onCerrar, onEditar, onRestaurar, onVerMapa }) {
    const [editando, setEditando] = useState(false)
    const [form, setForm] = useState({ ...reporte })
    const [colorOtro, setColorOtro] = useState(reporte.colorOtro || "")
    const [fotosEdit, setFotosEdit] = useState(reporte.fotos || [])
    const [isDirty, setIsDirty] = useState(false)

    if (!reporte) return null

    const handleFieldChange = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }))
        setIsDirty(true)
    }

    const handleColorChange = (value) => {
        setForm(prev => ({ ...prev, color: value }))
        setIsDirty(true)
    }

    const handleFotosChange = (nuevasFotos) => {
        setFotosEdit(nuevasFotos)
        setIsDirty(true)
    }

    const handleGuardar = () => {
        if (isDirty) {
            onEditar({ ...form, colorOtro, fotos: fotosEdit })
            setEditando(false)
            setIsDirty(false)
        }
    }

    const handleRestaurar = () => {
        onRestaurar(reporte.id)
        onCerrar()
    }

    const mostrarBotonRestaurar = !reporte.activoParaTodos && reporte.diasActivo >= 30
    const colorMostrar = form.color === "Otro" && colorOtro ? colorOtro : form.color

    return (
        <div style={styles.modalOverlay} onClick={onCerrar}>
            <div style={styles.modalGrande} onClick={e => e.stopPropagation()}>
                <div style={styles.modalHeader}>
                    <h3 style={styles.modalTitle}>{reporte.nombre}</h3>
                    <button onClick={onCerrar} style={styles.closeButton}>×</button>
                </div>

                {editando ? (
                    <div style={styles.editSection}>
                        <div style={styles.fotoSection}>
                            <label style={styles.label}>FOTOS (Maximo 3)</label>
                            <MultiFotoUploader fotos={fotosEdit} onFotosChange={handleFotosChange} maxFotos={3} />
                        </div>
                    </div>
                ) : (
                    <div style={styles.galeriaFotosDetalle}>
                        {(reporte.fotos || [reporte.foto]).map((foto, idx) => (
                            <img key={idx} src={foto} alt={`${reporte.nombre} ${idx + 1}`} style={styles.fotoDetalle} />
                        ))}
                    </div>
                )}

                <div style={styles.detallesGrid}>
                    <div><label style={styles.label}>NOMBRE</label>{editando ? <input value={form.nombre} onChange={e => handleFieldChange("nombre", e.target.value)} style={styles.input} /> : <div style={styles.valor}>{reporte.nombre}</div>}</div>
                    <div><label style={styles.label}>RAZA</label>{editando ? <select value={form.raza} onChange={e => handleFieldChange("raza", e.target.value)} style={styles.input}>{RAZAS.map(r => <option key={r}>{r}</option>)}</select> : <div style={styles.valor}>{reporte.raza}</div>}</div>
                    <div><label style={styles.label}>COLOR / SEÑAS</label>{editando ? <SelectorColor value={form.color} otroValor={colorOtro} onChange={handleColorChange} onOtroChange={setColorOtro} /> : <div style={styles.valor}>{colorMostrar}</div>}</div>
                    <div><label style={styles.label}>FECHA</label>{editando ? <input type="date" value={form.fecha.split('/').reverse().join('-')} onChange={e => { const [year, month, day] = e.target.value.split('-'); handleFieldChange("fecha", `${day}/${month}/${year}`) }} style={styles.input} /> : <div style={styles.valor}>{reporte.fecha}</div>}</div>
                    <div><label style={styles.label}>TELEFONO</label>{editando ? <input value={form.telefono} onChange={e => handleFieldChange("telefono", e.target.value)} style={styles.input} /> : <div style={styles.valor}>{reporte.telefono}</div>}</div>
                    <div><label style={styles.label}>DESCRIPCION</label>{editando ? <textarea value={form.descripcion} onChange={e => handleFieldChange("descripcion", e.target.value)} rows={3} style={styles.input} /> : <div style={styles.descripcionBox}>{reporte.descripcion}</div>}</div>
                    <div style={styles.ubicacionBox}><label style={styles.label}>UBICACION</label><div style={styles.valorUbicacion}>{reporte.direccionCompleta || reporte.lugar}</div></div>
                </div>

                <div style={styles.botoneraDetalle}>
                    {editando ? (
                        <button onClick={handleGuardar} disabled={!isDirty} style={{ ...styles.botonPrimario, background: isDirty ? C.teal : "#ccc", cursor: isDirty ? "pointer" : "not-allowed" }}>
                            Guardar cambios
                        </button>
                    ) : (
                        <>
                            <button onClick={() => setEditando(true)} style={styles.botonSecundarioDetalle}>
                                Editar detalles
                            </button>
                            <button onClick={() => onVerMapa(reporte)} style={styles.botonTerciario}>
                                Ver en mapa
                            </button>
                        </>
                    )}
                    {mostrarBotonRestaurar && (
                        <button onClick={handleRestaurar} style={{ ...styles.botonRestaurar, flex: 1 }}>
                            Restaurar (30 dias)
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

// ── TARJETA EXPLICATIVA ────────────────────────────────────
function TarjetaExplicativa({ titulo, descripcion, icono, color }) {
    const [animando, setAnimando] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => setAnimando(false), 500)
        return () => clearTimeout(timer)
    }, [])

    return (
        <div style={{
            ...styles.tarjetaExplicativa,
            borderLeft: `4px solid ${color}`,
            animation: animando ? "pulse 0.5s ease" : "none"
        }}>
            <div style={{ ...styles.tarjetaIcono, background: `${color}20`, color: color }}>
                {icono}
            </div>
            <div style={styles.tarjetaContenido}>
                <h4 style={{ ...styles.tarjetaTitulo, color: color }}>{titulo}</h4>
                <p style={styles.tarjetaDescripcion}>{descripcion}</p>
            </div>
        </div>
    )
}

// ── FORMULARIO PERDIDA ─────────────────────────────────────
function FormPerdida({ onPublicar, onMostrarAlerta }) {
    const [form, setForm] = useState({ nombre: "", raza: "", color: "", lugar: "", direccionCompleta: "", lat: "", lng: "", telefono: "", descripcion: "" })
    const [colorOtro, setColorOtro] = useState("")
    const [fotos, setFotos] = useState([])
    const [usandoGPS, setUsandoGPS] = useState(false)
    const [enviando, setEnviando] = useState(false)

    const fechaActual = new Date().toLocaleDateString("es-PE")

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const obtenerUbicacionGPS = () => {
        setUsandoGPS(true)
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude
                    const lng = position.coords.longitude
                    try {
                        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`)
                        const data = await response.json()
                        const direccion = data.display_name || ""
                        const calle = data.address?.road || data.address?.pedestrian || ""
                        const numero = data.address?.house_number || ""
                        const ciudad = data.address?.city || data.address?.town || "Puno"
                        const direccionCompleta = calle ? `${calle} ${numero}, ${ciudad}` : direccion.split(",")[0]
                        setForm(prev => ({
                            ...prev,
                            lugar: calle ? `${calle}, ${ciudad}` : ciudad,
                            direccionCompleta: direccionCompleta,
                            lat: lat,
                            lng: lng
                        }))
                    } catch {
                        setForm(prev => ({
                            ...prev,
                            lugar: `Coordenadas: ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
                            direccionCompleta: `Ubicación GPS: ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
                            lat: lat,
                            lng: lng
                        }))
                    }
                    setUsandoGPS(false)
                },
                () => { alert("Error al obtener ubicacion"); setUsandoGPS(false) }
            )
        } else { alert("GPS no soportado"); setUsandoGPS(false) }
    }

    const abrirGoogleMaps = () => {
        if (form.lat && form.lng) {
            window.open(`https://www.google.com/maps?q=${form.lat},${form.lng}`, '_blank')
        } else {
            alert("Primero obtén la ubicación con GPS")
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setEnviando(true)
        const colorFinal = form.color === "Otro" ? colorOtro : form.color
        onPublicar({
            ...form,
            color: colorFinal,
            tipo: "perdido",
            fotos: fotos,
            estado: "activo",
            comentarios: [],
            usuarioId: USUARIO_ACTUAL.id
        })
        setTimeout(() => {
            onMostrarAlerta("¡Reporte de mascota perdida guardado con éxito!", "success")
            setEnviando(false)
            // Resetear formulario
            setForm({ nombre: "", raza: "", color: "", lugar: "", direccionCompleta: "", lat: "", lng: "", telefono: "", descripcion: "" })
            setColorOtro("")
            setFotos([])
        }, 500)
    }

    return (
        <div style={styles.formContainer}>
            <TarjetaExplicativa
                titulo="¿Qué es Reportar mascota perdida?"
                descripcion="Usa esta opción cuando tu mascota se haya extraviado y necesites ayuda para encontrarla. Publica su foto, datos y ubicación para que la comunidad te ayude a buscarla."
                icono="🐕"
                color={C.orange}
            />
            <form onSubmit={handleSubmit}>
                <div style={styles.formSection}>
                    <label style={styles.label}>FOTOS (Maximo 3)</label>
                    <MultiFotoUploader fotos={fotos} onFotosChange={setFotos} maxFotos={3} />
                </div>

                <div style={styles.formGrid}>
                    <div><label style={styles.label}>NOMBRE</label><input name="nombre" value={form.nombre} onChange={handleChange} style={styles.input} required /></div>
                    <div><label style={styles.label}>RAZA</label><select name="raza" value={form.raza} onChange={handleChange} style={styles.input} required><option value="">Seleccionar</option>{RAZAS.map(r => <option key={r}>{r}</option>)}</select></div>
                    <div><label style={styles.label}>COLOR/SEÑAS</label><SelectorColor value={form.color} otroValor={colorOtro} onChange={(val) => setForm({ ...form, color: val })} onOtroChange={setColorOtro} /></div>
                </div>

                <div style={styles.formSection}>
                    <label style={styles.label}>UBICACION</label>
                    <div style={styles.gpsContainer}>
                        <BuscadorCalles
                            value={form.lugar}
                            onChange={(val) => setForm({ ...form, lugar: val, direccionCompleta: val })}
                            placeholder="Buscar calle en Puno..."
                        />
                        <button type="button" onClick={obtenerUbicacionGPS} style={styles.botonGPS}>
                            {usandoGPS ? "Buscando..." : "GPS"}
                        </button>
                    </div>
                    {form.direccionCompleta && (
                        <div style={styles.direccionInfo}>
                            <span>Dirección: {form.direccionCompleta}</span>
                            {form.lat && form.lng && (
                                <button type="button" onClick={abrirGoogleMaps} style={styles.botonGoogleMaps}>
                                    Ver en Google Maps
                                </button>
                            )}
                        </div>
                    )}
                </div>

                <div style={styles.formGrid}>
                    <div><label style={styles.label}>FECHA</label><input type="text" value={fechaActual} disabled style={{ ...styles.input, background: C.beigeLight }} /></div>
                    <div><label style={styles.label}>TELEFONO</label><input name="telefono" value={form.telefono} onChange={handleChange} style={styles.input} required /></div>
                </div>

                <div><label style={styles.label}>DESCRIPCION</label><textarea name="descripcion" value={form.descripcion} onChange={handleChange} rows={3} style={styles.input} /></div>

                <button type="submit" style={styles.botonPrimario} disabled={enviando}>
                    {enviando ? "Guardando..." : "Publicar reporte"}
                </button>
            </form>
        </div>
    )
}

// ── FORMULARIO POSIBLE PERDIDA ─────────────────────────────
function FormPosiblePerdida({ onPublicar, onMostrarAlerta }) {
    const [form, setForm] = useState({ raza: "", color: "", lugar: "", direccionCompleta: "", lat: "", lng: "", telefono: "", descripcion: "" })
    const [colorOtro, setColorOtro] = useState("")
    const [fotos, setFotos] = useState([])
    const [usandoGPS, setUsandoGPS] = useState(false)
    const [enviando, setEnviando] = useState(false)

    const fechaActual = new Date().toLocaleDateString("es-PE")

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const obtenerUbicacionGPS = () => {
        setUsandoGPS(true)
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude
                    const lng = position.coords.longitude
                    try {
                        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`)
                        const data = await response.json()
                        const direccion = data.display_name || ""
                        const calle = data.address?.road || ""
                        const numero = data.address?.house_number || ""
                        const ciudad = data.address?.city || "Puno"
                        const direccionCompleta = calle ? `${calle} ${numero}, ${ciudad}` : direccion.split(",")[0]
                        setForm(prev => ({
                            ...prev,
                            lugar: calle ? `${calle}, ${ciudad}` : ciudad,
                            direccionCompleta: direccionCompleta,
                            lat: lat,
                            lng: lng
                        }))
                    } catch {
                        setForm(prev => ({
                            ...prev,
                            lugar: `Coordenadas: ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
                            direccionCompleta: `Ubicación GPS: ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
                            lat: lat,
                            lng: lng
                        }))
                    }
                    setUsandoGPS(false)
                },
                () => { alert("Error"); setUsandoGPS(false) }
            )
        } else { alert("GPS no soportado"); setUsandoGPS(false) }
    }

    const abrirGoogleMaps = () => {
        if (form.lat && form.lng) {
            window.open(`https://www.google.com/maps?q=${form.lat},${form.lng}`, '_blank')
        } else {
            alert("Primero obtén la ubicación con GPS")
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setEnviando(true)
        const colorFinal = form.color === "Otro" ? colorOtro : form.color
        onPublicar({
            ...form,
            color: colorFinal,
            nombre: "Mascota en avistamiento",
            tipo: "posible_perdido",
            fotos: fotos,
            estado: "posible_perdido",
            comentarios: [],
            usuarioId: USUARIO_ACTUAL.id
        }, false, true)
        setTimeout(() => {
            onMostrarAlerta("¡Reporte de mascota posiblemente perdida guardado con éxito!", "success")
            setEnviando(false)
            setForm({ raza: "", color: "", lugar: "", direccionCompleta: "", lat: "", lng: "", telefono: "", descripcion: "" })
            setColorOtro("")
            setFotos([])
        }, 500)
    }

    return (
        <div style={styles.formContainer}>
            <TarjetaExplicativa
                titulo="¿Qué es Reportar mascota posiblemente perdida?"
                descripcion="Usa esta opción cuando veas una mascota sola en la calle que parece estar perdida. Tu reporte ayudará a que su dueño pueda encontrarla más rápido. Incluye fotos y ubicación para mayor precisión."
                icono="🔍"
                color={C.teal}
            />
            <form onSubmit={handleSubmit}>
                <div style={styles.formSection}>
                    <label style={styles.label}>FOTOS (Maximo 3)</label>
                    <MultiFotoUploader fotos={fotos} onFotosChange={setFotos} maxFotos={3} />
                </div>

                <div style={styles.formGrid}>
                    <div><label style={styles.label}>RAZA (si la conoces)</label><select name="raza" value={form.raza} onChange={handleChange} style={styles.input}><option value="">No lo sé</option>{RAZAS.map(r => <option key={r}>{r}</option>)}</select></div>
                    <div><label style={styles.label}>COLOR/SEÑAS</label><SelectorColor value={form.color} otroValor={colorOtro} onChange={(val) => setForm({ ...form, color: val })} onOtroChange={setColorOtro} /></div>
                </div>

                <div style={styles.formSection}>
                    <label style={styles.label}>UBICACION</label>
                    <div style={styles.gpsContainer}>
                        <BuscadorCalles
                            value={form.lugar}
                            onChange={(val) => setForm({ ...form, lugar: val, direccionCompleta: val })}
                            placeholder="Buscar calle en Puno..."
                        />
                        <button type="button" onClick={obtenerUbicacionGPS} style={styles.botonGPS}>
                            {usandoGPS ? "Buscando..." : "GPS"}
                        </button>
                    </div>
                    {form.direccionCompleta && (
                        <div style={styles.direccionInfo}>
                            <span>Dirección: {form.direccionCompleta}</span>
                            {form.lat && form.lng && (
                                <button type="button" onClick={abrirGoogleMaps} style={styles.botonGoogleMaps}>
                                    Ver en Google Maps
                                </button>
                            )}
                        </div>
                    )}
                </div>

                <div style={styles.formGrid}>
                    <div><label style={styles.label}>FECHA</label><input type="text" value={fechaActual} disabled style={{ ...styles.input, background: C.beigeLight }} /></div>
                    <div><label style={styles.label}>TELEFONO</label><input name="telefono" value={form.telefono} onChange={handleChange} style={styles.input} /></div>
                </div>

                <div><label style={styles.label}>DESCRIPCION</label><textarea name="descripcion" value={form.descripcion} onChange={handleChange} rows={3} style={styles.input} placeholder="Describe donde viste a la mascota, su comportamiento, hacia donde iba..." /></div>

                <button type="submit" style={styles.botonPrimario} disabled={enviando}>
                    {enviando ? "Guardando..." : "Publicar reporte"}
                </button>
            </form>
        </div>
    )
}

// ── MODAL DE MAPA ──────────────────────────────────────────
function ModalMapa({ reporte, onCerrar }) {
    if (!reporte) return null

    const abrirGoogleMaps = () => {
        if (reporte.lat && reporte.lng) {
            window.open(`https://www.google.com/maps?q=${reporte.lat},${reporte.lng}`, '_blank')
        } else {
            window.open(`https://www.google.com/maps/search/${encodeURIComponent(reporte.direccionCompleta || reporte.lugar)}`, '_blank')
        }
    }

    const { MapContainer, TileLayer, Marker, Popup } = require('react-leaflet')
    const L = require('leaflet')

    delete L.Icon.Default.prototype._getIconUrl
    L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    })

    return (
        <div style={styles.modalOverlay} onClick={onCerrar}>
            <div style={styles.modalMapa} onClick={e => e.stopPropagation()}>
                <div style={styles.modalHeader}>
                    <h3 style={styles.modalTitle}>Ubicación de {reporte.nombre}</h3>
                    <button onClick={onCerrar} style={styles.closeButton}>×</button>
                </div>
                <div style={styles.mapaContainer}>
                    <MapContainer center={[reporte.lat || -15.8402, reporte.lng || -70.0219]} zoom={15} style={styles.mapa}>
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        <Marker position={[reporte.lat || -15.8402, reporte.lng || -70.0219]}>
                            <Popup>
                                <div>
                                    <strong>{reporte.nombre}</strong><br />
                                    {reporte.raza}<br />
                                    {reporte.direccionCompleta || reporte.lugar}
                                </div>
                            </Popup>
                        </Marker>
                    </MapContainer>
                </div>
                <div style={styles.mapaFooter}>
                    <p><strong>Dirección:</strong> {reporte.direccionCompleta || reporte.lugar}</p>
                    <div style={styles.botoneraMapa}>
                        <button onClick={abrirGoogleMaps} style={styles.botonGoogleMapsGrande}>
                            Abrir en Google Maps
                        </button>
                        <button onClick={onCerrar} style={styles.botonCerrarMapa}>
                            Cerrar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

// ── ESTILOS GLOBALES CON ANIMACIONES ───────────────────────
const styles = {
    container: { minHeight: "100vh", background: C.beigeLight, padding: 24 },
    innerContainer: { maxWidth: 1100, margin: "0 auto" },

    header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 16 },
    headerTitle: { background: C.white, borderRadius: 28, padding: "20px 28px", border: `1px solid ${C.beige}`, transition: "all 0.3s ease" },
    logo: { color: C.teal, fontSize: 28, margin: 0, fontFamily: "'Fredoka One', cursive" },
    subtitle: { color: C.muted, marginTop: 4, fontSize: 12 },
    botonesHeader: { display: "flex", gap: 14 },
    btnPerdida: { padding: "14px 28px", borderRadius: 40, border: "none", background: C.orange, color: "white", fontWeight: "bold", fontSize: 14, cursor: "pointer", transition: "all 0.3s ease", boxShadow: "0 4px 12px rgba(224,123,39,0.3)" },
    btnPosible: { padding: "14px 28px", borderRadius: 40, border: "none", background: C.teal, color: "white", fontWeight: "bold", fontSize: 14, cursor: "pointer", transition: "all 0.3s ease", boxShadow: "0 4px 12px rgba(26,122,122,0.3)" },

    tabsContainer: { display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" },
    tab: (isActive) => ({ padding: "12px 24px", borderRadius: 40, border: "none", fontFamily: "inherit", fontWeight: 700, fontSize: 14, cursor: "pointer", background: isActive ? C.teal : C.white, color: isActive ? "white" : C.teal, transition: "all 0.3s ease" }),
    tabBadge: (isActive) => ({ marginLeft: 8, background: isActive ? "rgba(255,255,255,0.3)" : C.orangeLight, padding: "2px 8px", borderRadius: 20, fontSize: 12 }),

    tarjetaExplicativa: { display: "flex", alignItems: "center", gap: 16, background: C.white, borderRadius: 16, padding: 16, marginBottom: 24, border: `1px solid ${C.beige}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" },
    tarjetaIcono: { width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 },
    tarjetaContenido: { flex: 1 },
    tarjetaTitulo: { margin: 0, fontSize: 14, fontWeight: 800, marginBottom: 4 },
    tarjetaDescripcion: { margin: 0, fontSize: 12, color: C.muted, lineHeight: 1.5 },

    statsGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 },
    statCard: { background: C.white, borderRadius: 20, padding: 20, textAlign: "center", border: `1px solid ${C.beige}`, transition: "all 0.3s ease" },
    statNumber: (color) => ({ fontSize: 36, fontWeight: "bold", color }),
    statLabel: { fontSize: 13, color: C.muted },

    reportCard: { background: C.white, borderRadius: 24, padding: 20, marginBottom: 16, display: "flex", gap: 18, alignItems: "flex-start", border: `1px solid ${C.beige}`, transition: "all 0.3s ease" },
    reportImage: { width: 90, height: 90, borderRadius: 18, objectFit: "cover", flexShrink: 0, border: `3px solid ${C.teal}` },
    reportInfo: { flex: 1 },
    reportHeader: { display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" },
    reportName: { fontWeight: 800, fontSize: 18, color: C.teal },
    tipoBadge: (tipo) => ({ fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 20, background: TIPO_CONFIG[tipo]?.bg || C.orangeLight, color: TIPO_CONFIG[tipo]?.color || C.orange }),
    estadoBadge: (estado) => ({ fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 20, background: ESTADO_STYLE[estado]?.bg || C.beigeLight, color: ESTADO_STYLE[estado]?.color || C.muted }),
    reportDetails: { fontSize: 13, color: C.muted, marginBottom: 8 },
    expiradoBox: { marginTop: 8, fontSize: 12, color: C.orange, background: C.orangeLight, padding: "6px 12px", borderRadius: 10 },

    botonesReporte: { display: "flex", flexDirection: "column", gap: 10, flexShrink: 0 },
    btnSmall: { padding: "10px 16px", background: C.orangeLight, color: C.teal, border: "none", borderRadius: 12, fontWeight: "bold", cursor: "pointer", fontSize: 12, transition: "all 0.2s ease" },
    btnSmallTeal: { padding: "10px 16px", background: C.teal, color: "white", border: "none", borderRadius: 12, fontWeight: "bold", cursor: "pointer", fontSize: 12, transition: "all 0.2s ease" },
    btnSmallSuccess: { padding: "10px 16px", background: C.success, color: "white", border: "none", borderRadius: 12, fontWeight: "bold", cursor: "pointer", fontSize: 12, transition: "all 0.2s ease" },

    formContainer: { background: C.white, borderRadius: 28, padding: 28, border: `1px solid ${C.beige}` },
    formTitle: { color: C.teal, marginBottom: 20, fontSize: 24 },
    formSection: { marginBottom: 20 },
    formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15, marginBottom: 15 },

    input: { width: "100%", padding: "10px 14px", borderRadius: 12, border: `1.5px solid ${C.beige}`, background: C.white, fontSize: 13, fontWeight: 500, boxSizing: "border-box", transition: "all 0.2s ease" },
    label: { fontSize: 11, fontWeight: 800, color: C.teal, textTransform: "uppercase", letterSpacing: "0.5px", display: "block", marginBottom: 6 },

    botonPrimario: { width: "100%", padding: 14, background: C.teal, color: "white", border: "none", borderRadius: 16, fontWeight: "bold", fontSize: 15, cursor: "pointer", transition: "all 0.3s ease" },
    botonSecundario: { padding: "10px 20px", background: C.orangeLight, color: C.teal, border: "none", borderRadius: 12, fontWeight: "bold", cursor: "pointer", transition: "all 0.2s ease" },
    botonSecundarioDetalle: { flex: 1, padding: 12, borderRadius: 16, border: "none", background: C.orange, color: "white", fontWeight: "bold", cursor: "pointer", transition: "all 0.2s ease" },
    botonTerciario: { flex: 1, padding: 12, borderRadius: 16, border: "none", background: C.teal, color: "white", fontWeight: "bold", cursor: "pointer", transition: "all 0.2s ease" },
    botonRestaurar: { flex: 1, padding: 12, borderRadius: 16, border: "none", background: C.teal, color: "white", fontWeight: "bold", cursor: "pointer", transition: "all 0.2s ease" },
    botonGPS: { padding: "10px 16px", background: C.orangeLight, color: C.teal, border: "none", borderRadius: 12, fontWeight: "bold", cursor: "pointer", fontSize: 12, transition: "all 0.2s ease" },
    botonGoogleMaps: { padding: "6px 12px", background: "#4285F4", color: "white", border: "none", borderRadius: 8, fontSize: 11, cursor: "pointer", transition: "all 0.2s ease" },
    botonGoogleMapsGrande: { padding: "10px 20px", background: "#4285F4", color: "white", border: "none", borderRadius: 12, fontWeight: "bold", cursor: "pointer", transition: "all 0.2s ease" },
    botonCerrarMapa: { padding: "10px 20px", background: C.beigeLight, color: C.teal, border: "none", borderRadius: 12, fontWeight: "bold", cursor: "pointer", transition: "all 0.2s ease" },

    gpsContainer: { display: "flex", gap: 10, marginBottom: 8 },
    direccionInfo: { marginTop: 8, padding: 8, background: C.beigeLight, borderRadius: 10, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 },

    botoneraFotos: { display: "flex", gap: 12, marginBottom: 12 },
    galeriaFotos: { display: "flex", gap: 12, flexWrap: "wrap" },
    galeriaFotosDetalle: { display: "flex", gap: 10, overflowX: "auto", marginBottom: 20, paddingBottom: 10 },
    fotoContainer: { position: "relative" },
    fotoPreview: { width: 100, height: 100, objectFit: "cover", borderRadius: 12, border: `2px solid ${C.teal}` },
    fotoDetalle: { width: 120, height: 120, borderRadius: 16, objectFit: "cover", border: `2px solid ${C.teal}`, flexShrink: 0 },
    eliminarFotoBtn: { position: "absolute", top: -8, right: -8, width: 24, height: 24, borderRadius: "50%", background: C.orange, color: "white", border: "none", cursor: "pointer", fontSize: 14 },
    contadorFotos: { fontSize: 11, color: C.muted, marginTop: 8 },

    modalOverlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 },
    modalContainer: { background: C.white, borderRadius: 24, maxWidth: 500, width: "100%", maxHeight: "80vh", display: "flex", flexDirection: "column", overflow: "hidden" },
    modalGrande: { background: C.white, borderRadius: 28, maxWidth: 550, width: "100%", maxHeight: "90vh", overflow: "auto", padding: 24 },
    modalMapa: { background: C.white, borderRadius: 24, width: "90%", maxWidth: 800, overflow: "hidden" },
    modalHeader: { padding: 20, borderBottom: `1px solid ${C.beige}`, background: C.teal, color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" },
    modalTitle: { margin: 0, fontSize: 18 },
    closeButton: { background: "none", border: "none", fontSize: 28, cursor: "pointer", color: "white" },

    comentariosLista: { flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 16, background: C.beigeLight },
    comentarioItem: { display: "flex", gap: 12, alignItems: "flex-start" },
    comentarioBurbuja: { flex: 1, background: C.white, padding: 12, borderRadius: 16, border: `1px solid ${C.beige}` },
    comentarioHeader: { display: "flex", justifyContent: "space-between", marginBottom: 6 },
    comentarioTexto: { margin: 0, fontSize: 14, color: C.text },
    comentarioFooter: { padding: 20, borderTop: `1px solid ${C.beige}`, background: C.white },
    usuarioInfo: { display: "flex", gap: 12, alignItems: "center", marginBottom: 12 },
    avatar: { width: 40, height: 40, borderRadius: "50%", objectFit: "cover" },
    avatarSmall: { width: 36, height: 36, borderRadius: "50%" },
    inputGroup: { display: "flex", gap: 10 },
    inputComentario: { flex: 1, padding: "10px 14px", borderRadius: 12, border: `1.5px solid ${C.beige}`, fontSize: 13 },
    enviarButton: { padding: "10px 24px", background: C.teal, color: "white", border: "none", borderRadius: 12, cursor: "pointer", fontWeight: "bold" },

    mapaContainer: { height: 400 },
    mapa: { height: "100%", width: "100%" },
    mapaFooter: { padding: 16, background: C.beigeLight },
    botoneraMapa: { display: "flex", gap: 12, marginTop: 12 },

    detallesGrid: { display: "flex", flexDirection: "column", gap: 14 },
    valor: { fontSize: 15, fontWeight: 600 },
    valorUbicacion: { fontSize: 14, fontWeight: 600 },
    descripcionBox: { background: C.beigeLight, padding: 12, borderRadius: 16 },
    ubicacionBox: { background: C.orangeLight, padding: 12, borderRadius: 16 },
    editSection: { marginBottom: 20 },
    fotoSection: { marginBottom: 20 },
    botoneraDetalle: { display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" },

    barraDiasContainer: { marginTop: 8 },
    barraDiasLabels: { display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 600, marginBottom: 4, color: C.muted },
    barraDiasFondo: { height: 6, background: C.beige, borderRadius: 3, overflow: "hidden" },
    barraDiasProgreso: { height: "100%", borderRadius: 3, transition: "width 0.3s ease" },

    sugerenciasLista: { position: "absolute", top: "100%", left: 0, right: 0, background: C.white, border: `1px solid ${C.beige}`, borderRadius: 12, marginTop: 4, maxHeight: 200, overflowY: "auto", zIndex: 10, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" },
    sugerenciaItem: { padding: "10px 12px", cursor: "pointer", borderBottom: `1px solid ${C.beige}`, fontSize: 13 },

    vacioContainer: { textAlign: "center", color: C.muted, padding: 40, background: C.white, borderRadius: 16 },
}

// ── COMPONENTE PRINCIPAL ───────────────────────────────────
export default function Reportes() {
    const [tab, setTab] = useState("misReportes")
    const [reportes, setReportes] = useState(REPORTES_INICIALES)
    const [modalData, setModalData] = useState(null)
    const [detalleReporte, setDetalleReporte] = useState(null)
    const [comentariosReporte, setComentariosReporte] = useState(null)
    const [mostrarMapa, setMostrarMapa] = useState(false)
    const [reporteParaMapa, setReporteParaMapa] = useState(null)
    const [alerta, setAlerta] = useState(null)

    const mostrarAlerta = (mensaje, tipo) => {
        setAlerta({ mensaje, tipo })
    }

    const actualizarDiasActivos = useCallback(() => {
        setReportes(prev => prev.map(r => {
            if (r.estado === "activo" && r.activoParaTodos) {
                const fechaReporte = r.fecha.split('/').reverse().join('-')
                const diffDays = Math.min(Math.ceil(Math.abs(new Date() - new Date(fechaReporte)) / (1000 * 60 * 60 * 24)), 30)
                if (diffDays >= 30) return { ...r, activoParaTodos: false, diasActivo: diffDays }
                return { ...r, diasActivo: diffDays }
            }
            return r
        }))
    }, [])

    useEffect(() => {
        actualizarDiasActivos()
        const interval = setInterval(actualizarDiasActivos, 86400000)
        return () => clearInterval(interval)
    }, [actualizarDiasActivos])

    const publicar = (reporte, abrirCartel = false, irMapa = false) => {
        const nuevo = {
            id: Date.now(),
            nombre: reporte.nombre || "Sin nombre",
            raza: reporte.raza || "—",
            color: reporte.color || "—",
            lugar: reporte.lugar || "Puno",
            direccionCompleta: reporte.direccionCompleta || reporte.lugar,
            lat: reporte.lat || -15.8402,
            lng: reporte.lng || -70.0219,
            fecha: new Date().toLocaleDateString("es-PE"),
            telefono: reporte.telefono || "—",
            estado: reporte.estado || "activo",
            diasActivo: 0,
            fotos: reporte.fotos || [FOTOS_PERROS[0]],
            descripcion: reporte.descripcion || "",
            activoParaTodos: true,
            comentarios: [],
            tipo: reporte.tipo || "perdido",
            usuarioId: USUARIO_ACTUAL.id,
        }
        setReportes(prev => [nuevo, ...prev])

        if (irMapa) {
            setReporteParaMapa(nuevo)
            setMostrarMapa(true)
        }
        setTab("misReportes")
    }

    const reportarAvistamiento = (id) => {
        alert("Gracias por reportar! Se notificará al dueño de esta mascota.")
    }

    const marcarEncontrado = (id) => setReportes(prev => prev.map(r => r.id === id ? { ...r, estado: "resuelto", activoParaTodos: false } : r))
    const restaurarPublicacion = (id) => setReportes(prev => prev.map(r => r.id === id ? { ...r, activoParaTodos: true, diasActivo: 0, estado: "activo", fecha: new Date().toLocaleDateString("es-PE") } : r))
    const editarReporte = (reporteEditado) => setReportes(prev => prev.map(r => r.id === reporteEditado.id ? reporteEditado : r))
    const agregarComentario = (id, comentario) => setReportes(prev => prev.map(r => r.id === id ? { ...r, comentarios: [...(r.comentarios || []), comentario] } : r))

    // Todos los reportes de perdidos (de cualquier usuario) para reportes generales
    const reportesPerdidasGenerales = [...reportes]
        .filter(r => r.tipo === "perdido" && r.activoParaTodos === true && r.estado !== "resuelto")
        .sort((a, b) => {
            const fechaA = a.fecha.split('/').reverse().join('-')
            const fechaB = b.fecha.split('/').reverse().join('-')
            return new Date(fechaB) - new Date(fechaA)
        })

    const posiblesPerdidas = reportes.filter(r => r.estado === "posible_perdido" && r.tipo === "posible_perdido")
    const mascotasEncontradas = reportes.filter(r => r.estado === "resuelto")
    const misReportes = [...reportes].sort((a, b) => {
        const fechaA = a.fecha.split('/').reverse().join('-')
        const fechaB = b.fecha.split('/').reverse().join('-')
        return new Date(fechaB) - new Date(fechaA)
    })

    return (
        <div style={styles.container}>
            <style>{`
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.02); }
                    100% { transform: scale(1); }
                }
                button:hover {
                    transform: translateY(-2px);
                }
                .report-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 8px 25px rgba(0,0,0,0.1);
                }
            `}</style>
            <div style={styles.innerContainer}>
                {/* HEADER */}
                <div style={styles.header}>
                    <div style={styles.headerTitle}>
                        <h1 style={styles.logo}>Paw Finder - Puno</h1>
                        <p style={styles.subtitle}>Sistema de reporte de mascotas perdidas y encontradas</p>
                    </div>
                    <div style={styles.botonesHeader}>
                        <button onClick={() => setTab("perdida")} style={styles.btnPerdida}>
                            Reportar mascota perdida
                        </button>
                        <button onClick={() => setTab("posiblePerdida")} style={styles.btnPosible}>
                            Reportar mascota posiblemente perdida
                        </button>
                    </div>
                </div>

                {/* TABS */}
                <div style={styles.tabsContainer}>
                    {[
                        ["misReportes", "Mis reportes", misReportes.length],
                        ["reportesGenerales", "Reportes de perdidas generales", reportesPerdidasGenerales.length],
                        ["posiblesPerdidas", "Mascotas posiblemente perdidas", posiblesPerdidas.length],
                        ["mascotasEncontradas", "Mascotas encontradas", mascotasEncontradas.length],
                    ].map(([id, label, count]) => (
                        <button key={id} onClick={() => setTab(id)} style={styles.tab(tab === id)}>
                            {label} {count > 0 && <span style={styles.tabBadge(tab === id)}>{count}</span>}
                        </button>
                    ))}
                </div>

                {/* Mis reportes */}
                {tab === "misReportes" && (
                    <div>
                        <div style={styles.statsGrid}>
                            {[
                                [misReportes.filter(r => r.estado === "activo").length, "Mascotas perdidas", C.orange],
                                [misReportes.filter(r => r.estado === "posible_perdido").length, "Posiblemente perdidas", "#FEA02F"],
                                [misReportes.filter(r => r.estado === "resuelto").length, "Encontradas", C.teal],
                            ].map(([num, label, color]) => (
                                <div key={label} style={styles.statCard}>
                                    <div style={styles.statNumber(color)}>{num}</div>
                                    <div style={styles.statLabel}>{label}</div>
                                </div>
                            ))}
                        </div>

                        {misReportes.map(r => {
                            const colorMostrar = r.color === "Otro" && r.colorOtro ? r.colorOtro : r.color
                            const esMiReporte = r.usuarioId === USUARIO_ACTUAL.id
                            return (
                                <div key={r.id} className="report-card" style={styles.reportCard}>
                                    <img src={r.fotos?.[0] || r.foto} alt={r.nombre} style={styles.reportImage} />
                                    <div style={styles.reportInfo}>
                                        <div style={styles.reportHeader}>
                                            <span style={styles.reportName}>{r.nombre}</span>
                                            <span style={styles.tipoBadge(r.tipo)}>{TIPO_CONFIG[r.tipo]?.label}</span>
                                            <span style={styles.estadoBadge(r.estado)}>{ESTADO_STYLE[r.estado]?.label}</span>
                                        </div>
                                        <div style={styles.reportDetails}>{r.raza} · {colorMostrar} · {r.lugar} · {r.fecha}</div>
                                        {r.estado !== "resuelto" && <BarraDias dias={r.diasActivo} />}
                                        {!r.activoParaTodos && r.diasActivo >= 30 && <div style={styles.expiradoBox}>Publicacion expirada - Usa "Restaurar"</div>}
                                    </div>
                                    <div style={styles.botonesReporte}>
                                        <button onClick={() => setDetalleReporte(r)} style={styles.btnSmall}>Ver detalles</button>
                                        {r.estado !== "resuelto" && r.tipo === "perdido" && esMiReporte && (
                                            <button onClick={() => marcarEncontrado(r.id)} style={styles.btnSmallTeal}>Ya lo encontre</button>
                                        )}
                                        {r.tipo === "perdido" && (
                                            <button onClick={() => setModalData(r)} style={styles.btnSmall}>Cartel</button>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

                {/* Reportes de perdidas generales - TODOS los reportes de perdidos */}
                {tab === "reportesGenerales" && (
                    <div>
                        <TarjetaExplicativa
                            titulo="¿Qué son los reportes de perdidas generales?"
                            descripcion="Aquí encontrarás todas las mascotas que han sido reportadas como perdidas por la comunidad. Si ves a alguna de estas mascotas, puedes reportar su avistamiento usando el boton 'Vi esta mascota'."
                            icono="📍"
                            color={C.teal}
                        />
                        {reportesPerdidasGenerales.length === 0 && (
                            <div style={styles.vacioContainer}>No hay reportes de mascotas perdidas activos</div>
                        )}
                        {reportesPerdidasGenerales.map(r => {
                            const colorMostrar = r.color === "Otro" && r.colorOtro ? r.colorOtro : r.color
                            const esMiReporte = r.usuarioId === USUARIO_ACTUAL.id
                            return (
                                <div key={r.id} className="report-card" style={styles.reportCard}>
                                    <img src={r.fotos?.[0] || r.foto} alt={r.nombre} style={styles.reportImage} />
                                    <div style={styles.reportInfo}>
                                        <div style={styles.reportHeader}>
                                            <span style={styles.reportName}>{r.nombre}</span>
                                            <span style={styles.tipoBadge("perdido")}>Perdido</span>
                                        </div>
                                        <div style={styles.reportDetails}>{r.raza} · {colorMostrar} · {r.lugar} · {r.fecha}</div>
                                        <BarraDias dias={r.diasActivo} />
                                    </div>
                                    <div style={styles.botonesReporte}>
                                        <button onClick={() => setReporteParaMapa(r)} style={styles.btnSmall}>Ver en mapa</button>
                                        <button onClick={() => reportarAvistamiento(r.id)} style={styles.btnSmallSuccess}>Vi esta mascota</button>
                                        {esMiReporte && (
                                            <button onClick={() => marcarEncontrado(r.id)} style={styles.btnSmallTeal}>Ya lo encontre</button>
                                        )}
                                        <button onClick={() => setModalData(r)} style={styles.btnSmall}>Cartel</button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

                {/* Mascotas posiblemente perdidas */}
                {tab === "posiblesPerdidas" && (
                    <div>
                        <TarjetaExplicativa
                            titulo="¿Qué son las mascotas posiblemente perdidas?"
                            descripcion="Aquí encontrarás reportes de mascotas que han sido vistas solas en la calle y podrían estar perdidas. Tu puedes ayudar comentando si has visto a estas mascotas o compartiendo información útil para encontrarlas."
                            icono="🔍"
                            color="#FEA02F"
                        />
                        {posiblesPerdidas.length === 0 && (
                            <div style={styles.vacioContainer}>No hay reportes de mascotas posiblemente perdidas</div>
                        )}
                        {posiblesPerdidas.map(r => {
                            const colorMostrar = r.color === "Otro" && r.colorOtro ? r.colorOtro : r.color
                            return (
                                <div key={r.id} className="report-card" style={styles.reportCard}>
                                    <img src={r.fotos?.[0] || r.foto} alt="Mascota" style={styles.reportImage} />
                                    <div style={styles.reportInfo}>
                                        <div style={styles.reportHeader}>
                                            <span style={styles.reportName}>Mascota en avistamiento</span>
                                            <span style={styles.tipoBadge("posible_perdido")}>Posiblemente Perdido</span>
                                        </div>
                                        <div style={styles.reportDetails}>{r.raza} · {colorMostrar} · {r.lugar} · {r.fecha}</div>
                                        <div style={styles.descripcionBox}>{r.descripcion}</div>
                                    </div>
                                    <div style={styles.botonesReporte}>
                                        <button onClick={() => setReporteParaMapa(r)} style={styles.btnSmall}>Ver en mapa</button>
                                        <button onClick={() => setComentariosReporte(r)} style={styles.btnSmall}>Comentarios {r.comentarios?.length || 0}</button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

                {/* Mascotas encontradas */}
                {tab === "mascotasEncontradas" && (
                    <div>
                        <TarjetaExplicativa
                            titulo="¿Qué son las mascotas encontradas?"
                            descripcion="Aquí encontrarás las mascotas que ya fueron encontradas y reunidas con sus dueños. Cada historia de éxito es una muestra de la solidaridad de nuestra comunidad."
                            icono="✅"
                            color={C.success}
                        />
                        {mascotasEncontradas.length === 0 && (
                            <div style={styles.vacioContainer}>No hay mascotas encontradas registradas</div>
                        )}
                        {mascotasEncontradas.map(r => {
                            const colorMostrar = r.color === "Otro" && r.colorOtro ? r.colorOtro : r.color
                            return (
                                <div key={r.id} className="report-card" style={styles.reportCard}>
                                    <img src={r.fotos?.[0] || r.foto} alt={r.nombre} style={styles.reportImage} />
                                    <div style={styles.reportInfo}>
                                        <div style={styles.reportHeader}>
                                            <span style={styles.reportName}>{r.nombre}</span>
                                            <span style={styles.tipoBadge("encontrado")}>Encontrado</span>
                                        </div>
                                        <div style={styles.reportDetails}>{r.raza} · {colorMostrar} · {r.lugar} · {r.fecha}</div>
                                    </div>
                                    <div style={styles.botonesReporte}>
                                        <button onClick={() => setReporteParaMapa(r)} style={styles.btnSmall}>Ver en mapa</button>
                                        <button onClick={() => setModalData(r)} style={styles.btnSmall}>Cartel</button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

                {/* Formularios */}
                {tab === "perdida" && <FormPerdida onPublicar={publicar} onMostrarAlerta={mostrarAlerta} />}
                {tab === "posiblePerdida" && <FormPosiblePerdida onPublicar={publicar} onMostrarAlerta={mostrarAlerta} />}
            </div>

            {modalData && modalData.tipo === "perdido" && <ModalCartel datos={modalData} onCerrar={() => setModalData(null)} />}
            {detalleReporte && <ModalDetalle reporte={detalleReporte} onCerrar={() => setDetalleReporte(null)} onEditar={editarReporte} onRestaurar={restaurarPublicacion} onVerMapa={(r) => { setReporteParaMapa(r); setMostrarMapa(true) }} />}
            {comentariosReporte && <ComentariosModal reporte={comentariosReporte} onCerrar={() => setComentariosReporte(null)} onAgregarComentario={agregarComentario} />}
            {mostrarMapa && reporteParaMapa && <ModalMapa reporte={reporteParaMapa} onCerrar={() => { setMostrarMapa(false); setReporteParaMapa(null) }} />}
            {alerta && <Alerta mensaje={alerta.mensaje} tipo={alerta.tipo} onCerrar={() => setAlerta(null)} />}
        </div>
    )
}