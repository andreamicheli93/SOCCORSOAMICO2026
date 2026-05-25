"use client"

import { useState } from "react"
import { ArrowRight, ArrowLeft, Shield, Clock, Users, User, Phone, MessageCircle, MapPin, GraduationCap } from "lucide-react"

const MODULO_A_LINK =
  "https://docs.google.com/forms/d/e/1FAIpQLSddurd2qyny70eGLjQiTIlCoXpVIIgmdRc6VoNiFHdqDXqTeA/viewform?usp=dialog"

const MODULO_B_LINK =
  "https://docs.google.com/forms/d/e/1FAIpQLScuMr-4RcdmLuMPYS214DV7bfVSPQgNRdjIzB-w4zJY9s20jQ/viewform?usp=dialog"

const CRYPTPAD_OPERATORI =
  "https://cryptpad.fr/form/#/2/form/view/PF5IrnlF-wv0OaoVXPql5a6FEUL-AeCN+MUhznCPWZ4/p/"

const CRYPTPAD_PRIVATI =
  "https://cryptpad.fr/form/#/2/form/view/DkogK36zwSsIGt9jQ75eeLwtRFLNqIHTZlkaQ58UiIc/"

const WHATSAPP_LINK =
  "https://wa.me/393888567310?text=RICHIESTA%20PRENOTAZIONE%20TRASPORTO%0A%0ADati%20del%20Paziente%3A%0ANome%20e%20Cognome%3A%20%0ATelefono%20di%20riferimento%3A%20%0AData%20e%20Orario%20richiesto%3A%20%0APartenza%20(Indirizzo%2FOspedale)%3A%20%0AArrivo%20(Indirizzo%2FOspedale%2FReparto)%3A%20%0A%C3%88%20un%20viaggio%20di%20solo%20Andata%20o%20Andata%2BRitorno%3F%3A%20%0A%0AEsigenze%20e%20Mezzo%3A%0AIl%20paziente%20cammina%3F%3A%20%0AMezzo%20necessario%20%5BAuto%20%2F%20Mezzo%20con%20pedana%20carrozzina%20%2F%20Ambulanza%5D%3A%20%0ANote%20mediche%20(Es.%20ossigeno%2C%20barellato%2C%20ecc.)%3A%20"

