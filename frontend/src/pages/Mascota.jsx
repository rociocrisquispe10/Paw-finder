import { useRef, useState } from "react"

export default function Mascota() {

    const inputFileRef = useRef(null)

    const [imagenes, setImagenes] = useState([
        "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1200&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=1200&auto=format&fit=crop",
    ])

    const [mascota, setMascota] = useState({
        nombre: "Max",
        raza: "Golden Retriever",
        color: "Dorado",
        tamaño: "Grande",
        edad: "3 años",
        sexo: "Macho",
        descripcion:
            "Mascota amigable, activa y acostumbrada a convivir con niños.",
    })

    const mascotasRegistradas = [
        {
            nombre: "Luna",
            raza: "Poodle",
            color: "Blanco",
            tamaño: "Pequeño",
            img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?q=80&w=1200&auto=format&fit=crop",
        },
        {
            nombre: "Rocky",
            raza: "Pastor Alemán",
            color: "Negro y marrón",
            tamaño: "Grande",
            img: "https://images.unsplash.com/photo-1568572933382-74d440642117?q=80&w=1200&auto=format&fit=crop",
        },
        {
            nombre: "Toby",
            raza: "Beagle",
            color: "Tricolor",
            tamaño: "Mediano",
            img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1200&auto=format&fit=crop",
        },
    ]

    const handleImageUpload = (e) => {

        const files = Array.from(e.target.files)

        if (!files.length) return

        const nuevasImagenes = files.map((file) =>
            URL.createObjectURL(file)
        )

        setImagenes((prev) => [...prev, ...nuevasImagenes])
    }

    return (

        <div
            className="min-h-screen p-6"
            style={{
                backgroundImage: "url('/fono.png')",
                backgroundSize: "contain",
                backgroundPosition: "center",
                backgroundAttachment: "fixed",
                backgroundColor: "#F7F4EF"
            }}
        >

            <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px]"></div>

            <div
                className="relative z-10 max-w-7xl mx-auto grid gap-6"
                style={{
                    gridTemplateColumns: "320px 1fr"
                }}
            >

                {/* SIDEBAR */}

                <div
                    className="rounded-3xl p-6 shadow-xl"
                    style={{
                        background: "#FFFFFF",
                        border: "1px solid #EAD9C7"
                    }}
                >

                    <h1
                        className="text-2xl font-black mb-6"
                        style={{
                            color: "#003F5C"
                        }}
                    >
                        Registro de Mascota
                    </h1>

                    {/* FOTO PRINCIPAL */}

                    <div className="flex flex-col items-center mb-8">

                        <div
                            className="w-40 h-40 rounded-full overflow-hidden shadow-lg mb-4"
                            style={{
                                border: "5px solid #FEA02F"
                            }}
                        >
                            <img
                                src={imagenes[0]}
                                alt="Mascota"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <h2
                            className="text-3xl font-extrabold"
                            style={{
                                color: "#003F5C"
                            }}
                        >
                            {mascota.nombre}
                        </h2>

                        <span
                            className="mt-3 px-5 py-2 rounded-full text-sm font-bold"
                            style={{
                                background: "#dff6f6",
                                color: "#007A7B"
                            }}
                        >
                            Mascota Registrada
                        </span>

                    </div>

                    {/* FORMULARIO */}

                    <div className="space-y-5">

                        <div>

                            <label
                                className="block mb-2 text-sm font-bold"
                                style={{ color: "#003F5C" }}
                            >
                                Nombre
                            </label>

                            <input
                                value={mascota.nombre}
                                onChange={(e) =>
                                    setMascota({
                                        ...mascota,
                                        nombre: e.target.value
                                    })
                                }
                                className="w-full rounded-xl p-4 text-base font-semibold outline-none"
                                style={{
                                    background: "#F8F7F4",
                                    border: "1px solid #EAD9C7",
                                    color: "#003F5C"
                                }}
                            />

                        </div>

                        <div>

                            <label
                                className="block mb-2 text-sm font-bold"
                                style={{ color: "#003F5C" }}
                            >
                                Raza
                            </label>

                            <input
                                value={mascota.raza}
                                onChange={(e) =>
                                    setMascota({
                                        ...mascota,
                                        raza: e.target.value
                                    })
                                }
                                className="w-full rounded-xl p-4 text-base font-semibold outline-none"
                                style={{
                                    background: "#F8F7F4",
                                    border: "1px solid #EAD9C7",
                                    color: "#003F5C"
                                }}
                            />

                        </div>

                        <div>

                            <label
                                className="block mb-2 text-sm font-bold"
                                style={{ color: "#003F5C" }}
                            >
                                Color
                            </label>

                            <input
                                value={mascota.color}
                                onChange={(e) =>
                                    setMascota({
                                        ...mascota,
                                        color: e.target.value
                                    })
                                }
                                className="w-full rounded-xl p-4 text-base font-semibold outline-none"
                                style={{
                                    background: "#F8F7F4",
                                    border: "1px solid #EAD9C7",
                                    color: "#003F5C"
                                }}
                            />

                        </div>

                        <div>

                            <label
                                className="block mb-2 text-sm font-bold"
                                style={{ color: "#003F5C" }}
                            >
                                Tamaño
                            </label>

                            <select
                                value={mascota.tamaño}
                                onChange={(e) =>
                                    setMascota({
                                        ...mascota,
                                        tamaño: e.target.value
                                    })
                                }
                                className="w-full rounded-xl p-4 text-base font-semibold outline-none"
                                style={{
                                    background: "#F8F7F4",
                                    border: "1px solid #EAD9C7",
                                    color: "#003F5C"
                                }}
                            >
                                <option>Grande</option>
                                <option>Mediano</option>
                                <option>Pequeño</option>
                            </select>

                        </div>

                        <div>

                            <label
                                className="block mb-2 text-sm font-bold"
                                style={{ color: "#003F5C" }}
                            >
                                Edad
                            </label>

                            <input
                                value={mascota.edad}
                                onChange={(e) =>
                                    setMascota({
                                        ...mascota,
                                        edad: e.target.value
                                    })
                                }
                                className="w-full rounded-xl p-4 text-base font-semibold outline-none"
                                style={{
                                    background: "#F8F7F4",
                                    border: "1px solid #EAD9C7",
                                    color: "#003F5C"
                                }}
                            />

                        </div>

                        <div>

                            <label
                                className="block mb-2 text-sm font-bold"
                                style={{ color: "#003F5C" }}
                            >
                                Sexo
                            </label>

                            <select
                                value={mascota.sexo}
                                onChange={(e) =>
                                    setMascota({
                                        ...mascota,
                                        sexo: e.target.value
                                    })
                                }
                                className="w-full rounded-xl p-4 text-base font-semibold outline-none"
                                style={{
                                    background: "#F8F7F4",
                                    border: "1px solid #EAD9C7",
                                    color: "#003F5C"
                                }}
                            >
                                <option>Macho</option>
                                <option>Hembra</option>
                            </select>

                        </div>

                        <div>

                            <label
                                className="block mb-2 text-sm font-bold"
                                style={{ color: "#003F5C" }}
                            >
                                Descripción
                            </label>

                            <textarea
                                rows={4}
                                value={mascota.descripcion}
                                onChange={(e) =>
                                    setMascota({
                                        ...mascota,
                                        descripcion: e.target.value
                                    })
                                }
                                className="w-full rounded-xl p-4 text-base font-semibold outline-none resize-none"
                                style={{
                                    background: "#F8F7F4",
                                    border: "1px solid #EAD9C7",
                                    color: "#003F5C"
                                }}
                            />

                        </div>

                        <button
                            className="w-full py-4 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-[1.02]"
                            style={{
                                background: "#DD6600",
                                color: "#FFFFFF"
                            }}
                        >
                            Guardar Información
                        </button>

                    </div>

                </div>

                {/* CONTENIDO */}

                <div className="flex flex-col gap-6">

                    {/* GALERÍA */}

                    <div
                        className="rounded-3xl p-6 shadow-xl"
                        style={{
                            background: "#FFFFFF",
                            border: "1px solid #EAD9C7"
                        }}
                    >

                        <div className="flex items-center justify-between mb-6">

                            <h2
                                className="text-2xl font-black"
                                style={{
                                    color: "#003F5C"
                                }}
                            >
                                Fotografías de la Mascota
                            </h2>

                            <button
                                onClick={() => inputFileRef.current.click()}
                                className="px-5 py-3 rounded-2xl text-sm font-bold transition-all duration-300 hover:scale-[1.03]"
                                style={{
                                    background: "#007A7B",
                                    color: "#FFFFFF"
                                }}
                            >
                                Subir imágenes
                            </button>

                            <input
                                ref={inputFileRef}
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                            />

                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                            {imagenes.map((img, index) => (

                                <div
                                    key={index}
                                    className="rounded-2xl overflow-hidden h-48 shadow-md group relative"
                                >

                                    <img
                                        src={img}
                                        alt="Mascota"
                                        className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
                                    />

                                </div>

                            ))}

                        </div>

                    </div>

                    {/* MASCOTAS REGISTRADAS */}

                    <div
                        className="rounded-3xl p-6 shadow-xl"
                        style={{
                            background: "#FFFFFF",
                            border: "1px solid #EAD9C7"
                        }}
                    >

                        <div className="flex items-center justify-between mb-6">

                            <h2
                                className="text-2xl font-black"
                                style={{
                                    color: "#003F5C"
                                }}
                            >
                                Mascotas Registradas
                            </h2>

                            <span
                                className="px-4 py-2 rounded-full text-sm font-bold"
                                style={{
                                    background: "#dff6f6",
                                    color: "#007A7B"
                                }}
                            >
                                {mascotasRegistradas.length} registradas
                            </span>

                        </div>

                        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

                            {mascotasRegistradas.map((m) => (

                                <div
                                    key={m.nombre}
                                    className="rounded-3xl overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                                    style={{
                                        background: "#FAFAFA",
                                        border: "1px solid #EFE7DB"
                                    }}
                                >

                                    <div className="h-52 overflow-hidden">

                                        <img
                                            src={m.img}
                                            alt={m.nombre}
                                            className="w-full h-full object-cover"
                                        />

                                    </div>

                                    <div className="p-5">

                                        <h3
                                            className="text-xl font-black"
                                            style={{
                                                color: "#003F5C"
                                            }}
                                        >
                                            {m.nombre}
                                        </h3>

                                        <div
                                            className="mt-3 space-y-2 text-sm"
                                            style={{
                                                color: "#666"
                                            }}
                                        >
                                            <p>
                                                <span className="font-bold">
                                                    Raza:
                                                </span> {m.raza}
                                            </p>

                                            <p>
                                                <span className="font-bold">
                                                    Color:
                                                </span> {m.color}
                                            </p>

                                            <p>
                                                <span className="font-bold">
                                                    Tamaño:
                                                </span> {m.tamaño}
                                            </p>
                                        </div>

                                        <button
                                            className="w-full mt-5 py-3 rounded-2xl text-sm font-bold transition-all duration-300 hover:scale-[1.02]"
                                            style={{
                                                background: "#DD6600",
                                                color: "#FFFFFF"
                                            }}
                                        >
                                            Ver información
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </div>

        </div>

    )
}