import { useState, useEffect } from 'react'

export default function Campanas() {
    const paleta = {
        primario: "#DD6600",
        secundario: "#FEA02F",
        fondoGeneral: "#EAD9C7",
        fondoEstadisticas: "#EAD9C7",
        fondoLista: "#FEA02F",
        tarjetaBlanca: "#FFFFFF",
        borde: "#007A7B",
        textoPrincipal: "#003F5A",
        textoSecundario: "#6b5b3e",
        exito: "#007A7B",
        info: "#FEA02F",
        mapa: "#007A7B",
        warning: "#DD6600",
        acento: "#FEA02F"
    }

    const STORAGE_KEY = 'campanas_app'
    const LIKES_KEY = 'campanas_likes_usuario'

    const [likesUsuario, setLikesUsuario] = useState(() => {
        const guardados = localStorage.getItem(LIKES_KEY)
        if (guardados) {
            try { return new Set(JSON.parse(guardados)) }
            catch (e) { return new Set() }
        }
        return new Set()
    })

    const [campanas, setCampanas] = useState(() => {
        const guardadas = localStorage.getItem(STORAGE_KEY)
        if (guardadas) {
            try { return JSON.parse(guardadas) }
            catch (e) { return [] }
        }
        return []
    })

    const archivarCampanasVencidas = () => {
        const hoy = new Date()
        hoy.setHours(0, 0, 0, 0)
        const campanasActualizadas = campanas.map(campana => {
            if (campana.fecha_fin && !campana.archivada) {
                const fechaFin = new Date(campana.fecha_fin)
                fechaFin.setHours(0, 0, 0, 0)
                if (fechaFin < hoy) return { ...campana, archivada: true }
            }
            return campana
        })
        if (JSON.stringify(campanasActualizadas) !== JSON.stringify(campanas)) {
            setCampanas(campanasActualizadas)
        }
    }

    useEffect(() => { archivarCampanasVencidas() }, [campanas])

    useEffect(() => {
        try {
            const datos = JSON.stringify(campanas)
            if (datos.length > 4.5 * 1024 * 1024) {
                alert('Las imágenes son muy grandes. Considere usar imágenes más pequeñas.')
            }
            localStorage.setItem(STORAGE_KEY, datos)
        } catch (error) {
            alert('No se pudo guardar. El espacio de almacenamiento está lleno.')
        }
    }, [campanas])

    useEffect(() => {
        localStorage.setItem(LIKES_KEY, JSON.stringify([...likesUsuario]))
    }, [likesUsuario])

    // ── Estados UI ────────────────────────────────────────────
    const [modalNuevaCampana, setModalNuevaCampana] = useState(false)
    const [modalImagen, setModalImagen] = useState(false)
    const [imagenSeleccionada, setImagenSeleccionada] = useState(null)
    const [filtroTexto, setFiltroTexto] = useState('')
    const [comprimiendo, setComprimiendo] = useState(false)
    const [mostrarArchivadas, setMostrarArchivadas] = useState(false)
    const [animandoLike, setAnimandoLike] = useState(null)

    // ── Estados RUC ───────────────────────────────────────────
    const [verificandoRuc, setVerificandoRuc] = useState(false)
    const [datosRuc, setDatosRuc] = useState(null)
    const [errorRuc, setErrorRuc] = useState('')

    const [nuevaCampana, setNuevaCampana] = useState({
        nombre: '', zona: '', lugar: '', fecha_inicio: '', fecha_fin: '',
        ruc: '', descripcion: '', likes: 0,
        imagen: null, imagenPreview: null
    })

    // ── Verificar RUC ─────────────────────────────────────────
    const verificarRuc = async () => {
        if (!nuevaCampana.ruc || nuevaCampana.ruc.length !== 11) {
            setErrorRuc('El RUC debe tener 11 dígitos')
            return
        }
        setVerificandoRuc(true)
        setErrorRuc('')
        setDatosRuc(null)
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/ruc/${nuevaCampana.ruc}`)
            const data = await res.json()
            if (!res.ok) {
                setErrorRuc(data.error || 'RUC no encontrado')
            } else if (data.estado !== 'ACTIVO' || data.condicion !== 'HABIDO') {
                setErrorRuc(`RUC ${data.estado} / ${data.condicion} — no válido`)
            } else {
                setDatosRuc(data)
            }
        } catch {
            setErrorRuc('No se pudo conectar al servidor')
        } finally {
            setVerificandoRuc(false)
        }
    }

    // ── Comprimir imagen ──────────────────────────────────────
    const comprimirImagen = (base64, maxWidth = 800, calidad = 0.7) => {
        return new Promise((resolve) => {
            const img = new Image()
            img.onload = () => {
                const canvas = document.createElement('canvas')
                let width = img.width
                let height = img.height
                if (width > maxWidth) {
                    height = (height * maxWidth) / width
                    width = maxWidth
                }
                canvas.width = width
                canvas.height = height
                const ctx = canvas.getContext('2d')
                ctx.drawImage(img, 0, 0, width, height)
                resolve(canvas.toDataURL('image/jpeg', calidad))
            }
            img.src = base64
        })
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setNuevaCampana(prev => ({ ...prev, [name]: value }))
    }

    const handleImagenChange = async (e) => {
        const file = e.target.files[0]
        if (!file) return
        if (file.size > 2 * 1024 * 1024) {
            alert('La imagen es demasiado grande. Máximo 2MB.')
            return
        }
        setComprimiendo(true)
        const reader = new FileReader()
        reader.onloadend = async () => {
            try {
                const imagenComprimida = await comprimirImagen(reader.result, 800, 0.7)
                setNuevaCampana(prev => ({ ...prev, imagen: imagenComprimida, imagenPreview: imagenComprimida }))
            } catch (error) {
                setNuevaCampana(prev => ({ ...prev, imagen: reader.result, imagenPreview: reader.result }))
            } finally {
                setComprimiendo(false)
            }
        }
        reader.readAsDataURL(file)
    }

    // ── Like estilo TikTok ────────────────────────────────────
    const handleLike = (campanaId) => {
        const yaDioLike = likesUsuario.has(campanaId)
        setAnimandoLike(campanaId)
        setTimeout(() => setAnimandoLike(null), 300)
        if (yaDioLike) {
            setCampanas(prev => prev.map(c =>
                c.id === campanaId ? { ...c, likes: Math.max(0, (c.likes || 0) - 1) } : c
            ))
            setLikesUsuario(prev => {
                const nuevo = new Set(prev)
                nuevo.delete(campanaId)
                return nuevo
            })
        } else {
            setCampanas(prev => prev.map(c =>
                c.id === campanaId ? { ...c, likes: (c.likes || 0) + 1 } : c
            ))
            setLikesUsuario(prev => new Set([...prev, campanaId]))
        }
    }

    // ── Agregar campaña ───────────────────────────────────────
    const handleAgregarCampana = () => {
        if (!nuevaCampana.nombre || !nuevaCampana.zona || !nuevaCampana.lugar ||
            !nuevaCampana.fecha_inicio || !nuevaCampana.fecha_fin || !nuevaCampana.ruc) {
            alert('Por favor complete todos los campos obligatorios')
            return
        }
        if (!datosRuc) {
            alert('Debe verificar el RUC antes de guardar')
            return
        }

        const nuevaCampanaObj = {
            id: Date.now(),
            nombre: nuevaCampana.nombre,
            zona: nuevaCampana.zona,
            lugar: nuevaCampana.lugar,
            fecha_inicio: nuevaCampana.fecha_inicio,
            fecha_fin: nuevaCampana.fecha_fin,
            ruc: nuevaCampana.ruc,
            razonSocial: datosRuc.razonSocial,
            descripcion: nuevaCampana.descripcion || '',
            likes: 0,
            archivada: false,
            imagen: nuevaCampana.imagen,
        }

        setCampanas(prev => [...prev, nuevaCampanaObj])
        cerrarModal()
    }

    const cerrarModal = () => {
        setModalNuevaCampana(false)
        setDatosRuc(null)
        setErrorRuc('')
        setNuevaCampana({
            nombre: '', zona: '', lugar: '', fecha_inicio: '', fecha_fin: '',
            ruc: '', descripcion: '', likes: 0, imagen: null, imagenPreview: null
        })
    }

    // ── Helpers ───────────────────────────────────────────────
    const formatearFecha = (fecha) => {
        if (!fecha) return 'Fecha no definida'
        return new Date(fecha).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })
    }

    const obtenerEstado = (fecha_inicio, fecha_fin) => {
        const hoy = new Date()
        hoy.setHours(0, 0, 0, 0)
        const inicio = new Date(fecha_inicio)
        inicio.setHours(0, 0, 0, 0)
        const fin = new Date(fecha_fin)
        fin.setHours(0, 0, 0, 0)
        if (hoy < inicio) return "Próximamente"
        if (hoy >= inicio && hoy <= fin) return "En curso"
        return "Finalizada"
    }

    const campañasActivas = campanas.filter(c => !c.archivada &&
        (c.nombre.toLowerCase().includes(filtroTexto.toLowerCase()) ||
            c.zona.toLowerCase().includes(filtroTexto.toLowerCase())))

    const campañasArchivadas = campanas.filter(c => c.archivada &&
        (c.nombre.toLowerCase().includes(filtroTexto.toLowerCase()) ||
            c.zona.toLowerCase().includes(filtroTexto.toLowerCase())))

    const total = campanas.length
    const activas = campanas.filter(c => !c.archivada).length
    const archivadas = campanas.filter(c => c.archivada).length

    const abrirImagen = (img) => {
        if (img) { setImagenSeleccionada(img); setModalImagen(true) }
    }

    // ── Botón like TikTok ─────────────────────────────────────
    const TikTokLikeButton = ({ campanaId, likes, archivada }) => {
        const yaDioLike = likesUsuario.has(campanaId)
        const animando = animandoLike === campanaId
        return (
            <button
                onClick={() => !archivada && handleLike(campanaId)}
                disabled={archivada}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-all duration-200 ${archivada ? 'opacity-40 cursor-not-allowed' : 'hover:scale-110 active:scale-95'
                    } ${animando ? 'scale-125' : ''}`}
                style={{
                    backgroundColor: yaDioLike ? 'rgba(221, 102, 0, 0.1)' : paleta.fondoGeneral,
                    border: `1px solid ${yaDioLike ? paleta.primario : '#e2d3be'}`,
                }}
            >
                <span className={`text-lg transition-all duration-200 ${animando ? 'animate-bounce' : ''}`}>
                    {yaDioLike ? '❤️' : '🤍'}
                </span>
                <span className="text-sm font-bold" style={{ color: yaDioLike ? paleta.primario : paleta.textoSecundario }}>
                    {likes || 0}
                </span>
            </button>
        )
    }

    // ── Render ────────────────────────────────────────────────
    return (
        <div
            className="min-h-screen p-5 relative"
            style={{
                backgroundImage: "url('/fono.png')",
                backgroundSize: "contain",
                backgroundPosition: "center",
                backgroundAttachment: "fixed",
                backgroundColor: paleta.fondoGeneral
            }}
        >
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px]"></div>

            <div className="relative z-10 max-w-5xl mx-auto">

                {/* Estadísticas */}
                <div className="rounded-2xl p-4 mb-5 shadow-md border" style={{ backgroundColor: paleta.tarjetaBlanca, borderColor: paleta.borde }}>
                    <div className="grid grid-cols-3 gap-3 text-center">
                        <div>
                            <div className="text-2xl font-black" style={{ color: paleta.primario }}>{total}</div>
                            <div className="text-xs" style={{ color: paleta.textoSecundario }}>Total campañas</div>
                        </div>
                        <div>
                            <div className="text-2xl font-black" style={{ color: paleta.exito }}>{activas}</div>
                            <div className="text-xs" style={{ color: paleta.textoSecundario }}>Activas</div>
                        </div>
                        <div>
                            <div className="text-2xl font-black" style={{ color: paleta.info }}>{archivadas}</div>
                            <div className="text-xs" style={{ color: paleta.textoSecundario }}>Archivadas</div>
                        </div>
                    </div>
                </div>

                {/* Buscador y filtro */}
                <div className="mb-5 flex gap-2">
                    <input
                        type="text"
                        placeholder="Buscar por nombre o zona..."
                        value={filtroTexto}
                        onChange={(e) => setFiltroTexto(e.target.value)}
                        className="flex-1 p-3 rounded-xl border bg-white text-sm focus:outline-none focus:ring-2"
                        style={{ borderColor: paleta.borde }}
                    />
                    <button
                        onClick={() => setMostrarArchivadas(!mostrarArchivadas)}
                        className="px-4 rounded-xl text-sm font-black transition-colors"
                        style={{ backgroundColor: mostrarArchivadas ? paleta.primario : paleta.fondoGeneral, color: mostrarArchivadas ? "white" : paleta.textoPrincipal }}
                    >
                        {mostrarArchivadas ? "📂 Activas" : "📁 Archivadas"}
                    </button>
                </div>

                {/* Título */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-black text-xl" style={{ color: paleta.primario, fontFamily: "'Fredoka One', cursive" }}>
                        {mostrarArchivadas ? "Campañas archivadas" : "Campañas y eventos"}
                    </h2>
                    <span className="text-xs font-black text-white px-2 py-1 rounded-full" style={{ backgroundColor: paleta.primario }}>
                        {mostrarArchivadas ? campañasArchivadas.length : campañasActivas.length}
                    </span>
                </div>

                {/* Grid tarjetas */}
                {(mostrarArchivadas ? campañasArchivadas : campañasActivas).length === 0 ? (
                    <div className="text-center py-8" style={{ color: paleta.textoSecundario }}>
                        {mostrarArchivadas ? "No hay campañas archivadas" : "No hay campañas activas"}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {(mostrarArchivadas ? campañasArchivadas : campañasActivas).map(c => {
                            const estado = obtenerEstado(c.fecha_inicio, c.fecha_fin)
                            return (
                                <div key={c.id} className="rounded-xl overflow-hidden shadow-md border flex flex-col transition-all duration-300 hover:shadow-lg" style={{ backgroundColor: paleta.tarjetaBlanca, borderColor: paleta.borde }}>
                                    <div
                                        className="w-full h-48 bg-gray-100 cursor-pointer overflow-hidden flex items-center justify-center relative group"
                                        onClick={() => abrirImagen(c.imagen)}
                                    >
                                        {c.imagen ? (
                                            <img src={c.imagen} alt={c.nombre} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                                        ) : (
                                            <span className="text-gray-400 text-sm">Sin imagen</span>
                                        )}
                                    </div>
                                    <div className="p-3 flex-1">
                                        <div className="flex justify-between items-start gap-2">
                                            <h3 className="font-black text-md flex-1" style={{ color: paleta.textoPrincipal }}>{c.nombre}</h3>
                                            <TikTokLikeButton campanaId={c.id} likes={c.likes} archivada={c.archivada || estado === 'Finalizada'} />
                                        </div>
                                        {c.razonSocial && (
                                            <div className="text-xs mt-1 font-semibold" style={{ color: paleta.exito }}>🏢 {c.razonSocial}</div>
                                        )}
                                        <div className="text-xs mt-2" style={{ color: paleta.textoSecundario }}>📍 Zona: {c.zona}</div>
                                        <div className="text-xs mt-1" style={{ color: paleta.textoSecundario }}>🏠 Lugar: {c.lugar}</div>
                                        <div className="text-xs mt-1" style={{ color: paleta.textoSecundario }}>
                                            📅 Del {formatearFecha(c.fecha_inicio)} al {formatearFecha(c.fecha_fin)}
                                        </div>
                                        {c.descripcion && (
                                            <div className="text-xs mt-2 p-2 rounded-lg" style={{ backgroundColor: paleta.fondoGeneral, color: paleta.textoSecundario }}>
                                                📝 {c.descripcion}
                                            </div>
                                        )}
                                        <div className="text-xs font-semibold mt-2" style={{
                                            color: estado === 'En curso' ? paleta.exito : estado === 'Próximamente' ? paleta.warning : '#999'
                                        }}>
                                            {estado === 'En curso' && '🟢 En curso'}
                                            {estado === 'Próximamente' && '🟡 Próximamente'}
                                            {estado === 'Finalizada' && '⚫ Finalizada'}
                                        </div>
                                        <div className="mt-3 flex justify-between items-center">
                                            <span className="text-xs font-bold px-2 py-1 rounded-lg" style={{ backgroundColor: paleta.fondoGeneral, color: paleta.borde }}>
                                                RUC: {c.ruc}
                                            </span>
                                            <button
                                                onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.lugar + ', ' + c.zona)}`, '_blank')}
                                                className="text-xs font-bold px-3 py-1 rounded-lg transition-colors hover:opacity-80"
                                                style={{ backgroundColor: paleta.fondoGeneral, color: paleta.mapa }}
                                            >
                                                🗺️ Como llegar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

                <button
                    onClick={() => setModalNuevaCampana(true)}
                    className="w-full mt-5 py-2 rounded-xl text-sm font-black transition-transform hover:scale-[1.02] flex items-center justify-center gap-2"
                    style={{ backgroundColor: paleta.primario, color: "white" }}
                >
                    + Nueva campaña
                </button>
            </div>

            {/* Modal imagen completa */}
            {modalImagen && imagenSeleccionada && (
                <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4" onClick={() => setModalImagen(false)}>
                    <div className="max-w-4xl max-h-full" onClick={(e) => e.stopPropagation()}>
                        <img src={imagenSeleccionada} alt="Vista completa" className="max-w-full max-h-screen object-contain rounded-lg" />
                        <button onClick={() => setModalImagen(false)} className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 text-xl">✕</button>
                    </div>
                </div>
            )}

            {/* Modal nueva campaña */}
            {modalNuevaCampana && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                    onClick={(e) => e.target === e.currentTarget && cerrarModal()}
                >
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 overflow-y-auto max-h-[90vh]" style={{ border: `1.5px solid ${paleta.borde}` }}>
                        <h3 className="font-black text-lg mb-4" style={{ color: paleta.primario }}>Nueva Campaña</h3>
                        <div className="space-y-3">

                            {/* Nombre */}
                            <div>
                                <label className="text-xs font-black block mb-1" style={{ color: paleta.primario }}>Nombre *</label>
                                <input type="text" name="nombre" value={nuevaCampana.nombre} onChange={handleInputChange} className="w-full p-2 rounded-lg text-sm border" style={{ borderColor: paleta.borde }} />
                            </div>

                            {/* Zona */}
                            <div>
                                <label className="text-xs font-black block mb-1" style={{ color: paleta.primario }}>Zona *</label>
                                <input type="text" name="zona" value={nuevaCampana.zona} onChange={handleInputChange} className="w-full p-2 rounded-lg text-sm border" style={{ borderColor: paleta.borde }} />
                            </div>

                            {/* Lugar */}
                            <div>
                                <label className="text-xs font-black block mb-1" style={{ color: paleta.primario }}>Lugar *</label>
                                <input type="text" name="lugar" value={nuevaCampana.lugar} onChange={handleInputChange} className="w-full p-2 rounded-lg text-sm border" style={{ borderColor: paleta.borde }} />
                            </div>

                            {/* Fechas lado a lado */}
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="text-xs font-black block mb-1" style={{ color: paleta.primario }}>Fecha inicio *</label>
                                    <input type="date" name="fecha_inicio" value={nuevaCampana.fecha_inicio} onChange={handleInputChange} className="w-full p-2 rounded-lg text-sm border" style={{ borderColor: paleta.borde }} />
                                </div>
                                <div>
                                    <label className="text-xs font-black block mb-1" style={{ color: paleta.primario }}>Fecha fin *</label>
                                    <input type="date" name="fecha_fin" value={nuevaCampana.fecha_fin} onChange={handleInputChange} className="w-full p-2 rounded-lg text-sm border" style={{ borderColor: paleta.borde }} />
                                </div>
                            </div>

                            {/* RUC con verificación */}
                            <div>
                                <label className="text-xs font-black block mb-1" style={{ color: paleta.primario }}>RUC *</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        name="ruc"
                                        value={nuevaCampana.ruc}
                                        onChange={(e) => {
                                            handleInputChange(e)
                                            setDatosRuc(null)
                                            setErrorRuc('')
                                        }}
                                        maxLength="11"
                                        placeholder="Ej: 20131312955"
                                        className="flex-1 p-2 rounded-lg text-sm border"
                                        style={{ borderColor: paleta.borde }}
                                    />
                                    <button
                                        onClick={verificarRuc}
                                        disabled={verificandoRuc || nuevaCampana.ruc.length !== 11}
                                        className="px-3 py-2 rounded-lg text-xs font-black"
                                        style={{
                                            backgroundColor: paleta.primario,
                                            color: 'white',
                                            opacity: (verificandoRuc || nuevaCampana.ruc.length !== 11) ? 0.5 : 1,
                                            cursor: (verificandoRuc || nuevaCampana.ruc.length !== 11) ? 'not-allowed' : 'pointer'
                                        }}
                                    >
                                        {verificandoRuc ? 'Buscando...' : 'Verificar'}
                                    </button>
                                </div>
                                {errorRuc && (
                                    <div className="text-xs mt-1 font-semibold" style={{ color: '#cc0000' }}>
                                        ⚠ {errorRuc}
                                    </div>
                                )}
                                {datosRuc && (
                                    <div className="mt-2 p-2 rounded-lg text-xs" style={{ backgroundColor: '#e6f7f7', borderLeft: `3px solid ${paleta.exito}` }}>
                                        <div className="font-black" style={{ color: paleta.exito }}>✓ RUC válido</div>
                                        <div style={{ color: paleta.textoPrincipal }}>{datosRuc.razonSocial}</div>
                                        <div style={{ color: paleta.textoSecundario }}>{datosRuc.distrito}, {datosRuc.provincia}</div>
                                    </div>
                                )}
                            </div>

                            {/* Descripción */}
                            <div>
                                <label className="text-xs font-black block mb-1" style={{ color: paleta.primario }}>Descripción</label>
                                <textarea name="descripcion" value={nuevaCampana.descripcion} onChange={handleInputChange} rows="2" className="w-full p-2 rounded-lg text-sm border" style={{ borderColor: paleta.borde }} placeholder="Describe la campaña..."></textarea>
                            </div>

                            {/* Imagen */}
                            <div>
                                <label className="text-xs font-black block mb-1" style={{ color: paleta.primario }}>Imagen referencial</label>
                                <input type="file" accept="image/*" onChange={handleImagenChange} className="w-full p-2 rounded-lg text-sm border" style={{ borderColor: paleta.borde }} />
                                {comprimiendo && <div className="text-xs mt-1 text-gray-500">Comprimiendo imagen...</div>}
                                {nuevaCampana.imagenPreview && !comprimiendo && (
                                    <img src={nuevaCampana.imagenPreview} alt="prev" className="h-20 rounded-lg object-cover mt-2" />
                                )}
                            </div>

                        </div>

                        <div className="flex gap-3 mt-6">
                            <button onClick={handleAgregarCampana} className="flex-1 py-2 rounded-xl text-sm font-black" style={{ backgroundColor: paleta.primario, color: "white" }}>
                                Guardar
                            </button>
                            <button onClick={cerrarModal} className="flex-1 py-2 rounded-xl text-sm font-black" style={{ backgroundColor: paleta.fondoGeneral, color: paleta.primario }}>
                                Cancelar
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes bounceHeart {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.3); }
                }
                .animate-bounce { animation: bounceHeart 0.3s ease-in-out; }
            `}</style>
        </div>
    )
}