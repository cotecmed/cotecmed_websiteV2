import { useState, useEffect, useRef } from 'react'

type Page = 'home' | 'odontologia' | 'ibiomed'

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isHome = page === 'home'

  const navBg = scrolled || !isHome
    ? 'bg-white/95 shadow-md'
    : 'bg-transparent'
  const textColor = scrolled || !isHome ? 'text-[#1d4652]' : 'text-white'
  const logoColor = scrolled || !isHome ? 'text-[#1d4652]' : 'text-white'

  const homeLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => { setPage('home'); setMenuOpen(false) }}
          className={`font-bold text-xl tracking-tight ${logoColor} transition-colors duration-300`}
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          Co<span style={{ color: scrolled || !isHome ? '#168393' : '#c8d2d3' }}>tec</span>med
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {isHome && homeLinks.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-semibold tracking-wide hover:opacity-70 transition-opacity ${textColor}`}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { setPage('odontologia'); window.scrollTo(0, 0) }}
            className={`text-sm font-semibold tracking-wide px-3 py-1 rounded-full border transition-all ${
              page === 'odontologia'
                ? 'bg-[#168393] text-white border-[#168393]'
                : scrolled || !isHome
                  ? 'border-[#168393] text-[#168393] hover:bg-[#168393] hover:text-white'
                  : 'border-white text-white hover:bg-white/20'
            }`}
          >
            Odontología
          </button>
          <button
            onClick={() => { setPage('ibiomed'); window.scrollTo(0, 0) }}
            className={`text-sm font-semibold tracking-wide px-3 py-1 rounded-full border transition-all ${
              page === 'ibiomed'
                ? 'bg-[#1d4652] text-white border-[#1d4652]'
                : scrolled || !isHome
                  ? 'border-[#1d4652] text-[#1d4652] hover:bg-[#1d4652] hover:text-white'
                  : 'border-white text-white hover:bg-white/20'
            }`}
          >
            iBiomed
          </button>
        </div>

        {/* Hamburger */}
        <button
          className={`md:hidden flex flex-col gap-1.5 p-1 ${textColor}`}
          onClick={() => setMenuOpen(v => !v)}
        >
          <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 pb-6 flex flex-col gap-4">
          {isHome && homeLinks.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-[#1d4652] font-semibold text-sm"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { setPage('odontologia'); setMenuOpen(false); window.scrollTo(0, 0) }}
            className="text-left text-[#168393] font-semibold text-sm"
          >
            Odontología
          </button>
          <button
            onClick={() => { setPage('ibiomed'); setMenuOpen(false); window.scrollTo(0, 0) }}
            className="text-left text-[#1d4652] font-semibold text-sm"
          >
            iBiomed
          </button>
        </div>
      )}
    </nav>
  )
}

// ─── Home Page ────────────────────────────────────────────────────────────────
function HomePage({ setPage }: { setPage: (p: Page) => void }) {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFormStatus('sending')
    const data = new FormData(formRef.current!)
    try {
      await fetch('https://corsproxy.io/?https://script.google.com/macros/s/AKfycbyV7Gxlh6l5_a6l_Cx6UWYn5h8e_XjX3bGwJwNFmpWxJJtQHPXi3PCOP9bOVCRfpZNA/exec', {
        method: 'POST',
        body: data,
      })
      setFormStatus('ok')
      formRef.current?.reset()
      setTimeout(() => setFormStatus('idle'), 4000)
    } catch {
      setFormStatus('err')
    }
  }

  const services = [
    {
      icon: '🔧',
      title: 'Mantenimiento Preventivo y Correctivo',
      desc: 'Planes y ejecución para preservar y restaurar la funcionalidad de los equipos médicos, con registros post-servicio y pruebas de verificación.',
    },
    {
      icon: '📋',
      title: 'Tecnovigilancia',
      desc: 'Gestión, monitoreo y reporte de eventos adversos relacionados con dispositivos médicos, conforme a la normativa vigente.',
    },
    {
      icon: '🏥',
      title: 'Ingeniería Clínica / Habilitación',
      desc: 'Asesoría técnica para la calificación de espacios clínicos e integración segura de equipos biomédicos.',
    },
    {
      icon: '🔍',
      title: 'Asesoramiento y Auditoría',
      desc: 'Evaluaciones técnicas y auditorías para identificar riesgos, brechas de cumplimiento y oportunidades de mejora.',
    },
    {
      icon: '💼',
      title: 'Asesoría Comercial',
      desc: 'Apoyo en selección de equipos, negociación con proveedores y diseño de soluciones optimizadas.',
    },
  ]

  return (
    <>
      {/* ── Hero ── */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center text-white overflow-hidden"
        style={{
          background: 'linear-gradient(145deg, #1d4652 0%, #168393 55%, #0e6b78 100%)',
        }}
      >
        {/* Geometric pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-white/15 text-sm font-semibold tracking-widest uppercase text-[#c8d2d3]">
            Ingeniería Biomédica · Colombia
          </span>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Servicios de Mantenimiento<br />
            <span style={{ color: '#c8d2d3' }}>Biomédico y Tecnovigilancia</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Cuidamos la tecnología que cuida de la vida.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <a
              href="https://wa.me/573146210397"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white text-[#1d4652] font-bold text-sm tracking-wide hover:bg-[#c8d2d3] transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="mailto:cotecmedcol@gmail.com"
              className="px-6 py-3 rounded-full border-2 border-white text-white font-bold text-sm tracking-wide hover:bg-white/15 transition-colors"
            >
              Escríbenos
            </a>
          </div>

          {/* Featured pills */}
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => { setPage('odontologia'); window.scrollTo(0, 0) }}
              className="group flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/10 border border-white/25 hover:bg-white/20 transition-all"
            >
              <span className="text-2xl">🦷</span>
              <div className="text-left">
                <div className="text-xs text-white/60 uppercase tracking-widest">Nuevo servicio</div>
                <div className="font-bold text-white">Odontología</div>
              </div>
              <span className="ml-1 text-white/50 group-hover:translate-x-1 transition-transform">→</span>
            </button>
            <button
              onClick={() => { setPage('ibiomed'); window.scrollTo(0, 0) }}
              className="group flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/10 border border-white/25 hover:bg-white/20 transition-all"
            >
              <span className="text-2xl">💻</span>
              <div className="text-left">
                <div className="text-xs text-white/60 uppercase tracking-widest">Plataforma digital</div>
                <div className="font-bold text-white">iBiomed</div>
              </div>
              <span className="ml-1 text-white/50 group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 80L60 68C120 56 240 32 360 26.7C480 21.3 600 34.7 720 42.7C840 50.7 960 53.3 1080 48C1200 42.7 1320 29.3 1380 22.7L1440 16V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="#f5f8f9"/>
          </svg>
        </div>
      </section>

      {/* ── Nosotros ── */}
      <section id="nosotros" className="py-24 bg-[#f5f8f9]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#168393] mb-3 block">Quiénes somos</span>
            <h2 className="text-4xl font-black text-[#1d4652] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Ingeniería al servicio<br />de la salud
            </h2>
            <p className="text-[#4a6572] text-lg leading-relaxed mb-5">
              Cotecmed es un equipo de ingenieros biomédicos comprometidos con el mantenimiento, tecnovigilancia y gestión de equipos médicos en Colombia. Trabajamos para que la tecnología clínica opere con seguridad, precisión y continuidad.
            </p>
            <p className="text-[#4a6572] leading-relaxed mb-8">
              Nuestra misión es garantizar que cada equipo médico funcione en óptimas condiciones, respaldando la calidad del cuidado al paciente y el cumplimiento normativo de las instituciones de salud.
            </p>
          </div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
              <img
                src="img/img1.jpg"
                alt="Equipo Cotecmed en campo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Servicios Destacados ── */}
      <section className="py-20 bg-[#1d4652]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest uppercase text-[#c8d2d3] mb-3 block">Servicios principales</span>
            <h2 className="text-4xl font-black text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Nuestras líneas estratégicas
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Odontología card */}
            <button
              onClick={() => { setPage('odontologia'); window.scrollTo(0, 0) }}
              className="group relative overflow-hidden rounded-3xl p-8 text-left transition-transform hover:-translate-y-1"
              style={{ background: 'linear-gradient(135deg, #168393 0%, #0e6b78 100%)' }}
            >
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-12 translate-x-12" />
              <div className="text-5xl mb-5">🦷</div>
              <h3 className="text-2xl font-black text-white mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Odontología
              </h3>
              <p className="text-white/75 leading-relaxed mb-6">
                Mantenimiento especializado de unidades odontológicas, piezas de mano, autoclaves, escalers y más. Asesoría y adquisición de equipos para su consultorio.
              </p>
              <span className="inline-flex items-center gap-2 text-white font-bold text-sm group-hover:gap-3 transition-all">
                Ver más <span>→</span>
              </span>
            </button>

            {/* iBiomed card */}
            <button
              onClick={() => { setPage('ibiomed'); window.scrollTo(0, 0) }}
              className="group relative overflow-hidden rounded-3xl p-8 text-left transition-transform hover:-translate-y-1"
              style={{ background: 'linear-gradient(135deg, #0f3545 0%, #1d4652 100%)' }}
            >
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-12 translate-x-12" />
              <div className="text-5xl mb-5">💻</div>
              <h3 className="text-2xl font-black text-white mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                iBiomed
              </h3>
              <p className="text-white/75 leading-relaxed mb-6">
                Plataforma digital de gestión biomédica desarrollada por Cotecmed. Control de inventario, solicitudes de mantenimiento, hojas de vida virtuales y mucho más.
              </p>
              <span className="inline-flex items-center gap-2 text-white font-bold text-sm group-hover:gap-3 transition-all">
                Conocer plataforma <span>→</span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ── Servicios ── */}
      <section id="servicios" className="py-24 bg-[#f5f8f9]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest uppercase text-[#168393] mb-3 block">Lo que hacemos</span>
            <h2 className="text-4xl font-black text-[#1d4652]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Nuestros servicios
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(s => (
              <div
                key={s.title}
                className="bg-white rounded-2xl p-7 shadow-sm border border-[#e5eef0] hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="text-lg font-bold text-[#1d4652] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>{s.title}</h3>
                <p className="text-[#4a6572] text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contacto ── */}
      <section id="contacto" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#168393] mb-3 block">Contáctanos</span>
            <h2 className="text-4xl font-black text-[#1d4652] mb-6" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              ¿Hablamos?
            </h2>
            <p className="text-[#4a6572] leading-relaxed mb-10">
              Estamos listos para atender tus necesidades de mantenimiento biomédico. Escríbenos y te responderemos a la brevedad.
            </p>
            <div className="flex flex-col gap-5">
              <a href="mailto:cotecmedcol@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#e8f4f6] flex items-center justify-center text-[#168393] text-xl group-hover:bg-[#168393] group-hover:text-white transition-colors">
                  ✉️
                </div>
                <div>
                  <div className="text-xs text-[#4a6572]">Correo</div>
                  <div className="font-semibold text-[#1d4652]">cotecmedcol@gmail.com</div>
                </div>
              </a>
              <a href="https://wa.me/573146210397" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-[#e8f4f6] flex items-center justify-center text-[#168393] text-xl group-hover:bg-[#168393] group-hover:text-white transition-colors">
                  📱
                </div>
                <div>
                  <div className="text-xs text-[#4a6572]">WhatsApp</div>
                  <div className="font-semibold text-[#1d4652]">314 621 0397</div>
                </div>
              </a>
            </div>
          </div>
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
            {[
              { name: 'nombre', label: 'Nombre completo', type: 'text' },
              { name: 'correo', label: 'Correo electrónico', type: 'email' },
              { name: 'telefono', label: 'Teléfono', type: 'tel' },
              { name: 'asunto', label: 'Asunto', type: 'text' },
            ].map(f => (
              <div key={f.name}>
                <label className="block text-xs font-semibold text-[#1d4652] mb-1 uppercase tracking-wide">{f.label}</label>
                <input
                  type={f.type}
                  name={f.name}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-[#d0e4e8] bg-[#f5f8f9] text-[#1f2937] text-sm focus:outline-none focus:border-[#168393] focus:ring-2 focus:ring-[#168393]/20 transition-all"
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-semibold text-[#1d4652] mb-1 uppercase tracking-wide">Mensaje</label>
              <textarea
                name="mensaje"
                rows={4}
                required
                className="w-full px-4 py-3 rounded-xl border border-[#d0e4e8] bg-[#f5f8f9] text-[#1f2937] text-sm focus:outline-none focus:border-[#168393] focus:ring-2 focus:ring-[#168393]/20 transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={formStatus === 'sending'}
              className="px-8 py-3 rounded-full bg-[#168393] text-white font-bold text-sm tracking-wide hover:bg-[#1d4652] transition-colors disabled:opacity-50"
            >
              {formStatus === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
            </button>
            {formStatus === 'ok' && <p className="text-green-600 text-sm font-medium">¡Mensaje enviado! Te contactaremos pronto.</p>}
            {formStatus === 'err' && <p className="text-red-500 text-sm font-medium">Error al enviar. Inténtalo de nuevo.</p>}
          </form>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#1d4652] text-[#c8d2d3] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-black text-lg text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Co<span className="text-[#c8d2d3]">tec</span>med
          </span>
          <p className="text-sm text-center">© 2025 Cotecmed — Todos los derechos reservados.</p>
          <div className="flex gap-4 text-sm">
            <a href="mailto:cotecmedcol@gmail.com" className="hover:text-white transition-colors">cotecmedcol@gmail.com</a>
          </div>
        </div>
      </footer>
    </>
  )
}

// ─── Odontología Page ─────────────────────────────────────────────────────────
function OdontologiaPage({ setPage }: { setPage: (p: Page) => void }) {
  const equipos = [
    { icon: '🦷', name: 'Unidades Odontológicas', desc: 'Mantenimiento preventivo y correctivo de unidades odontológicas completas. Revisión de sistemas hidráulico, eléctrico y neumático para garantizar el funcionamiento óptimo.' },
    { icon: '⚙️', name: 'Piezas de Mano', desc: 'Revisión, mantenimiento, lubricación y reparación de piezas de mano de alta y baja velocidad, micromotores y contraángulos. Contáctanos también para adquisición de nuevas piezas.' },
    { icon: '♨️', name: 'Autoclaves', desc: 'Mantenimiento y calibración de autoclaves para garantizar ciclos de esterilización seguros y eficientes. Validación y certificación de ciclos conforme a la normativa vigente.' },
    { icon: '🔊', name: 'Escalers', desc: 'Mantenimiento y ajuste de escalers ultrasónicos y piezoeléctricos. Calibración de frecuencia y revisión de insertos para garantizar resultados clínicos óptimos.' },
    { icon: '💡', name: 'Lámparas de Fotopolimerización', desc: 'Calibración de intensidad lumínica, cambio de bombillas LED y mantenimiento preventivo de lámparas de fotocurado.' },
    { icon: '🌬️', name: 'Compresores Dentales', desc: 'Revisión y mantenimiento de compresores libres de aceite y convencionales. Control de presión, filtros y sistemas de purificación de aire.' },
    { icon: '🔬', name: 'Radiología Dental', desc: 'Mantenimiento de equipos de radiografía periapical, panorámica y sensores digitales. Verificación de parámetros y dosimetría.' },
    { icon: '🧼', name: 'Equipos de Succión', desc: 'Mantenimiento de sistemas de succión central y periférica. Revisión de bombas, separadores de amalgama y tuberías.' },
  ]

  const comercial = [
    { title: 'Adquisición de Piezas de Mano', desc: 'Asesoramos en la compra de piezas de mano de marcas líderes como NSK, W&H, KaVo y Bien Air. Garantizamos autenticidad y soporte técnico posterior.' },
    { title: 'Asesoría en Unidades Odontológicas', desc: 'Orientamos al odontólogo en la selección de la unidad odontológica ideal según su especialidad, flujo de trabajo y presupuesto. Trabajamos con las principales marcas del mercado.' },
    { title: 'Compra de Equipos Nuevos', desc: 'Facilitamos la adquisición de equipos odontológicos nuevos con los mejores precios y condiciones. Tramitamos garantías, instalación y capacitación incluida.' },
    { title: 'Equipos Reacondicionados', desc: 'Ofrecemos equipos reacondicionados revisados y certificados por nuestro equipo técnico, con garantía de funcionamiento para consultorios con presupuesto ajustado.' },
    { title: 'Contratos de Mantenimiento', desc: 'Planes de mantenimiento periódico con visitas programadas, informes técnicos y atención de emergencias. Ideal para clínicas y centros odontológicos.' },
    { title: 'Capacitación Técnica', desc: 'Talleres y sesiones de capacitación para el personal de la clínica en el uso correcto, limpieza y cuidado básico de los equipos odontológicos.' },
  ]

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-32 pb-24 text-white overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #168393 0%, #1d4652 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <button
            onClick={() => { setPage('home'); window.scrollTo(0, 0) }}
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"
          >
            ← Volver al inicio
          </button>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block mb-4 px-4 py-1 rounded-full bg-white/15 text-xs font-bold tracking-widest uppercase text-[#c8d2d3]">
                Servicio especializado
              </span>
              <h1 className="text-5xl font-black mb-5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Odontología
              </h1>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                Mantenimiento técnico especializado para todos los equipos de tu consultorio u clínica odontológica. Garantizamos el funcionamiento seguro y prolongamos la vida útil de tu inversión.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/573146210397?text=Hola,%20me%20interesa%20el%20servicio%20de%20odontología"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-white text-[#1d4652] font-bold text-sm hover:bg-[#c8d2d3] transition-colors"
                >
                  Solicitar servicio
                </a>
                <a
                  href="mailto:cotecmedcol@gmail.com"
                  className="px-6 py-3 rounded-full border-2 border-white/60 text-white font-bold text-sm hover:bg-white/15 transition-colors"
                >
                  Contactar
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffbb0616e49?w=800&h=600&fit=crop&auto=format"
                  alt="Consultorio odontológico moderno con equipos especializados"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L720 0L1440 60V60H0Z" fill="#f5f8f9"/>
          </svg>
        </div>
      </section>

      {/* Equipos */}
      <section className="py-24 bg-[#f5f8f9]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest uppercase text-[#168393] mb-3 block">Cobertura técnica</span>
            <h2 className="text-4xl font-black text-[#1d4652]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Equipos que mantenemos
            </h2>
            <p className="text-[#4a6572] mt-4 max-w-xl mx-auto">
              Brindamos soporte técnico completo para el ecosistema de equipos de tu consultorio odontológico.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {equipos.map(eq => (
              <div
                key={eq.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#e5eef0] hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="text-3xl mb-4">{eq.icon}</div>
                <h3 className="font-bold text-[#1d4652] mb-2 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{eq.name}</h3>
                <p className="text-[#4a6572] text-xs leading-relaxed">{eq.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Por qué elegirnos */}
      <section className="py-20 bg-[#1d4652]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              ¿Por qué elegirnos?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              ['✅', 'Técnicos certificados', 'Personal con formación en ingeniería biomédica y equipos odontológicos'],
              ['⚡', 'Respuesta rápida', 'Atención de urgencias en menos de 24 horas para no afectar tu agenda'],
              ['📄', 'Informes técnicos', 'Registro completo de cada intervención con recomendaciones y evidencias'],
              ['🛡️', 'Garantía de servicio', 'Respaldamos cada mantenimiento con garantía sobre las tareas realizadas'],
            ].map(([icon, title, desc]) => (
              <div key={title as string} className="text-center text-white">
                <div className="text-4xl mb-3">{icon}</div>
                <h4 className="font-bold mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>{title as string}</h4>
                <p className="text-white/65 text-sm leading-relaxed">{desc as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Asesoría comercial */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest uppercase text-[#168393] mb-3 block">Más que mantenimiento</span>
            <h2 className="text-4xl font-black text-[#1d4652]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Asesoría y adquisición
            </h2>
            <p className="text-[#4a6572] mt-4 max-w-xl mx-auto">
              Te acompañamos desde la compra hasta el mantenimiento de tus equipos odontológicos.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {comercial.map(c => (
              <div
                key={c.title}
                className="rounded-2xl p-7 border border-[#e5eef0] bg-[#f5f8f9] hover:border-[#168393] hover:shadow-lg transition-all"
              >
                <h3 className="font-bold text-[#1d4652] mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>{c.title}</h3>
                <p className="text-[#4a6572] text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-white text-center"
        style={{ background: 'linear-gradient(135deg, #168393, #1d4652)' }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            ¿Listo para optimizar tu consultorio?
          </h2>
          <p className="text-white/75 mb-8 text-lg">
            Agenda una visita técnica sin costo y evaluamos el estado de tus equipos.
          </p>
          <a
            href="https://wa.me/573146210397?text=Quiero%20una%20visita%20técnica%20para%20mis%20equipos%20odontológicos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 rounded-full bg-white text-[#1d4652] font-bold hover:bg-[#c8d2d3] transition-colors"
          >
            Solicitar visita gratuita
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1d4652] text-[#c8d2d3] py-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-black text-lg text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Co<span className="text-[#c8d2d3]">tec</span>med
          </span>
          <p className="text-sm text-center">© 2025 Cotecmed — Todos los derechos reservados.</p>
          <button onClick={() => { setPage('home'); window.scrollTo(0, 0) }} className="text-sm hover:text-white transition-colors">
            ← Volver al inicio
          </button>
        </div>
      </footer>
    </>
  )
}

// ─── iBiomed Page ─────────────────────────────────────────────────────────────
function IBiomedPage({ setPage }: { setPage: (p: Page) => void }) {
  const features = [
    {
      icon: '📦',
      title: 'Control de Inventario',
      desc: 'Gestión completa del inventario de equipos biomédicos con trazabilidad total. Registra entradas, salidas, ubicaciones y estado de cada dispositivo en tiempo real.',
    },
    {
      icon: '🔧',
      title: 'Solicitud de Mantenimiento',
      desc: 'Módulo de solicitudes de mantenimiento preventivo y correctivo. Asignación automática a técnicos, seguimiento del estado y cierre con evidencias fotográficas.',
    },
    {
      icon: '📋',
      title: 'Hojas de Vida Virtuales',
      desc: 'Historial clínico-técnico completo de cada equipo. Registro de intervenciones, calibraciones, incidentes y documentos asociados en un solo lugar.',
    },
    {
      icon: '🚚',
      title: 'Gestión de Movimientos',
      desc: 'Control de traslados de equipos entre servicios, sedes o instituciones. Registro de responsables, fechas y condiciones de cada movimiento.',
    },
    {
      icon: '⚠️',
      title: 'Tecnovigilancia',
      desc: 'Reporte y seguimiento de eventos adversos e incidentes con dispositivos médicos. Integración con sistemas de reportes institucionales y regulatorios.',
    },
    {
      icon: '📊',
      title: 'Reportes e Indicadores',
      desc: 'Dashboards en tiempo real con indicadores clave de gestión biomédica: disponibilidad de equipos, cumplimiento de mantenimientos y costos operativos.',
    },
    {
      icon: '🗓️',
      title: 'Programación de Mantenimientos',
      desc: 'Calendario inteligente para la programación automática de mantenimientos preventivos según fabricante, normativa y historial del equipo.',
    },
    {
      icon: '📱',
      title: 'App Móvil para Técnicos',
      desc: 'Aplicación móvil para que los técnicos gestionen sus órdenes de trabajo, registren intervenciones y capturen evidencias desde cualquier lugar.',
    },
    {
      icon: '🔐',
      title: 'Control de Acceso y Roles',
      desc: 'Sistema de roles y permisos granulares para administradores, ingenieros biomédicos, técnicos y personal clínico. Auditoría completa de acciones.',
    },
  ]

  const benefits = [
    ['Reduce tiempos de inactividad de equipos críticos', 'Con mantenimientos programados y alertas tempranas'],
    ['Cumplimiento normativo automatizado', 'Seguimiento de resoluciones y estándares colombianos'],
    ['Trazabilidad total del parque tecnológico', 'Desde la adquisición hasta la baja del equipo'],
    ['Reducción de costos operativos', 'Optimización de recursos técnicos y presupuestos de mantenimiento'],
  ]

  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-32 pb-32 text-white overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #0f3545 0%, #1d4652 50%, #168393 100%)' }}
      >
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.5) 39px, rgba(255,255,255,0.5) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.5) 39px, rgba(255,255,255,0.5) 40px)',
        }} />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <button
            onClick={() => { setPage('home'); window.scrollTo(0, 0) }}
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm mb-8 transition-colors"
          >
            ← Volver al inicio
          </button>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block mb-4 px-4 py-1 rounded-full bg-white/15 text-xs font-bold tracking-widest uppercase text-[#c8d2d3]">
                Plataforma digital · Por Cotecmed
              </span>
              <h1 className="text-6xl font-black mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                i<span style={{ color: '#c8d2d3' }}>Biomed</span>
              </h1>
              <p className="text-white/60 text-sm font-mono mb-6 tracking-widest">GESTIÓN BIOMÉDICA INTELIGENTE</p>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                La plataforma digital creada por Cotecmed para la gestión completa del parque tecnológico biomédico de instituciones de salud en Colombia. Eficiencia, trazabilidad y cumplimiento en un solo sistema.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/573146210397?text=Quiero%20saber%20más%20sobre%20iBiomed"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-white text-[#1d4652] font-bold text-sm hover:bg-[#c8d2d3] transition-colors"
                >
                  Solicitar demo
                </a>
                <a
                  href="mailto:cotecmedcol@gmail.com?subject=iBiomed"
                  className="px-6 py-3 rounded-full border-2 border-white/60 text-white font-bold text-sm hover:bg-white/15 transition-colors"
                >
                  Más información
                </a>
              </div>
            </div>

            {/* Mock UI */}
            <div className="hidden md:block">
              <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#0f2535]">
                <div className="bg-[#0f2535] px-4 py-3 flex items-center gap-2 border-b border-white/10">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <div className="mx-auto text-xs text-white/40 font-mono">iBiomed v1.0 · Dashboard</div>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[['342', 'Equipos activos', '#168393'], ['18', 'Mant. pendientes', '#e67e22'], ['5', 'Alertas', '#e74c3c']].map(([n, l, c]) => (
                      <div key={l as string} className="bg-white/5 rounded-xl p-3 text-center">
                        <div className="text-2xl font-black" style={{ color: c as string, fontFamily: 'Montserrat, sans-serif' }}>{n as string}</div>
                        <div className="text-white/40 text-xs mt-1">{l as string}</div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-white/50 text-xs mb-3 font-mono uppercase tracking-widest">Órdenes recientes</div>
                    {[
                      ['Monitor multiparamétrico', 'Preventivo', 'Completado', '#10b981'],
                      ['Respirador mecánico', 'Correctivo', 'En proceso', '#f59e0b'],
                      ['Desfibrilador', 'Preventivo', 'Programado', '#6366f1'],
                    ].map(([eq, tipo, estado, color]) => (
                      <div key={eq as string} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                        <div>
                          <div className="text-white text-xs font-semibold">{eq as string}</div>
                          <div className="text-white/40 text-xs">{tipo as string}</div>
                        </div>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ color: color as string, backgroundColor: `${color}20` }}>
                          {estado as string}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60L720 0L1440 60V60H0Z" fill="#f5f8f9"/>
          </svg>
        </div>
      </section>

      {/* Funcionalidades */}
      <section className="py-24 bg-[#f5f8f9]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest uppercase text-[#168393] mb-3 block">Módulos del sistema</span>
            <h2 className="text-4xl font-black text-[#1d4652]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Todo lo que necesita tu área biomédica
            </h2>
            <p className="text-[#4a6572] mt-4 max-w-xl mx-auto">
              iBiomed centraliza todos los procesos de gestión biomédica en una plataforma accesible desde cualquier dispositivo.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-7 shadow-sm border border-[#e5eef0] hover:border-[#168393] hover:shadow-lg transition-all group"
              >
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-[#1d4652] mb-3 group-hover:text-[#168393] transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  {f.title}
                </h3>
                <p className="text-[#4a6572] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#168393] mb-3 block">Beneficios</span>
            <h2 className="text-4xl font-black text-[#1d4652] mb-8" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              ¿Por qué elegir<br />iBiomed?
            </h2>
            <div className="space-y-5">
              {benefits.map(([title, sub]) => (
                <div key={title} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#e8f4f6] flex items-center justify-center text-[#168393] flex-shrink-0 mt-0.5">
                    ✓
                  </div>
                  <div>
                    <div className="font-bold text-[#1d4652] mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>{title}</div>
                    <div className="text-[#4a6572] text-sm">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3] bg-[#0f2535]">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format"
                alt="Dashboard de gestión biomédica iBiomed con métricas e indicadores"
                className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-[#168393] text-white rounded-2xl px-6 py-4 shadow-xl">
              <div className="text-2xl font-black" style={{ fontFamily: 'Montserrat, sans-serif' }}>100%</div>
              <div className="text-xs text-white/80 mt-0.5">Basado en la nube</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tipos de clientes */}
      <section className="py-20 bg-[#f5f8f9]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-[#1d4652]" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Diseñado para
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              ['🏥', 'Hospitales y Clínicas', 'Gestión de grandes parques tecnológicos con múltiples servicios y sedes'],
              ['🏢', 'IPS y EPS', 'Control centralizado para redes de instituciones prestadoras de salud'],
              ['🏭', 'Distribuidores y Empresas de Mtto', 'Gestión de clientes, equipos y órdenes de trabajo'],
              ['🔬', 'Laboratorios Clínicos', 'Control de equipos analíticos, calibraciones y trazabilidad metrológica'],
            ].map(([icon, title, desc]) => (
              <div key={title as string} className="bg-white rounded-2xl p-6 shadow-sm border border-[#e5eef0] text-center">
                <div className="text-4xl mb-4">{icon}</div>
                <h4 className="font-bold text-[#1d4652] mb-2 text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{title as string}</h4>
                <p className="text-[#4a6572] text-xs leading-relaxed">{desc as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1d4652] text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-5xl mb-5">💻</div>
          <h2 className="text-4xl font-black mb-5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Solicita tu demo gratuita
          </h2>
          <p className="text-white/70 mb-8 text-lg leading-relaxed">
            Descubre cómo iBiomed puede transformar la gestión biomédica de tu institución. Agendamos una demostración personalizada sin costo.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://wa.me/573146210397?text=Quiero%20una%20demo%20de%20iBiomed"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-[#168393] text-white font-bold hover:bg-[#0fa3b1] transition-colors"
            >
              Agendar demo por WhatsApp
            </a>
            <a
              href="mailto:cotecmedcol@gmail.com?subject=Demo%20iBiomed"
              className="px-8 py-4 rounded-full border-2 border-white/40 text-white font-bold hover:bg-white/10 transition-colors"
            >
              Enviar correo
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f2535] text-[#c8d2d3] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-black text-lg text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              i<span className="text-[#c8d2d3]">Biomed</span>
            </span>
            <span className="text-[#4a6572] text-xs ml-2">by Cotecmed</span>
          </div>
          <p className="text-sm text-center">© 2025 Cotecmed — Todos los derechos reservados.</p>
          <button onClick={() => { setPage('home'); window.scrollTo(0, 0) }} className="text-sm hover:text-white transition-colors">
            ← Volver al inicio
          </button>
        </div>
      </footer>
    </>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState<Page>('home')

  return (
    <div className="min-h-screen">
      <Navbar page={page} setPage={setPage} />
      {page === 'home' && <HomePage setPage={setPage} />}
      {page === 'odontologia' && <OdontologiaPage setPage={setPage} />}
      {page === 'ibiomed' && <IBiomedPage setPage={setPage} />}
    </div>
  )
}