export default function HomePage() {
  const [page, setPage] = useState<0 | 1 | 2 | 3>(0)
  const [pressedOperatori, setPressedOperatori] = useState(false)
  const [pressedPrivati, setPressedPrivati] = useState(false)

  const handleOpenOperatori = () => {
    setPressedOperatori(true)
    window.open(CRYPTPAD_OPERATORI, "_blank", "noopener,noreferrer")
    setTimeout(() => setPressedOperatori(false), 1500)
  }

  const handleOpenModuloA = () => {
    window.open(MODULO_A_LINK, "_blank", "noopener,noreferrer")
  }

  const handleOpenPrivati = () => {
    setPressedPrivati(true)
    window.open(CRYPTPAD_PRIVATI, "_blank", "noopener,noreferrer")
    setTimeout(() => setPressedPrivati(false), 1500)
  }

  const renderContent = () => {
    if (page === 0) {
      return (
        <div className="flex flex-col items-center gap-7 w-full max-w-md">

            {/* Logo */}
            <div className="relative flex items-center justify-center flex-shrink-0">
              <div className="absolute w-28 h-28 rounded-full bg-sa-red/10 animate-ping-slow" />
              <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-white/10 border border-white/20 shadow-2xl overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20soccorso%20amico-jJ3m7lioDK2xFRgch86QqViGikm8m7.jpg"
                  alt="Logo Soccorso Amico"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Title */}
            <div className="flex flex-col items-center gap-1 text-center flex-shrink-0">
              <p className="text-sa-blue-light text-xs font-semibold tracking-[0.2em] uppercase">
                Associazione di Volontariato
              </p>
              <h1 className="text-white text-3xl font-bold tracking-tight text-balance leading-tight">
                Soccorso Amico
              </h1>
            </div>

            {/* Main buttons */}
            <div className="flex flex-col gap-3 w-full flex-shrink-0">
              {/* Prenotazione Trasporti */}
              <button
                onClick={handleOpenPrivati}
                disabled={pressedPrivati}
                className="group relative flex items-center gap-3 bg-sa-blue-light hover:bg-blue-400 active:scale-95 transition-all duration-150 text-sa-dark font-semibold text-lg px-6 py-4 rounded-2xl shadow-xl shadow-sa-blue-light/30 w-full justify-center disabled:opacity-70"
                aria-label="Apri il modulo prenotazione trasporti"
              >
                {pressedPrivati ? (
                  <>
                    <span className="w-5 h-5 border-2 border-sa-dark/40 border-t-sa-dark rounded-full animate-spin" />
                    <span>Apertura...</span>
                  </>
                ) : (
                  <>
                    <User className="w-5 h-5" />
                    <span>Prenotazione Trasporti</span>
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              {/* Corsi di Formazione */}
              <button
                onClick={() => window.open("https://www.soccorsoamico.it", "_blank", "noopener,noreferrer")}
                className="group relative flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/20 active:scale-95 transition-all duration-150 text-white font-semibold text-lg px-6 py-4 rounded-2xl w-full justify-center"
                aria-label="Corsi di formazione"
              >
                <GraduationCap className="w-5 h-5 text-sa-blue-light" />
                <span>Corsi di Formazione</span>
                <ArrowRight className="w-5 h-5 text-sa-blue-light transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Info pills */}
            <div className="flex items-center gap-3 flex-wrap justify-center flex-shrink-0">
              <div className="flex items-center gap-1.5 bg-white/8 rounded-full px-3 py-1.5">
                <Clock className="w-3.5 h-3.5 text-sa-blue-light" />
                <span className="text-white/60 text-xs">Disponibile 24/7</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/8 rounded-full px-3 py-1.5">
                <Shield className="w-3.5 h-3.5 text-sa-blue-light" />
                <span className="text-white/60 text-xs">Crittografato</span>
              </div>
            </div>

            {/* Contact buttons */}
            <div className="flex flex-col gap-3 w-full flex-shrink-0">
              <a
                href="tel:+393939914365"
                className="group flex items-center gap-2 bg-sa-red/20 hover:bg-sa-red/30 border border-sa-red active:scale-95 transition-all duration-150 text-sa-red font-semibold px-4 py-3 rounded-xl w-full justify-center"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">Urgenze: +39 393 991 4365</span>
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500 active:scale-95 transition-all duration-150 text-green-400 font-semibold px-4 py-3 rounded-xl w-full justify-center"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">WhatsApp 24/7</span>
              </a>
              <a
                href="https://openaedmap.org/it/#map=10/40.1979/18.0828"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500 active:scale-95 transition-all duration-150 text-amber-400 font-semibold px-4 py-3 rounded-xl w-full justify-center"
              >
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Trova DAE vicino a te</span>
              </a>
            </div>

            {/* Arrow to page 2 */}
            <button
              onClick={() => setPage(1)}
              className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors duration-150 mt-2"
              aria-label="Vai alla pagina operatori"
            >
              <span className="text-xs font-medium tracking-widest uppercase">Area Operatori</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
      )
    } else if (page === 1) {
      return (
        <div className="flex flex-col items-center justify-center gap-8 w-full max-w-md flex-1">

            {/* Logo */}
            <div className="relative flex items-center justify-center flex-shrink-0">
              <div className="absolute w-32 h-32 rounded-full bg-sa-red/10 animate-ping-slow" />
              <div className="relative flex items-center justify-center w-28 h-28 rounded-full bg-white/10 border border-white/20 shadow-2xl overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20soccorso%20amico-jJ3m7lioDK2xFRgch86QqViGikm8m7.jpg"
                  alt="Logo Soccorso Amico"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Title */}
            <div className="flex flex-col items-center gap-2 text-center flex-shrink-0">
              <p className="text-sa-red text-xs font-semibold tracking-[0.2em] uppercase">
                Area Riservata
              </p>
              <h1 className="text-white text-3xl font-bold tracking-tight text-balance leading-tight">
                Modulo Operatori
              </h1>
              <p className="text-white/40 text-sm">Accesso dedicato al personale</p>
            </div>

            {/* Operatori button */}
            <button
              onClick={() => setPage(2)}
              disabled={pressedOperatori}
              className="group relative flex items-center gap-3 bg-sa-red hover:bg-sa-red-dark active:scale-95 transition-all duration-150 text-white font-semibold text-lg px-6 py-4 rounded-2xl shadow-xl shadow-sa-red/30 w-full justify-center disabled:opacity-70 flex-shrink-0"
              aria-label="Apri il modulo operatori"
            >
              {pressedOperatori ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  <span>Caricamento...</span>
                </>
              ) : (
                <>
                  <Users className="w-5 h-5" />
                  <span>Modulo Operatori</span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>

            {/* Modulo Gestionale button */}
            <button
              onClick={() => setPage(3)}
              className="group relative flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/20 active:scale-95 transition-all duration-150 text-white font-semibold text-lg px-6 py-4 rounded-2xl w-full justify-center flex-shrink-0"
              aria-label="Apri il modulo gestionale"
            >
              <Shield className="w-5 h-5 text-sa-blue-light" />
              <span>Modulo Gestionale</span>
              <ArrowRight className="w-5 h-5 text-sa-blue-light transition-transform group-hover:translate-x-1" />
            </button>

            {/* Back arrow */}
            <button
              onClick={() => setPage(0)}
              className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors duration-150 mt-4 flex-shrink-0"
              aria-label="Torna alla pagina principale"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-xs font-medium tracking-widest uppercase">Torna alla Home</span>
            </button>
          </div>
      )
    } else if (page === 2) {
      return (
        <div className="flex flex-col items-center justify-center gap-8 w-full max-w-md flex-1">

            {/* Logo */}
            <div className="relative flex items-center justify-center flex-shrink-0">
              <div className="absolute w-32 h-32 rounded-full bg-amber-500/10 animate-ping-slow" />
              <div className="relative flex items-center justify-center w-28 h-28 rounded-full bg-white/10 border border-white/20 shadow-2xl overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20soccorso%20amico-jJ3m7lioDK2xFRgch86QqViGikm8m7.jpg"
                  alt="Logo Soccorso Amico"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Title */}
            <div className="flex flex-col items-center gap-2 text-center flex-shrink-0">
              <p className="text-amber-400 text-xs font-semibold tracking-[0.2em] uppercase">
                Modulo Operatori
              </p>
              <h1 className="text-white text-3xl font-bold tracking-tight text-balance leading-tight">
                Modulo A
              </h1>
              <p className="text-white/40 text-sm">Compilazione modulo</p>
            </div>

            {/* Modulo A button */}
            <button
              onClick={handleOpenModuloA}
              className="group relative flex items-center gap-3 bg-amber-500 hover:bg-amber-600 active:scale-95 transition-all duration-150 text-white font-semibold text-lg px-6 py-4 rounded-2xl shadow-xl shadow-amber-500/30 w-full justify-center flex-shrink-0"
              aria-label="Apri Modulo A"
            >
              <span>Apri Modulo A</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Modulo B button */}
            <button
              onClick={() => window.open(MODULO_B_LINK, "_blank", "noopener,noreferrer")}
              className="group relative flex items-center gap-3 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all duration-150 text-white font-semibold text-lg px-6 py-4 rounded-2xl shadow-xl shadow-orange-500/30 w-full justify-center flex-shrink-0"
              aria-label="Apri Modulo B"
            >
              <span>Apri Modulo B</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Back arrow */}
            <button
              onClick={() => setPage(1)}
              className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors duration-150 mt-4 flex-shrink-0"
              aria-label="Torna ai moduli operatori"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-xs font-medium tracking-widest uppercase">Torna Indietro</span>
            </button>
          </div>
      )
    } else if (page === 3) {
      return (
        <div className="flex flex-col items-center justify-center gap-8 w-full max-w-md flex-1">

            {/* Logo */}
            <div className="relative flex items-center justify-center flex-shrink-0">
              <div className="absolute w-32 h-32 rounded-full bg-sa-blue-light/10 animate-ping-slow" />
              <div className="relative flex items-center justify-center w-28 h-28 rounded-full bg-white/10 border border-white/20 shadow-2xl overflow-hidden">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20soccorso%20amico-jJ3m7lioDK2xFRgch86QqViGikm8m7.jpg"
                  alt="Logo Soccorso Amico"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Title */}
            <div className="flex flex-col items-center gap-2 text-center flex-shrink-0">
              <p className="text-sa-blue-light text-xs font-semibold tracking-[0.2em] uppercase">
                Modulo Gestionale
              </p>
              <h1 className="text-white text-3xl font-bold tracking-tight text-balance leading-tight">
                Seleziona Modulo
              </h1>
              <p className="text-white/40 text-sm">Gestione documentale</p>
            </div>

            {/* Modulo A button */}
            <button
              onClick={handleOpenModuloA}
              className="group relative flex items-center gap-3 bg-amber-500 hover:bg-amber-600 active:scale-95 transition-all duration-150 text-white font-semibold text-lg px-6 py-4 rounded-2xl shadow-xl shadow-amber-500/30 w-full justify-center flex-shrink-0"
              aria-label="Apri Modulo A"
            >
              <span>Apri Modulo A</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Modulo B button */}
            <button
              onClick={() => window.open(MODULO_B_LINK, "_blank", "noopener,noreferrer")}
              className="group relative flex items-center gap-3 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-all duration-150 text-white font-semibold text-lg px-6 py-4 rounded-2xl shadow-xl shadow-orange-500/30 w-full justify-center flex-shrink-0"
              aria-label="Apri Modulo B"
            >
              <span>Apri Modulo B</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>

            {/* Back arrow */}
            <button
              onClick={() => setPage(1)}
              className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors duration-150 mt-4 flex-shrink-0"
              aria-label="Torna ai moduli operatori"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-xs font-medium tracking-widest uppercase">Torna Indietro</span>
            </button>
          </div>
      )
    }
    return null
  }

  return (
    <div className="relative flex flex-col min-h-[100dvh] w-full bg-sa-dark select-none">

      {/* Watermark: croce sanitaria fissa */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center z-0">
        <svg viewBox="0 0 200 200" className="w-[85vmin] h-[85vmin] text-white opacity-[0.04]" aria-hidden="true">
          <rect x="75" y="10" width="50" height="180" rx="8" fill="currentColor" />
          <rect x="10" y="75" width="180" height="50" rx="8" fill="currentColor" />
        </svg>
      </div>

      {/* Top bar */}
      <div className="h-1 w-full bg-sa-red z-10 flex-shrink-0" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 pt-5 pb-3 flex-shrink-0">
        {/* Page indicator */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setPage(0)}
            className={`h-2 rounded-full transition-all duration-300 ${page === 0 ? "bg-white w-5" : "bg-white/30 w-2"}`}
            aria-label="Pagina pubblica"
          />
          <button
            onClick={() => setPage(1)}
            className={`h-2 rounded-full transition-all duration-300 ${page === 1 ? "bg-sa-red w-5" : "bg-white/30 w-2"}`}
            aria-label="Pagina operatori"
          />
          <button
            onClick={() => setPage(2)}
            className={`h-2 rounded-full transition-all duration-300 ${page === 2 ? "bg-amber-500 w-5" : "bg-white/30 w-2"}`}
            aria-label="Modulo A"
          />
          <button
            onClick={() => setPage(3)}
            className={`h-2 rounded-full transition-all duration-300 ${page === 3 ? "bg-sa-blue-light w-5" : "bg-white/30 w-2"}`}
            aria-label="Modulo Gestionale"
          />
        </div>
        {/* Badge + ANPAS */}
        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2 bg-white/10 rounded-xl px-3 py-1.5">
            <Shield className="w-3.5 h-3.5 text-sa-blue-light" />
            <span className="text-sa-blue-light text-xs font-medium tracking-wide">SICURO</span>
          </div>
          <div className="flex flex-col items-end gap-0.5">
            <div className="rounded-lg overflow-hidden bg-black/40 px-2 py-1">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ANPAS_RegPuglia-01-scaled-w7NkApMSqfy5MUt2MBbsfxth6N3zJ7.png"
                alt="ANPAS Puglia"
                className="h-7 w-auto object-contain opacity-90"
              />
            </div>
            <span className="text-white/40 text-[10px] font-medium tracking-wide">Ente associato ANPAS</span>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main className="relative z-10 flex-1 flex flex-col items-center px-6 py-6 overflow-y-auto">
        {renderContent()}

      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 pb-6 pt-2 flex flex-col items-center gap-1 flex-shrink-0">
        <div className="w-10 h-px bg-white/20 mb-2" />
        <p className="text-white/20 text-xs text-center">
          Soccorso Amico — Servizio di Emergenza Sanitaria
        </p>
      </footer>
    </div>
  )
}
