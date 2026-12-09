import { useEffect, useRef, useState } from 'react'

export function leer(k, def) { try { return JSON.parse(localStorage.getItem(k)) ?? def } catch { return def } }
export function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* sin almacenamiento */ } }

export function useMantener(alCompletar, ms = 1500) {
  const t = useRef(null)
  const [activo, setActivo] = useState(false)
  const soltar = () => { clearTimeout(t.current); setActivo(false) }
  const apretar = () => { setActivo(true); t.current = setTimeout(() => { setActivo(false); alCompletar() }, ms) }
  useEffect(() => () => clearTimeout(t.current), [])
  return [activo, { onPointerDown: apretar, onPointerUp: soltar, onPointerLeave: soltar, onPointerCancel: soltar, onContextMenu: (e) => e.preventDefault() }]
}

// Lucecita: mantener presionada envía el aviso. Ella siempre sabe qué hace.
export function Lucecita({ cuarto }) {
  const [estado, setEstado] = useState('')
  const [explicar, setExplicar] = useState(false)
  const enviar = async () => {
    const ultimo = leer('ultimoAviso', 0)
    if (Date.now() - ultimo < 5 * 60 * 1000) return setEstado('Ya le avisaste hace poquito 🤍')
    setEstado('Enviando…')
    try {
      const r = await fetch('/.netlify/functions/avisar', { method: 'POST', body: JSON.stringify({ cuarto }) })
      if (!r.ok) throw new Error()
      guardar('ultimoAviso', Date.now()); setEstado('Aviso enviado 🤍')
    } catch { setEstado('No se pudo enviar. Escríbele directamente.') }
  }
  const [activo, gestos] = useMantener(() => {
    if (!leer('lucecitaExplicada', false)) return setExplicar(true)
    enviar()
  })
  return (
    <>
      <button className={'lucecita' + (activo ? ' cargando' : '')} aria-label="Mantén presionado para avisarle a Miguel" {...gestos}>✨</button>
      {estado && <p className="aviso" role="status" onClick={() => setEstado('')}>{estado}</p>}
      {explicar && (
        <div className="modal"><div className="carta">
          <h3>Esta es la lucecita</h3>
          <p>Si la dejas presionada, a Miguel le llega un correo diciendo que quieres que esté cerca, desde qué cuarto y a qué hora. Nada más. Solo se envía cuando tú lo haces.</p>
          <button className="boton" onClick={() => { guardar('lucecitaExplicada', true); setExplicar(false); enviar() }}>Avisarle ahora</button>
          <button className="suave" onClick={() => { guardar('lucecitaExplicada', true); setExplicar(false) }}>Entendido, todavía no</button>
        </div></div>
      )}
    </>
  )
}
