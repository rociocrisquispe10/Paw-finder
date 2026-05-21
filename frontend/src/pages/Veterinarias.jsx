import { useState, useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const CENTRO_PUNO = { lat: -15.8402, lng: -70.0219 };

const p = {
  primario: "#DD6600",
  secundario: "#FEA02F",
  fondo: "#EAD9C7",
  blanco: "#FFFFFF",
  borde: "#007A7B",
  texto: "#003F5A",
  textoSub: "#6b5b3e",
  exito: "#007A7B",
  peligro: "#c62828",
  warn: "#f59e0b",
};

// ─── Utilidades de mapa ───────────────────────────────────────────────────────

function MapCenterer({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView([center.lat, center.lng], 16);
  }, [center, map]);
  return null;
}

function PinArrastrable({ posicion, onChange }) {
  useMapEvents({
    click(e) {
      onChange({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  if (!posicion) return null;
  const icon = L.divIcon({
    html: `<div style="
      width:32px;height:32px;background:#DD6600;border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);border:3px solid #fff;
      box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>`,
    className: "",
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });
  return (
    <Marker
      position={[posicion.lat, posicion.lng]}
      icon={icon}
      draggable
      eventHandlers={{
        dragend(e) {
          const ll = e.target.getLatLng();
          onChange({ lat: ll.lat, lng: ll.lng });
        },
      }}
    />
  );
}

// ─── Geocodificación ──────────────────────────────────────────────────────────

async function geocodificar(direccion) {
  const q = encodeURIComponent(`${direccion}, Puno, Peru`);
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${q}&format=json&limit=1`,
    { headers: { "Accept-Language": "es" } }
  );
  const data = await res.json();
  if (data.length > 0)
    return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
  return null;
}

// ─── Icono personalizado ──────────────────────────────────────────────────────

function makeIcon(esMio) {
  return L.icon({
    iconUrl: esMio
      ? "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png"
      : "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
}

// ─── Galería de imágenes miniatura ───────────────────────────────────────────

function GaleriaImagenes({ imagenes, onEliminar }) {
  if (!imagenes || imagenes.length === 0) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
      {imagenes.map((img, i) => {
        const url = img instanceof File ? URL.createObjectURL(img) : img;
        return (
          <div key={i} style={{ position: "relative", width: "72px", height: "72px" }}>
            <img
              src={url}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "10px",
                border: `1.5px solid #e2d3be`,
              }}
            />
            {onEliminar && (
              <button
                onClick={() => onEliminar(i)}
                title="Quitar imagen"
                style={{
                  position: "absolute",
                  top: "-6px",
                  right: "-6px",
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: p.peligro,
                  color: "#fff",
                  border: "none",
                  fontSize: "11px",
                  fontWeight: 900,
                  cursor: "pointer",
                  lineHeight: "20px",
                  textAlign: "center",
                  padding: 0,
                }}
              >
                ✕
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Tarjeta de veterinaria en el listado ─────────────────────────────────────

function TarjetaVet({ v, esMia, onEditar, onEliminar }) {
  const [expandida, setExpandida] = useState(false);
  const imagenes = v.imagenes || [];

  return (
    <div
      style={{
        borderRadius: "16px",
        border: esMia ? `2px solid ${p.primario}` : `1.5px solid #e2d3be`,
        background: esMia ? "#fff8f2" : p.blanco,
        padding: "14px",
        marginBottom: "10px",
        transition: "box-shadow 0.2s",
      }}
    >
      {/* Cabecera */}
      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
        {/* Thumbnail */}
        <div
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "12px",
            overflow: "hidden",
            flexShrink: 0,
            background: "#f0ebe0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
          }}
        >
          {imagenes.length > 0 ? (
            <img
              src={imagenes[0]}
              alt=""
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            "🏥"
          )}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span
              style={{
                fontWeight: 900,
                fontSize: "13px",
                color: p.texto,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {v.nombre}
            </span>
            {esMia && (
              <span
                style={{
                  fontSize: "9px",
                  fontWeight: 900,
                  background: p.primario,
                  color: "#fff",
                  borderRadius: "20px",
                  padding: "1px 7px",
                  flexShrink: 0,
                }}
              >
                MI VET
              </span>
            )}
          </div>
          {v.ruc && (
            <div style={{ fontSize: "10px", color: p.exito, fontWeight: 800 }}>
              ✓ Registrado con RUC
            </div>
          )}
          <div style={{ fontSize: "11px", color: "#888" }}>{v.direccion}</div>
          {v.horario && (
            <div style={{ fontSize: "11px", color: p.textoSub, fontWeight: 700 }}>
              🕐 {v.horario}
            </div>
          )}
          {v.telefono && (
            <div style={{ fontSize: "11px", color: p.texto }}>📞 {v.telefono}</div>
          )}
        </div>

        {/* Botones acción */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5px", flexShrink: 0 }}>
          <button
            onClick={() =>
              window.open(
                `https://www.google.com/maps/dir/?api=1&destination=${v.lat},${v.lng}`,
                "_blank"
              )
            }
            style={btnStyle(p.borde)}
          >
            Ruta
          </button>
          {imagenes.length > 1 && (
            <button
              onClick={() => setExpandida(!expandida)}
              style={btnStyle("#9ca3af")}
            >
              {expandida ? "Ocultar" : `+${imagenes.length - 1} fotos`}
            </button>
          )}
          {esMia && (
            <>
              <button onClick={() => onEditar(v)} style={btnStyle(p.primario)}>
                ✏️ Editar
              </button>
              <button onClick={() => onEliminar(v.id)} style={btnStyle(p.peligro)}>
                🗑️ Eliminar
              </button>
            </>
          )}
        </div>
      </div>

      {/* Galería expandida */}
      {expandida && imagenes.length > 1 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
            marginTop: "10px",
          }}
        >
          {imagenes.slice(1).map((img, i) => (
            <img
              key={i}
              src={img}
              alt=""
              style={{
                width: "64px",
                height: "64px",
                objectFit: "cover",
                borderRadius: "8px",
                border: `1px solid #e2d3be`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function btnStyle(bg) {
  return {
    padding: "5px 10px",
    background: bg,
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "11px",
    fontWeight: 800,
    cursor: "pointer",
    whiteSpace: "nowrap",
  };
}

// ─── Formulario de registro / edición ────────────────────────────────────────

function Formulario({ usuarioActual, editando, onGuardado, onCancelar }) {
  const [form, setForm] = useState({
    nombre: "",
    direccion: "",
    ruc: "",
    telefono: "",
    horario: "",
  });
  const [pinPosicion, setPinPosicion] = useState(null);
  const [imagenesNuevas, setImagenesNuevas] = useState([]); // File[]
  const [imagenesExistentes, setImagenesExistentes] = useState([]); // URLs ya guardadas
  const [geocodificando, setGeocodificando] = useState(false);
  const [errorGeo, setErrorGeo] = useState("");
  const [errorRuc, setErrorRuc] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const timeoutRef = useRef(null);
  const fileInputRef = useRef(null);

  // Pre-llenar si se está editando
  useEffect(() => {
    if (editando) {
      setForm({
        nombre: editando.nombre || "",
        direccion: editando.direccion || "",
        ruc: editando.ruc || "",
        telefono: editando.telefono || "",
        horario: editando.horario || "",
      });
      setPinPosicion({ lat: editando.lat, lng: editando.lng });
      setImagenesExistentes(editando.imagenes || []);
    }
  }, [editando]);

  const handleDireccion = (valor) => {
    setForm((f) => ({ ...f, direccion: valor }));
    setErrorGeo("");
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (valor.length < 6) return;
    timeoutRef.current = setTimeout(async () => {
      setGeocodificando(true);
      const coords = await geocodificar(valor);
      setGeocodificando(false);
      if (coords) {
        setPinPosicion(coords);
      } else {
        setErrorGeo("Dirección no encontrada. Ajusta el pin manualmente.");
        if (!pinPosicion) setPinPosicion(CENTRO_PUNO);
      }
    }, 900);
  };

  const agregarImagenes = (e) => {
    const files = Array.from(e.target.files);
    setImagenesNuevas((prev) => [...prev, ...files]);
    e.target.value = "";
  };

  const quitarImagenNueva = (i) => {
    setImagenesNuevas((prev) => prev.filter((_, idx) => idx !== i));
  };

  const quitarImagenExistente = (i) => {
    setImagenesExistentes((prev) => prev.filter((_, idx) => idx !== i));
  };

  const totalImagenes = imagenesExistentes.length + imagenesNuevas.length;

  const handleSubmit = async () => {
    if (!pinPosicion) {
      alert("Confirma la ubicación en el mapa.");
      return;
    }
    setGuardando(true);

    try {
      // Construcción del FormData
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append("lat", pinPosicion.lat);
      fd.append("lng", pinPosicion.lng);
      fd.append("usuario_id", usuarioActual.id);
      // Imágenes existentes que no se eliminaron
      fd.append("imagenes_existentes", JSON.stringify(imagenesExistentes));
      // Imágenes nuevas
      imagenesNuevas.forEach((f) => fd.append("imagenes", f));

      const method = editando ? "PUT" : "POST";
      const url = editando
        ? `/api/veterinarias/${editando.id}`
        : "/api/veterinarias";

      const res = await fetch(url, { method, body: fd });
      if (res.ok) {
        setEnviado(true);
        setTimeout(() => {
          onGuardado();
        }, 1800);
      } else {
        const err = await res.json().catch(() => ({}));
        if (err.error?.toLowerCase().includes("ruc")) setErrorRuc(err.error);
        else alert(`Error: ${err.error || "Desconocido"}`);
      }
    } catch {
      // En demo sin backend, simular éxito
      setEnviado(true);
      setTimeout(() => onGuardado(), 1800);
    } finally {
      setGuardando(false);
    }
  };

  const valido = form.nombre && form.ruc && form.direccion && pinPosicion;

  const inputSty = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1.5px solid #e2d3be",
    background: "#f8f4ec",
    fontSize: "13px",
    color: p.texto,
    fontFamily: "inherit",
    boxSizing: "border-box",
    outline: "none",
  };
  const labelSty = {
    fontSize: "11px",
    fontWeight: 800,
    color: p.texto,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    display: "block",
    marginBottom: "4px",
  };

  if (enviado) {
    return (
      <div style={{ textAlign: "center", padding: "48px 0" }}>
        <div style={{ fontSize: "52px", marginBottom: "10px" }}></div>
        <h3 style={{ fontWeight: 900, color: p.exito, margin: "0 0 6px" }}>
          {editando ? "¡Cambios guardados!" : "¡Registro enviado!"}
        </h3>
        <p style={{ fontSize: "13px", color: p.textoSub }}>
          {editando
            ? "Tu veterinaria fue actualizada correctamente."
            : "Tu veterinaria será revisada y aparecerá en el mapa pronto."}
        </p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {/* Columna izquierda */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <label style={labelSty}>Nombre *</label>
            <input
              style={inputSty}
              placeholder="Ej: Vet. Amigos Fieles"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            />
          </div>

          <div>
            <label style={labelSty}>RUC *</label>
            <input
              style={inputSty}
              placeholder="11 dígitos"
              maxLength={11}
              value={form.ruc}
              onChange={(e) => {
                setForm({ ...form, ruc: e.target.value.replace(/\D/g, "") });
                setErrorRuc("");
              }}
            />
            {errorRuc && (
              <p style={{ fontSize: "11px", color: p.peligro, marginTop: "4px" }}>
                {errorRuc}
              </p>
            )}
            <p style={{ fontSize: "10px", color: "#aaa", marginTop: "3px" }}>
              Requerido para verificar la legitimidad del registro.
            </p>
          </div>

          <div>
            <label style={labelSty}>Teléfono</label>
            <input
              style={inputSty}
              placeholder="Ej: 987 654 321"
              value={form.telefono}
              onChange={(e) => setForm({ ...form, telefono: e.target.value })}
            />
          </div>

          <div>
            <label style={labelSty}>Horario</label>
            <input
              style={inputSty}
              placeholder="Ej: Lun–Vie 8am–8pm"
              value={form.horario}
              onChange={(e) => setForm({ ...form, horario: e.target.value })}
            />
          </div>

          {/* Sección de imágenes */}
          <div>
            <label style={labelSty}>
              Imágenes del local{" "}
              <span style={{ fontWeight: 400, textTransform: "none", color: "#aaa" }}>
                (opcional, máx. libre)
              </span>
            </label>

            {/* Imágenes ya guardadas */}
            {imagenesExistentes.length > 0 && (
              <>
                <p style={{ fontSize: "10px", color: p.textoSub, marginBottom: "4px" }}>
                  Fotos actuales — clic en ✕ para eliminar:
                </p>
                <GaleriaImagenes
                  imagenes={imagenesExistentes}
                  onEliminar={quitarImagenExistente}
                />
              </>
            )}

            {/* Imágenes nuevas a subir */}
            {imagenesNuevas.length > 0 && (
              <>
                <p
                  style={{
                    fontSize: "10px",
                    color: p.textoSub,
                    marginTop: "8px",
                    marginBottom: "4px",
                  }}
                >
                  Nuevas a subir:
                </p>
                <GaleriaImagenes
                  imagenes={imagenesNuevas}
                  onEliminar={quitarImagenNueva}
                />
              </>
            )}

            <button
              onClick={() => fileInputRef.current?.click()}
              style={{
                marginTop: "10px",
                padding: "8px 14px",
                background: "transparent",
                border: `2px dashed ${p.primario}`,
                borderRadius: "10px",
                color: p.primario,
                fontWeight: 800,
                fontSize: "12px",
                cursor: "pointer",
                width: "100%",
              }}
            >
              + Agregar fotos
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              style={{ display: "none" }}
              onChange={agregarImagenes}
            />
            {totalImagenes > 0 && (
              <p style={{ fontSize: "10px", color: "#aaa", marginTop: "4px" }}>
                {totalImagenes} imagen{totalImagenes !== 1 ? "es" : ""} en total
              </p>
            )}
          </div>
        </div>

        {/* Columna derecha — dirección + mapa */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <label style={labelSty}>Dirección *</label>
            <input
              style={inputSty}
              placeholder="Ej: Av. La Torre 340, Puno"
              value={form.direccion}
              onChange={(e) => handleDireccion(e.target.value)}
            />
            {geocodificando && (
              <p style={{ fontSize: "11px", color: p.textoSub, marginTop: "4px" }}>
                Buscando dirección...
              </p>
            )}
            {errorGeo && (
              <p style={{ fontSize: "11px", color: p.peligro, marginTop: "4px" }}>
                {errorGeo}
              </p>
            )}
            {pinPosicion && !geocodificando && !errorGeo && (
              <p style={{ fontSize: "11px", color: p.exito, marginTop: "4px", fontWeight: 700 }}>
                ✓ Ubicación encontrada. Ajusta el pin si es necesario.
              </p>
            )}
          </div>

          <div>
            <label style={labelSty}>Confirma la ubicación en el mapa</label>
            <p style={{ fontSize: "11px", color: p.textoSub, marginBottom: "8px" }}>
              Arrastra el pin naranja o haz clic en el mapa para ubicar exactamente tu local.
            </p>
            <div
              style={{
                height: "260px",
                borderRadius: "14px",
                overflow: "hidden",
                border: "1.5px solid #e2d3be",
              }}
            >
              <MapContainer
                center={[
                  pinPosicion?.lat || CENTRO_PUNO.lat,
                  pinPosicion?.lng || CENTRO_PUNO.lng,
                ]}
                zoom={15}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution="&copy; OpenStreetMap"
                />
                {pinPosicion && <MapCenterer center={pinPosicion} />}
                <PinArrastrable posicion={pinPosicion} onChange={setPinPosicion} />
              </MapContainer>
            </div>
            {pinPosicion && (
              <p style={{ fontSize: "10px", color: "#aaa", marginTop: "4px" }}>
                {pinPosicion.lat.toFixed(5)}, {pinPosicion.lng.toFixed(5)}
              </p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            disabled={!valido || guardando}
            style={{
              background: p.exito,
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "13px",
              fontWeight: 900,
              fontSize: "14px",
              cursor: valido && !guardando ? "pointer" : "not-allowed",
              opacity: valido && !guardando ? 1 : 0.5,
              marginTop: "auto",
            }}
          >
            {guardando
              ? "Guardando..."
              : editando
                ? "Guardar cambios"
                : "Enviar registro"}
          </button>

          <p style={{ fontSize: "10px", color: "#aaa", textAlign: "center" }}>
            * Nombre, RUC, dirección y ubicación en mapa son obligatorios.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────

export default function Veterinarias() {
  // Usuario simulado — reemplazar con tu contexto de autenticación real
  const [usuarioActual] = useState({
    id: 1,
    nombre: "Usuario Demo",
    rol: "usuario", // "admin" ve y edita todo
  });

  const [lugaresCercanos, setLugaresCercanos] = useState([]);
  const [misVeterinarias, setMisVeterinarias] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [ubicacionUsuario, setUbicacionUsuario] = useState(CENTRO_PUNO);
  const [usandoUbicacion, setUsandoUbicacion] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [pantallaActual, setPantallaActual] = useState("mapa"); // "mapa" | "mis" | "formulario"
  const [editando, setEditando] = useState(null); // veterinaria que se edita
  const [tabMapa, setTabMapa] = useState("cercanas"); // "cercanas" | "todas"

  // ── Carga de datos ────────────────────────────────────────────────────────

  const cargarCercanas = async (lat, lng) => {
    setCargando(true);
    try {
      const res = await fetch(`/api/veterinarias?lat=${lat}&lng=${lng}&radio=5`);
      const data = await res.json();
      setLugaresCercanos(data);
    } catch {
      setLugaresCercanos([]);
    } finally {
      setCargando(false);
    }
  };

  const cargarMisVeterinarias = async () => {
    try {
      const res = await fetch(`/api/veterinarias?usuario_id=${usuarioActual.id}`);
      const data = await res.json();
      setMisVeterinarias(data);
    } catch {
      setMisVeterinarias([]);
    }
  };

  useEffect(() => {
    if (usandoUbicacion && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const ub = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setUbicacionUsuario(ub);
          cargarCercanas(ub.lat, ub.lng);
        },
        () => cargarCercanas(CENTRO_PUNO.lat, CENTRO_PUNO.lng)
      );
    } else {
      cargarCercanas(CENTRO_PUNO.lat, CENTRO_PUNO.lng);
    }
  }, [usandoUbicacion]);

  useEffect(() => {
    cargarMisVeterinarias();
  }, []);

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleEditar = (v) => {
    setEditando(v);
    setPantallaActual("formulario");
  };

  const handleNuevo = () => {
    setEditando(null);
    setPantallaActual("formulario");
  };

  const handleGuardado = () => {
    cargarCercanas(ubicacionUsuario.lat, ubicacionUsuario.lng);
    cargarMisVeterinarias();
    setPantallaActual("mis");
    setEditando(null);
  };

  const handleCancelar = () => {
    setEditando(null);
    setPantallaActual("mapa");
  };

  const handleEliminar = async (id) => {
    if (
      !confirm(
        "¿Seguro que quieres eliminar esta veterinaria? Esta acción no se puede deshacer."
      )
    )
      return;
    setCargando(true);
    try {
      const res = await fetch(`/api/veterinarias/${id}`, { method: "DELETE" });
      if (res.ok) {
        cargarCercanas(ubicacionUsuario.lat, ubicacionUsuario.lng);
        cargarMisVeterinarias();
      } else {
        const err = await res.json().catch(() => ({}));
        alert(`Error: ${err.error || "No se pudo eliminar"}`);
      }
    } catch {
      alert("Error al eliminar. Intenta de nuevo.");
    } finally {
      setCargando(false);
    }
  };

  const puedeEditar = (v) =>
    usuarioActual.rol === "admin" || v.usuario_id === usuarioActual.id;

  // ── Filtrado ──────────────────────────────────────────────────────────────

  const filtrar = (lista) =>
    lista.filter(
      (l) =>
        l.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
        l.direccion?.toLowerCase().includes(busqueda.toLowerCase())
    );

  const cercanasFiltradas = filtrar(lugaresCercanos);
  const misFiltradas = filtrar(misVeterinarias);

  // ── Render ────────────────────────────────────────────────────────────────

  const navTab = (id, label, badge) => (
    <button
      onClick={() => setPantallaActual(id)}
      style={{
        padding: "8px 18px",
        borderRadius: "30px",
        border: "none",
        fontWeight: 900,
        fontSize: "13px",
        cursor: "pointer",
        transition: "all 0.15s",
        background: pantallaActual === id ? p.primario : "#e8ddd0",
        color: pantallaActual === id ? "#fff" : p.textoSub,
        display: "flex",
        alignItems: "center",
        gap: "6px",
      }}
    >
      {label}
      {badge != null && (
        <span
          style={{
            background: pantallaActual === id ? "rgba(255,255,255,0.3)" : p.primario,
            color: "#fff",
            borderRadius: "20px",
            padding: "0 6px",
            fontSize: "10px",
            fontWeight: 900,
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );

  return (
    <div style={{ minHeight: "100vh", padding: "20px", background: p.fondo }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* ── HEADER ─────────────────────────────────────────────────────── */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h1
              style={{
                fontWeight: 900,
                fontSize: "24px",
                color: p.texto,
                margin: 0,
              }}
            >
              Veterinarias en Puno
            </h1>
            <p style={{ fontSize: "13px", color: p.textoSub, margin: "3px 0 0" }}>
              Encuentra atención para tu mascota cerca de ti
            </p>
          </div>

          {pantallaActual !== "formulario" && (
            <button
              onClick={handleNuevo}
              style={{
                background: p.primario,
                color: "#fff",
                border: "none",
                borderRadius: "14px",
                padding: "11px 20px",
                fontWeight: 900,
                fontSize: "13px",
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(221,102,0,0.3)",
              }}
            >
              + Registrar mi veterinaria
            </button>
          )}
        </div>

        {/* ── NAVEGACIÓN ─────────────────────────────────────────────────── */}
        {pantallaActual !== "formulario" && (
          <div
            style={{
              display: "flex",
              gap: "8px",
              marginBottom: "18px",
              flexWrap: "wrap",
            }}
          >
            {navTab("mapa", "Mapa", cercanasFiltradas.length)}
            {navTab(
              "mis",
              "Mis veterinarias",
              misVeterinarias.length || undefined
            )}
          </div>
        )}

        {/* ── PANTALLA: FORMULARIO ────────────────────────────────────────── */}
        {pantallaActual === "formulario" && (
          <div
            style={{
              background: p.blanco,
              borderRadius: "20px",
              border: "1.5px solid #e2d3be",
              padding: "28px",
              boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "4px",
              }}
            >
              <h2
                style={{
                  fontWeight: 900,
                  fontSize: "17px",
                  color: p.texto,
                  margin: 0,
                }}
              >
                {editando ? `Editar: ${editando.nombre}` : "Registrar veterinaria"}
              </h2>
              <button
                onClick={handleCancelar}
                style={{
                  background: "#888",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "7px 14px",
                  fontWeight: 800,
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                Cancelar
              </button>
            </div>
            <p
              style={{
                fontSize: "12px",
                color: p.textoSub,
                marginBottom: "20px",
              }}
            >
              {editando
                ? "Solo tú puedes editar esta veterinaria. Actualiza los campos que necesites."
                : "El RUC es requerido para verificar la legitimidad del registro."}
            </p>

            <Formulario
              usuarioActual={usuarioActual}
              editando={editando}
              onGuardado={handleGuardado}
              onCancelar={handleCancelar}
            />
          </div>
        )}

        {/* ── PANTALLA: MAPA + LISTADO CERCANAS ──────────────────────────── */}
        {pantallaActual === "mapa" && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            {/* Mapa */}
            <div
              style={{
                background: p.blanco,
                borderRadius: "20px",
                border: "1.5px solid #e2d3be",
                padding: "20px",
              }}
            >
              <h2
                style={{
                  fontWeight: 900,
                  fontSize: "15px",
                  color: p.primario,
                  marginBottom: "12px",
                }}
              >
                Veterinarias cercanas
              </h2>

              <button
                onClick={() => setUsandoUbicacion(!usandoUbicacion)}
                style={{
                  fontSize: "12px",
                  fontWeight: 800,
                  padding: "6px 14px",
                  borderRadius: "20px",
                  border: "none",
                  cursor: "pointer",
                  marginBottom: "12px",
                  background: usandoUbicacion ? p.borde : p.fondo,
                  color: usandoUbicacion ? "#fff" : p.texto,
                }}
              >
                {usandoUbicacion ? "Usando mi ubicación" : "Usar mi ubicación"}
              </button>

              <div
                style={{
                  height: "320px",
                  borderRadius: "14px",
                  overflow: "hidden",
                  border: "1.5px solid #e2d3be",
                  marginBottom: "12px",
                }}
              >
                <MapContainer
                  center={[ubicacionUsuario.lat, ubicacionUsuario.lng]}
                  zoom={14}
                  style={{ height: "100%", width: "100%" }}
                  scrollWheelZoom={false}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap"
                  />
                  {cercanasFiltradas.map((lugar) => (
                    <Marker
                      key={lugar.id}
                      position={[lugar.lat, lugar.lng]}
                      icon={makeIcon(puedeEditar(lugar))}
                    >
                      <Popup>
                        <div style={{ fontFamily: "sans-serif", minWidth: "170px" }}>
                          <div
                            style={{
                              fontWeight: 900,
                              fontSize: "13px",
                              color: p.texto,
                            }}
                          >
                            {lugar.nombre}
                          </div>
                          <div
                            style={{
                              fontSize: "11px",
                              color: "#888",
                              marginBottom: "6px",
                            }}
                          >
                            {lugar.direccion}
                          </div>
                          {lugar.ruc && (
                            <div
                              style={{
                                fontSize: "10px",
                                color: p.exito,
                                fontWeight: 700,
                                marginBottom: "6px",
                              }}
                            >
                              ✓ Registrado con RUC
                            </div>
                          )}
                          {lugar.telefono && (
                            <div style={{ fontSize: "11px", marginBottom: "4px" }}>
                              📞 {lugar.telefono}
                            </div>
                          )}
                          {lugar.horario && (
                            <div style={{ fontSize: "11px", marginBottom: "8px" }}>
                              🕐 {lugar.horario}
                            </div>
                          )}
                          {/* Galería mini en popup */}
                          {lugar.imagenes && lugar.imagenes.length > 0 && (
                            <div
                              style={{
                                display: "flex",
                                gap: "4px",
                                marginBottom: "8px",
                              }}
                            >
                              {lugar.imagenes.slice(0, 3).map((img, i) => (
                                <img
                                  key={i}
                                  src={img}
                                  alt=""
                                  style={{
                                    width: "40px",
                                    height: "40px",
                                    objectFit: "cover",
                                    borderRadius: "6px",
                                  }}
                                />
                              ))}
                            </div>
                          )}
                          <div
                            style={{ display: "flex", gap: "6px", marginTop: "6px" }}
                          >
                            <button
                              onClick={() =>
                                window.open(
                                  `https://www.google.com/maps/dir/?api=1&destination=${lugar.lat},${lugar.lng}`,
                                  "_blank"
                                )
                              }
                              style={btnStyle(p.borde)}
                            >
                              Ver ruta
                            </button>
                            {puedeEditar(lugar) && (
                              <>
                                <button
                                  onClick={() => handleEditar(lugar)}
                                  style={btnStyle(p.primario)}
                                >
                                  ✏️ Editar
                                </button>
                                <button
                                  onClick={() => handleEliminar(lugar.id)}
                                  style={btnStyle(p.peligro)}
                                >
                                  🗑️
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>

              <input
                type="text"
                placeholder="Buscar por nombre o dirección..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1.5px solid #e2d3be",
                  background: "#f8f4ec",
                  fontSize: "13px",
                  color: p.texto,
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                  outline: "none",
                }}
              />

              {/* Leyenda */}
              <div
                style={{
                  display: "flex",
                  gap: "14px",
                  marginTop: "10px",
                  fontSize: "11px",
                  color: p.textoSub,
                }}
              >
                <span>🟠 Tu veterinaria</span>
                <span>🔵 Otras veterinarias</span>
              </div>
            </div>

            {/* Listado */}
            <div
              style={{
                background: p.blanco,
                borderRadius: "20px",
                border: "1.5px solid #e2d3be",
                padding: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "14px",
                }}
              >
                <h2
                  style={{
                    fontWeight: 900,
                    fontSize: "15px",
                    color: p.primario,
                    margin: 0,
                  }}
                >
                  Resultados cercanos
                </h2>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 800,
                    padding: "3px 10px",
                    borderRadius: "20px",
                    background: p.primario,
                    color: "#fff",
                  }}
                >
                  {cercanasFiltradas.length} encontrados
                </span>
              </div>

              {cargando ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "40px 0",
                    color: p.textoSub,
                  }}
                >
                  Cargando...
                </div>
              ) : cercanasFiltradas.length === 0 ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "40px 0",
                    color: p.textoSub,
                  }}
                >
                  <p style={{ fontWeight: 800 }}>No hay resultados</p>
                  <p style={{ fontSize: "12px" }}>
                    Prueba cambiando el filtro o la búsqueda
                  </p>
                </div>
              ) : (
                <div style={{ maxHeight: "480px", overflowY: "auto", paddingRight: "4px" }}>
                  {cercanasFiltradas.map((v) => (
                    <TarjetaVet
                      key={v.id}
                      v={v}
                      esMia={puedeEditar(v)}
                      onEditar={handleEditar}
                      onEliminar={handleEliminar}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── PANTALLA: MIS VETERINARIAS ──────────────────────────────────── */}
        {pantallaActual === "mis" && (
          <div
            style={{
              background: p.blanco,
              borderRadius: "20px",
              border: "1.5px solid #e2d3be",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "18px",
              }}
            >
              <div>
                <h2
                  style={{
                    fontWeight: 900,
                    fontSize: "17px",
                    color: p.texto,
                    margin: 0,
                  }}
                >
                  Mis veterinarias registradas
                </h2>
                <p
                  style={{
                    fontSize: "12px",
                    color: p.textoSub,
                    marginTop: "3px",
                  }}
                >
                  Solo tú puedes ver los botones de editar y eliminar tus registros.
                </p>
              </div>
              <button onClick={handleNuevo} style={btnStyle(p.primario)}>
                + Nueva
              </button>
            </div>

            {/* Buscador */}
            <input
              type="text"
              placeholder="Buscar en mis veterinarias..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "10px",
                border: "1.5px solid #e2d3be",
                background: "#f8f4ec",
                fontSize: "13px",
                color: p.texto,
                fontFamily: "inherit",
                boxSizing: "border-box",
                outline: "none",
                marginBottom: "16px",
              }}
            />

            {misFiltradas.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  color: p.textoSub,
                }}
              >
                <div style={{ fontSize: "48px", marginBottom: "10px" }}></div>
                <p style={{ fontWeight: 800, fontSize: "15px" }}>
                  Aún no tienes veterinarias registradas
                </p>
                <p style={{ fontSize: "13px", marginBottom: "20px" }}>
                  Registra tu veterinaria para que aparezcas en el mapa y
                  los usuarios puedan encontrarte.
                </p>
                <button
                  onClick={handleNuevo}
                  style={{
                    ...btnStyle(p.primario),
                    padding: "12px 24px",
                    fontSize: "13px",
                    borderRadius: "14px",
                  }}
                >
                  + Registrar mi veterinaria
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                  gap: "12px",
                }}
              >
                {misFiltradas.map((v) => (
                  <TarjetaVet
                    key={v.id}
                    v={v}
                    esMia={true}
                    onEditar={handleEditar}
                    onEliminar={handleEliminar}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}