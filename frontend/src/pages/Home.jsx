import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

// Importa tus imágenes desde assets
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import loadingImg from "../assets/loading.jpg";

export default function Home() {
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [displayStats, setDisplayStats] = useState({ found: 0, reports: 0, accuracy: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [typedIndex, setTypedIndex] = useState(0);
  const carouselIntervalRef = useRef(null);

  const fullText = "CADA MASCOTA MERECE VOLVER A CASA";

  // ==========================================
  // PALETA DE COLORES
  // ==========================================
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
    footerBg: "#0c5962"
  };

  const [comments, setComments] = useState([
    { id: 1, name: "María Gómez", rating: 5, text: "Gracias a Paw Finder recuperé a mi perrita Luna en solo 2 horas. Excelente plataforma", date: "hace 3 días", avatar: "MG" },
    { id: 2, name: "Carlos Ruiz", rating: 5, text: "Muy útil para reportar avistamientos. La comunidad es muy activa y solidaria", date: "hace 1 semana", avatar: "CR" },
    { id: 3, name: "Ana Torres", rating: 4, text: "Buena interfaz y fácil de usar. Me gustaría más filtros en el mapa", date: "hace 2 semanas", avatar: "AT" },
    { id: 4, name: "Javier Méndez", rating: 5, text: "Encontré a mi gato Simón gracias a un aviso que alguien publicó aquí", date: "hace 3 semanas", avatar: "JM" },
  ]);

  const carouselImages = [img1, img2, img3, img4, img5];

  const carouselMessages = [
    "CADA MASCOTA MERECE VOLVER A CASA",
    "JUNTOS PODEMOS HACER LA DIFERENCIA",
    "REPORTA, COMPARTE, ENCUENTRA",
    "LA COMUNIDAD ES NUESTRA FUERZA",
    "PUNO UNIDO POR SUS MASCOTAS"
  ];

  const petStories = [
    {
      id: 1,
      name: "Luna",
      type: "Golden Retriever",
      image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&h=600&fit=crop",
      story: "Luna se perdió cerca del mercado central. Gracias a 3 reportes de vecinos, fue encontrada en solo 24 horas.",
      found: true,
      location: "Puno - Centro",
      daysFound: 1
    },
    {
      id: 2,
      name: "Max",
      type: "Jack Russell Terrier",
      image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=500&h=600&fit=crop",
      story: "Max escapó por una puerta abierta en la zona norte. Un usuario reportó su avistamiento y su dueño lo recuperó esa misma noche.",
      found: true,
      location: "Puno - Zona Norte",
      daysFound: 0
    },
    {
      id: 3,
      name: "Rocky",
      type: "Pastor Alemán",
      image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=500&h=600&fit=crop",
      story: "Rocky se perdió durante un paseo cerca del estadio. La comunidad se movilizó rápidamente y en solo 4 horas estaba de vuelta.",
      found: true,
      location: "Puno - Estadio",
      daysFound: 0
    },
  ];

  // Huellas flotantes con movimiento sutil
  const floatingPaws = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 15,
    duration: 20 + Math.random() * 20,
    size: 15 + Math.random() * 35,
    opacity: 0.03 + Math.random() * 0.05
  }));

  // Función para animar números desde 0 hasta el objetivo
  const animateNumber = (target, setter, duration = 2000) => {
    let startTime = null;
    const startValue = 0;

    const animate = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const currentValue = Math.floor(progress * target);
      setter(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setter(target);
      }
    };

    requestAnimationFrame(animate);
  };

  useEffect(() => {
    // Typing effect para el carrusel
    if (typedIndex < fullText.length) {
      const timer = setTimeout(() => {
        setTypedText(prev => prev + fullText[typedIndex]);
        setTypedIndex(prev => prev + 1);
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [typedIndex]);

  const addComment = () => {
    if (newComment.trim() === "") return;
    const newCommentObj = {
      id: comments.length + 1,
      name: "Tú",
      rating: newRating,
      text: newComment,
      date: "ahora mismo",
      avatar: "TU",
    };
    setComments([newCommentObj, ...comments]);
    setNewComment("");
    setNewRating(5);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    // Iniciar animaciones de números
    animateNumber(1247, (val) => setDisplayStats(prev => ({ ...prev, found: val })));
    animateNumber(3891, (val) => setDisplayStats(prev => ({ ...prev, reports: val })));
    animateNumber(94, (val) => setDisplayStats(prev => ({ ...prev, accuracy: val })));

    const startCarousel = () => {
      carouselIntervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
        setTypedText("");
        setTypedIndex(0);
      }, 6000);
    };

    startCarousel();

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(timer);
      if (carouselIntervalRef.current) {
        clearInterval(carouselIntervalRef.current);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleIndicatorClick = (index) => {
    setCurrentImageIndex(index);
    setTypedText("");
    setTypedIndex(0);
    if (carouselIntervalRef.current) {
      clearInterval(carouselIntervalRef.current);
      carouselIntervalRef.current = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
        setTypedText("");
        setTypedIndex(0);
      }, 6000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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
            <div className="absolute inset-0 rounded-full border-4 border-t-transparent animate-spin" style={{ borderColor: colors.naranjaPrincipal, borderTopColor: 'transparent' }}></div>
          </div>
          <div className="flex gap-3 justify-center">
            <div className="w-4 h-4 rounded-full animate-bounce" style={{ backgroundColor: colors.naranjaPrincipal, animationDelay: '0s' }}></div>
            <div className="w-4 h-4 rounded-full animate-bounce" style={{ backgroundColor: colors.naranjaClaro, animationDelay: '0.2s' }}></div>
            <div className="w-4 h-4 rounded-full animate-bounce" style={{ backgroundColor: colors.celesteVerdoso, animationDelay: '0.4s' }}></div>
          </div>
          <p className="mt-6 text-2xl font-semibold text-white animate-pulse">Cargando Paw Finder</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden"
      style={{
        background: `linear-gradient(135deg, ${colors.azulOscuro} 0%, ${colors.azulMedio} 25%, ${colors.celesteVerdoso} 50%, ${colors.naranjaPrincipal} 75%, ${colors.mostaza} 100%)`,
        fontFamily: "'Montserrat', sans-serif"
      }}>

      {/* Fondo con huellitas flotantes súper sutiles */}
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

      {/* Hero Section - Título movido ligeramente hacia arriba */}
      <div id="home" className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-8 md:pt-16 md:pb-12">
        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* Columna Izquierda */}
          <div className="flex-1 text-center md:text-left">
            {/* Letra PAW FINDER con tamaño reducido */}
            <div className="relative inline-block md:inline-block mb-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-[0.15em] leading-tight"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: colors.blanco,
                  textShadow: `0 0 20px ${colors.naranjaPrincipal}80, 0 0 40px ${colors.mostaza}40`,
                  letterSpacing: '0.1em'
                }}>
                PAW
              </h1>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-[0.15em] leading-tight mt-1"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: colors.blanco,
                  textShadow: `0 0 20px ${colors.naranjaPrincipal}80, 0 0 40px ${colors.mostaza}40`,
                  letterSpacing: '0.1em'
                }}>
                FINDER
              </h1>
              {/* Línea decorativa mejorada */}
              <div className="absolute -bottom-3 left-1/4 w-1/2 h-0.5 bg-gradient-to-r from-transparent via-naranjaPrincipal to-transparent animate-line-run"></div>
            </div>

            <p className="text-base md:text-lg mb-3 font-light tracking-wide animate-pulse-slow"
              style={{ color: colors.naranjaClaro }}>
              Pet Lovers | Desde 2016
            </p>
            <p className="text-lg md:text-xl mb-3 leading-relaxed font-light"
              style={{ color: colors.blanco }}>
              Uniendo corazones y patitas
            </p>
            <p className="text-sm md:text-base max-w-md mx-auto md:mx-0 leading-relaxed mb-6"
              style={{ color: colors.blanco }}>
              Conectamos a dueños con sus mascotas perdidas mediante tecnología avanzada,
              reportes en tiempo real y una comunidad solidaria en Puno.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={() => navigate("/mapa")}
                className="group relative px-6 py-3 rounded-xl font-bold text-base overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl"
                style={{ background: `linear-gradient(135deg, ${colors.naranjaPrincipal}, ${colors.mostaza})` }}
              >
                <span className="relative z-10 text-white flex items-center justify-center gap-2">
                  <span>Ver Mapa de Avistamientos</span>
                  <span className="transition-all duration-300 group-hover:translate-x-2 group-hover:scale-125">→</span>
                </span>
                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 skew-x-12"></div>
              </button>

              <button
                onClick={() => navigate("/reportes")}
                className="px-6 py-3 rounded-xl font-bold text-base transition-all duration-500 hover:scale-105 hover:shadow-2xl relative overflow-hidden group"
                style={{
                  backgroundColor: colors.azulMedio,
                  color: colors.blanco,
                  border: `2px solid ${colors.naranjaPrincipal}`
                }}
              >
                <span className="relative z-10">Reportar Mascota</span>
                <div className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
              </button>
            </div>

            {/* Métricas rápidas */}
            <div className="mt-10 flex gap-8 justify-center md:justify-start">
              {[
                { value: "98%", label: "Satisfacción" },
                { value: "24/7", label: "Soporte" },
                { value: "100%", label: "Gratuito" }
              ].map((item, i) => (
                <div key={i} className="text-center transform transition-all duration-500 hover:scale-110 hover:-translate-y-2 group cursor-default" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="text-2xl md:text-3xl font-black group-hover:text-shadow-glow transition-all duration-300" style={{ color: colors.naranjaPrincipal }}>{item.value}</div>
                  <div className="text-xs text-white/70 group-hover:text-white transition-colors duration-300">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Carrusel con efecto typing */}
          <div className="flex-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 transition-all duration-500 hover:scale-105 hover:rotate-1 group"
              style={{ borderColor: colors.naranjaPrincipal }}>

              <div className="relative h-80 md:h-[450px] overflow-hidden">
                <img
                  src={carouselImages[currentImageIndex]}
                  alt="Mascota"
                  className="w-full h-full object-cover transition-transform duration-10000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* Esquinas decorativas */}
                <div className="absolute top-4 left-4 w-12 h-12 border-t-3 border-l-3 animate-pulse-slow" style={{ borderColor: colors.naranjaPrincipal, borderWidth: '3px' }}></div>
                <div className="absolute top-4 right-4 w-12 h-12 border-t-3 border-r-3 animate-pulse-slow" style={{ borderColor: colors.naranjaPrincipal, borderWidth: '3px', animationDelay: '0.5s' }}></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 border-b-3 border-l-3 animate-pulse-slow" style={{ borderColor: colors.naranjaPrincipal, borderWidth: '3px', animationDelay: '1s' }}></div>
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b-3 border-r-3 animate-pulse-slow" style={{ borderColor: colors.naranjaPrincipal, borderWidth: '3px', animationDelay: '1.5s' }}></div>
              </div>

              {/* Mensaje con efecto de máquina de escribir */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <div className="text-white text-center font-bold text-xl md:text-2xl tracking-wider"
                  style={{ fontFamily: "'DM Sans', sans-serif", textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
                  {currentImageIndex === 0 ? typedText : carouselMessages[currentImageIndex]}
                  {currentImageIndex === 0 && typedIndex < fullText.length && (
                    <span className="inline-block w-0.5 h-6 bg-white ml-1 animate-blink"></span>
                  )}
                </div>
                <div className="w-20 h-1 mx-auto mt-3 rounded-full animate-pulse" style={{ backgroundColor: colors.naranjaPrincipal }}></div>
              </div>

              {/* Indicadores */}
              <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleIndicatorClick(idx)}
                    className={`transition-all duration-300 rounded-full ${idx === currentImageIndex
                      ? "w-10 h-1.5 shadow-lg"
                      : "w-1.5 h-1.5 bg-white/40 hover:bg-white/80"
                      }`}
                    style={{ backgroundColor: idx === currentImageIndex ? colors.naranjaPrincipal : undefined }}
                  />
                ))}
              </div>

              {/* Flechas */}
              <button
                onClick={() => {
                  setCurrentImageIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
                  setTypedText("");
                  setTypedIndex(0);
                  if (carouselIntervalRef.current) {
                    clearInterval(carouselIntervalRef.current);
                    carouselIntervalRef.current = setInterval(() => {
                      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
                      setTypedText("");
                      setTypedIndex(0);
                    }, 6000);
                  }
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all hover:scale-110 text-xl backdrop-blur-sm opacity-0 group-hover:opacity-100"
              >
                ‹
              </button>
              <button
                onClick={() => {
                  setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
                  setTypedText("");
                  setTypedIndex(0);
                  if (carouselIntervalRef.current) {
                    clearInterval(carouselIntervalRef.current);
                    carouselIntervalRef.current = setInterval(() => {
                      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
                      setTypedText("");
                      setTypedIndex(0);
                    }, 6000);
                  }
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full w-10 h-10 flex items-center justify-center transition-all hover:scale-110 text-xl backdrop-blur-sm opacity-0 group-hover:opacity-100"
              >
                ›
              </button>

              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5 text-xs text-white">
                {currentImageIndex + 1} / {carouselImages.length}
              </div>
            </div>

            {/* Miniaturas */}
            <div className="flex justify-center gap-2 mt-3">
              {carouselImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentImageIndex(idx);
                    setTypedText("");
                    setTypedIndex(0);
                    if (carouselIntervalRef.current) {
                      clearInterval(carouselIntervalRef.current);
                      carouselIntervalRef.current = setInterval(() => {
                        setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
                        setTypedText("");
                        setTypedIndex(0);
                      }, 6000);
                    }
                  }}
                  className={`relative w-12 h-10 rounded-md overflow-hidden transition-all duration-300 ${idx === currentImageIndex ? 'ring-2 scale-110' : 'opacity-60 hover:opacity-100'
                    }`}
                  style={{ ringColor: colors.naranjaPrincipal }}
                >
                  <img src={img} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { value: displayStats.found, label: "Mascotas Encontradas", target: 1247, suffix: "", meta: "Meta: 2,500 para 2026" },
            { value: displayStats.reports, label: "Reportes Activos", target: 3891, suffix: "", meta: "+300 reportes esta semana" },
            { value: displayStats.accuracy, label: "Precisión de Matching", target: 94, suffix: "%", meta: "Tecnología IA avanzada" }
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl p-6 md:p-8 text-center border-2 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl group"
              style={{ backgroundColor: colors.beige, borderColor: colors.naranjaPrincipal }}>
              <div className="text-5xl md:text-7xl font-black tracking-tighter mb-2 group-hover:scale-110 transition-transform duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif", color: colors.naranjaPrincipal, lineHeight: "1" }}>
                {stat.value.toLocaleString()}{stat.suffix}
              </div>
              <div className="text-xs md:text-sm font-black tracking-wider uppercase mb-3" style={{ color: colors.azulOscuro }}>
                {stat.label}
              </div>
              <div className="h-1.5 bg-gray-300 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-1000 group-hover:opacity-80" style={{ width: `${(stat.value / stat.target) * 100}%`, backgroundColor: colors.naranjaPrincipal }} />
              </div>
              <p className="text-xs mt-2 opacity-60" style={{ color: colors.azulOscuro }}>{stat.meta}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Historias de éxito */}
      <div id="stories" className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-center mb-12 tracking-tight animate-title"
          style={{ fontFamily: "'DM Sans', sans-serif", color: colors.beige, textShadow: "2px 2px 4px rgba(0,0,0,0.2)" }}>
          Historias de éxito
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {petStories.map((pet, idx) => (
            <div
              key={pet.id}
              className="rounded-2xl overflow-hidden border-2 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl group"
              style={{ backgroundColor: colors.beige, borderColor: colors.celesteVerdoso }}
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white transform transition-all duration-300 group-hover:scale-105 group-hover:rotate-3"
                  style={{ background: `linear-gradient(135deg, ${colors.naranjaPrincipal}, ${colors.mostaza})` }}
                >
                  Encontrada en {pet.daysFound === 0 ? "menos de 24h" : `${pet.daysFound} día`}
                </div>
                <div className="absolute bottom-3 right-3 bg-black/60 rounded-full px-2 py-0.5 text-xs text-white backdrop-blur-sm">
                  {pet.location}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>
              <div className="p-5 transform transition-all duration-300 group-hover:translate-y-[-4px]">
                <h3 className="text-xl md:text-2xl font-bold mb-1 group-hover:scale-105 transition-transform origin-left" style={{ color: colors.naranjaPrincipal, fontFamily: "'DM Sans', sans-serif" }}>
                  {pet.name}
                </h3>
                <p className="text-xs mb-2 font-semibold" style={{ color: colors.celesteVerdoso }}>{pet.type}</p>
                <p className="text-sm leading-relaxed" style={{ color: colors.azulOscuro }}>{pet.story}</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colors.naranjaPrincipal }}></div>
                  <span className="text-xs font-semibold" style={{ color: colors.naranjaPrincipal }}>Reencuentro exitoso</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sobre Nosotros + Misión */}
      <div id="about" className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            className="rounded-2xl p-6 border-2 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group"
            style={{ backgroundColor: colors.beige, borderColor: colors.naranjaPrincipal }}
          >
            <h3 className="text-xl md:text-2xl font-black mb-3 transition-all duration-300 group-hover:translate-x-1" style={{ color: colors.celesteVerdoso, fontFamily: "'DM Sans', sans-serif" }}>Sobre Nosotros</h3>
            <p className="text-sm leading-relaxed mb-2 transition-all duration-300" style={{ color: colors.azulOscuro }}>
              Paw Finder nació en Puno (2016) con el objetivo de utilizar la tecnología para resolver la pérdida de mascotas en nuestra región.
            </p>
            <p className="text-sm leading-relaxed mb-2 transition-all duration-300" style={{ color: colors.azulOscuro }}>
              Contamos con un equipo comprometido con el bienestar animal. Hemos desarrollado algoritmos de reconocimiento facial y un sistema de matching inteligente.
            </p>
            <p className="text-sm leading-relaxed transition-all duration-300" style={{ color: colors.azulOscuro }}>
              Hoy, cientos de familias puneñas han podido reencontrarse gracias a nuestra plataforma.
            </p>
            <div className="mt-4 pt-3 border-t flex justify-between text-xs" style={{ borderColor: colors.naranjaPrincipal + '40', color: colors.naranjaClaro }}>
              <span className="hover:scale-105 transition-transform inline-block">Fundado en 2026</span>
              <span className="hover:scale-105 transition-transform inline-block">25 colaboradores</span>
              <span className="hover:scale-105 transition-transform inline-block">Puno - Perú</span>
            </div>
          </div>

          <div
            className="rounded-2xl p-6 border-2 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group"
            style={{ backgroundColor: colors.beige, borderColor: colors.naranjaPrincipal }}
          >
            <h3 className="text-xl md:text-2xl font-black mb-3 transition-all duration-300 group-hover:translate-x-1" style={{ color: colors.celesteVerdoso, fontFamily: "'DM Sans', sans-serif" }}>Nuestra Misión</h3>
            <p className="text-sm leading-relaxed mb-2 transition-all duration-300" style={{ color: colors.azulOscuro }}>
              Conectar a dueños con sus mascotas perdidas en Puno mediante tecnología avanzada y una comunidad solidaria.
            </p>
            <p className="text-sm leading-relaxed mb-2 transition-all duration-300" style={{ color: colors.azulOscuro }}>
              <span className="font-bold" style={{ color: colors.naranjaPrincipal }}>Visión 2026:</span> Ser la plataforma líder en el sur del Perú.
            </p>
            <p className="text-sm leading-relaxed transition-all duration-300" style={{ color: colors.azulOscuro }}>
              <span className="font-bold" style={{ color: colors.naranjaPrincipal }}>Impacto social:</span> Donamos el 8% de ganancias a refugios locales.
            </p>
            <div className="mt-4 pt-3 border-t flex flex-wrap gap-2 justify-center" style={{ borderColor: colors.naranjaPrincipal + '40' }}>
              <span className="text-xs px-2 py-1 rounded-full transition-all duration-300 hover:scale-105 hover:rotate-2 cursor-default" style={{ backgroundColor: colors.naranjaPrincipal + '20', color: colors.naranjaClaro }}>Compromiso</span>
              <span className="text-xs px-2 py-1 rounded-full transition-all duration-300 hover:scale-105 hover:rotate-2 cursor-default" style={{ backgroundColor: colors.naranjaPrincipal + '20', color: colors.naranjaClaro }}>Innovación</span>
              <span className="text-xs px-2 py-1 rounded-full transition-all duration-300 hover:scale-105 hover:rotate-2 cursor-default" style={{ backgroundColor: colors.naranjaPrincipal + '20', color: colors.naranjaClaro }}>Empatía</span>
              <span className="text-xs px-2 py-1 rounded-full transition-all duration-300 hover:scale-105 hover:rotate-2 cursor-default" style={{ backgroundColor: colors.naranjaPrincipal + '20', color: colors.naranjaClaro }}>Transparencia</span>
            </div>
          </div>
        </div>
      </div>

      {/* Beneficios - Sin iconos */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-center mb-10 animate-title"
          style={{ fontFamily: "'DM Sans', sans-serif", color: colors.beige }}>
          ¿Por qué elegir Paw Finder?
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <div className="rounded-xl p-4 md:p-5 text-center border-2 transition-all duration-300 hover:-translate-y-3 hover:shadow-xl hover:rotate-1 group"
            style={{ backgroundColor: colors.beige, borderColor: colors.celesteVerdoso }}>
            <h4 className="font-bold text-sm md:text-base mb-1" style={{ color: colors.azulOscuro }}>Respuesta Rápida</h4>
            <p className="text-xs" style={{ color: colors.azulOscuro }}>Notificaciones en tiempo real</p>
          </div>
          <div className="rounded-xl p-4 md:p-5 text-center border-2 transition-all duration-300 hover:-translate-y-3 hover:shadow-xl hover:rotate-1 group"
            style={{ backgroundColor: colors.beige, borderColor: colors.celesteVerdoso }}>
            <h4 className="font-bold text-sm md:text-base mb-1" style={{ color: colors.azulOscuro }}>100% Seguro</h4>
            <p className="text-xs" style={{ color: colors.azulOscuro }}>Datos protegidos</p>
          </div>
          <div className="rounded-xl p-4 md:p-5 text-center border-2 transition-all duration-300 hover:-translate-y-3 hover:shadow-xl hover:rotate-1 group"
            style={{ backgroundColor: colors.beige, borderColor: colors.celesteVerdoso }}>
            <h4 className="font-bold text-sm md:text-base mb-1" style={{ color: colors.azulOscuro }}>Enfoque Local</h4>
            <p className="text-xs" style={{ color: colors.azulOscuro }}>Solo en Puno</p>
          </div>
          <div className="rounded-xl p-4 md:p-5 text-center border-2 transition-all duration-300 hover:-translate-y-3 hover:shadow-xl hover:rotate-1 group"
            style={{ backgroundColor: colors.beige, borderColor: colors.celesteVerdoso }}>
            <h4 className="font-bold text-sm md:text-base mb-1" style={{ color: colors.azulOscuro }}>Comunidad Activa</h4>
            <p className="text-xs" style={{ color: colors.azulOscuro }}>Miles de usuarios</p>
          </div>
        </div>
      </div>

      {/* Comentarios */}
      <div id="testimonials" className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        <div className="backdrop-blur-md rounded-2xl p-6 border-2 transition-all duration-500 hover:shadow-xl"
          style={{ backgroundColor: `${colors.azulOscuro}cc`, borderColor: colors.naranjaPrincipal }}>
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2" style={{ fontFamily: "'DM Sans', sans-serif", color: colors.naranjaPrincipal }}>
              Opiniones de la comunidad
            </h2>
            <p className="text-sm" style={{ color: colors.blanco }}>4.8 sobre 5 promedio basado en 1,247 opiniones</p>
          </div>

          <div className="mb-6 rounded-xl p-4 border transition-all duration-300 hover:shadow-md"
            style={{ backgroundColor: colors.beige, borderColor: `${colors.naranjaPrincipal}50` }}>
            <h3 className="font-bold mb-2 text-base md:text-lg" style={{ color: colors.azulOscuro }}>Deja tu opinión:</h3>
            <div className="flex gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => setNewRating(star)} className={`text-xl md:text-2xl transition-all hover:scale-125 ${star <= newRating ? "text-yellow-500" : "text-gray-400"}`}>★</button>
              ))}
            </div>
            <div className="flex gap-2 flex-col sm:flex-row">
              <input type="text" value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Cuéntanos tu experiencia..." className="flex-1 bg-white rounded-lg px-4 py-2 border focus:outline-none focus:ring-2 transition-all text-sm" style={{ borderColor: `${colors.naranjaPrincipal}50`, outlineColor: colors.naranjaPrincipal }} onKeyPress={(e) => e.key === "Enter" && addComment()} />
              <button onClick={addComment} className="font-bold px-6 py-2 rounded-lg hover:scale-105 hover:shadow-lg transition-all text-sm text-white" style={{ background: `linear-gradient(135deg, ${colors.naranjaPrincipal}, ${colors.mostaza})` }}>Enviar</button>
            </div>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar pr-1">
            {comments.map((comment) => (
              <div key={comment.id} className="bg-white rounded-lg p-3 transition-all duration-300 hover:translate-x-1 hover:shadow-md hover:scale-[1.01]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center font-bold text-xs md:text-sm text-white transition-all duration-300 hover:scale-110" style={{ background: `linear-gradient(135deg, ${colors.naranjaPrincipal}, ${colors.mostaza})` }}>{comment.avatar}</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center flex-wrap gap-1 mb-1">
                      <div><span className="font-bold text-xs md:text-sm" style={{ color: colors.azulOscuro }}>{comment.name}</span><span className="text-xs ml-2 text-gray-500">{comment.date}</span></div>
                      <div className="flex gap-0.5">{[...Array(5)].map((_, i) => (<span key={i} className={i < comment.rating ? "text-yellow-500 text-xs md:text-sm" : "text-gray-300 text-xs md:text-sm"}>★</span>))}</div>
                    </div>
                    <p className="text-gray-700 text-xs md:text-sm">{comment.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-8 py-8 md:py-12 border-t-2" style={{ backgroundColor: colors.footerBg, borderColor: colors.naranjaPrincipal }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center md:text-left">
            <div className="transform transition-all duration-300 hover:translate-y-[-4px]">
              <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: colors.naranjaPrincipal, fontFamily: "'DM Sans', sans-serif" }}>PAW FINDER</h3>
              <p className="text-xs md:text-sm italic mb-2" style={{ color: colors.naranjaClaro }}>Pet Lovers</p>
              <p className="text-xs md:text-sm text-white/80">Plataforma líder en reunificación de mascotas en Puno desde 2016.</p>
            </div>
            <div className="transform transition-all duration-300 hover:translate-y-[-4px]">
              <h4 className="font-bold mb-3 md:mb-4 text-base md:text-lg" style={{ color: colors.naranjaPrincipal }}>Enlaces</h4>
              <ul className="space-y-2 text-xs md:text-sm text-white/80">
                <li><button onClick={() => navigate("/reportes")} className="hover:translate-x-2 transition inline-block hover:text-white hover:scale-105">Reportar mascota</button></li>
                <li><button onClick={() => navigate("/mapa")} className="hover:translate-x-2 transition inline-block hover:text-white hover:scale-105">Ver mapa</button></li>
                <li><button onClick={() => navigate("/dashboard")} className="hover:translate-x-2 transition inline-block hover:text-white hover:scale-105">Dashboard</button></li>
              </ul>
            </div>
            <div className="transform transition-all duration-300 hover:translate-y-[-4px]">
              <h4 className="font-bold mb-3 md:mb-4 text-base md:text-lg" style={{ color: colors.naranjaPrincipal }}>Contacto</h4>
              <ul className="space-y-2 text-xs md:text-sm text-white/80">
                <li className="hover:text-white transition hover:scale-105 inline-block">+51 951 234 567</li><br />
                <li className="hover:text-white transition hover:scale-105 inline-block">hola@pawfinder.com</li><br />
                <li className="hover:text-white transition hover:scale-105 inline-block">Puno - Perú</li>
              </ul>
            </div>
            <div className="transform transition-all duration-300 hover:translate-y-[-4px]">
              <h4 className="font-bold mb-3 md:mb-4 text-base md:text-lg" style={{ color: colors.naranjaPrincipal }}>Horario</h4>
              <ul className="space-y-2 text-xs md:text-sm text-white/80">
                <li className="hover:text-white transition">Soporte 24/7</li>
                <li className="hover:text-white transition">Oficina: Lun-Vie 9am-6pm</li>
              </ul>
            </div>
          </div>
          <div className="text-center mt-8 md:mt-10 pt-6 border-t border-white/20 text-xs md:text-sm text-white/80">
            © 2016 - 2024 PAW FINDER | Uniendo familias puneñas, una patita a la vez
          </div>
        </div>
      </footer>

      {/* Botón scroll to top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-10 h-10 md:w-12 md:h-12 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl animate-bounce"
          style={{ backgroundColor: colors.naranjaPrincipal, color: colors.azulOscuro }}
        >
          ↑
        </button>
      )}

      <style jsx>{`
        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideRight {
          from { opacity: 0; transform: translateX(60px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.03); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        @keyframes titleGlow {
          0%, 100% { text-shadow: 2px 2px 4px rgba(0,0,0,0.2); }
          50% { text-shadow: 2px 2px 15px rgba(0,0,0,0.4); letter-spacing: 2px; }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-15px) translateX(8px); }
          50% { transform: translateY(-8px) translateX(-8px); }
          75% { transform: translateY(-22px) translateX(4px); }
        }
        @keyframes line-run {
          0% { width: 0%; opacity: 0; }
          50% { width: 100%; opacity: 1; }
          100% { width: 0%; opacity: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-slideLeft { animation: slideLeft 0.6s ease-out; }
        .animate-slideRight { animation: slideRight 0.6s ease-out; }
        .animate-bounce { animation: bounce 2s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
        .animate-pulse { animation: pulse 2s ease-in-out infinite; }
        .animate-title { animation: titleGlow 3s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow linear infinite; }
        .animate-line-run { animation: line-run 3s ease-in-out infinite; }
        .animate-blink { animation: blink 0.8s step-end infinite; }
        .animate-spin { animation: spin 1s linear infinite; }
        .text-shadow-glow { text-shadow: 0 0 10px ${colors.naranjaPrincipal}80; }
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.1); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: ${colors.naranjaPrincipal}; border-radius: 10px; }
      `}</style>
    </div>
  );
}