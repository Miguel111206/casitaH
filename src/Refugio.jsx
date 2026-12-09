import { useEffect, useRef, useState } from 'react'
import { sentidos } from './textos.js'
import Audios from './Audios.jsx'

const FASES = [['Inhala', 4000, 1], ['Sostén', 2000, 1], ['Exhala', 6000, 0.55]]

function Respirar() {
  const [on, setOn] = useState(false)
  const [i, setI] = useState(0)
  const [ciclos, setCiclos] = useState(0)
  useEffect(() => {
    if (!on) return
    const t = setTimeout(() => { if (i === 2) setCiclos((c) => c + 1); setI((i + 1) % 3) }, FASES[i][1])
    return () => clearTimeout(t)
  }, [on, i])
  const [texto, ms, escala] = FASES[i]
  return (
    <div className="centro">
      <div className="respira" style={{ transform: `scale(${on ? escala : 0.7})`, transitionDuration: `${on ? ms : 600}ms` }}>
        <img src="/peluches/skipper.jpg" alt="Skipper" />
      </div>
      <h2>{on ? texto : 'No tienes que hacer nada más'}</h2>
      <button className="boton" onClick={() => { setOn(!on); setI(0) }}>{on ? 'Pausar' : 'Respira conmigo'}</button>
      {ciclos > 0 && <p>{ciclos} {ciclos === 1 ? 'respiración' : 'respiraciones'}. Vas muy bien.</p>}
    </div>
  )
}

function Sentidos() {
  const [p, setP] = useState(0)
  const [n, setN] = useState(0)
  if (p >= sentidos.length) return <div className="centro"><h2>Estás aquí. Estás presente. 🤍</h2><button className="boton" onClick={() => { setP(0); setN(0) }}>Otra vez</button></div>
  const s = sentidos[p]
  const tocar = () => { if (n + 1 >= s.n) { setP(p + 1); setN(0) } else setN(n + 1) }
  return (
    <div className="centro">
      <h2>Busca {s.n} {s.texto}</h2><p>Toca el círculo por cada una</p>
      <button className="circulo" onClick={tocar}>{n} / {s.n}</button>
    </div>
  )
}

const nueva = (id) => ({ id, x: Math.random() * 80, d: 7 + Math.random() * 5, t: 48 + Math.random() * 40, r: Math.random() * 4 })
function Burbujas() {
  const [b, setB] = useState(() => Array.from({ length: 9 }, (_, i) => nueva(i)))
  const sig = useRef(9)
  const reventar = (id) => setB((l) => l.map((x) => (x.id === id ? nueva(sig.current++) : x)))
  return <div className="lienzo burbujas">{b.map((x) => (
    <button key={x.id} aria-label="Reventar burbuja" onPointerDown={() => reventar(x.id)} style={{ left: `${x.x}%`, width: x.t, height: x.t, animationDuration: `${x.d}s`, animationDelay: `${x.r}s` }} />
  ))}</div>
}

function Vidrio() {
  const ref = useRef(null)
  const empanar = () => {
    const c = ref.current, g = c.getContext('2d')
    c.width = c.clientWidth; c.height = c.clientHeight
    g.fillStyle = '#c9d3e6'; g.fillRect(0, 0, c.width, c.height)
  }
  useEffect(empanar, [])
  const pintar = (e) => {
    if (!e.buttons) return
    const c = ref.current, r = c.getBoundingClientRect(), g = c.getContext('2d')
    g.globalCompositeOperation = 'destination-out'
    g.beginPath(); g.arc(e.clientX - r.left, e.clientY - r.top, 18, 0, 7); g.fill()
  }
  return (
    <div className="centro">
      <p>Dibuja en el vidrio empañado</p>
      <div className="lienzo vidrio"><canvas ref={ref} onPointerDown={pintar} onPointerMove={pintar} /></div>
      <button className="suave" onClick={empanar}>Empañar otra vez</button>
    </div>
  )
}

const MODOS = { Respirar, '5-4-3-2-1': Sentidos, Burbujas, Vidrio }
export default function Refugio() {
  const [modo, setModo] = useState('Respirar')
  const Actual = MODOS[modo]
  return (
    <>
      <nav className="pestanas">{Object.keys(MODOS).map((m) => <button key={m} className={m === modo ? 'on' : ''} onClick={() => setModo(m)}>{m}</button>)}</nav>
      <Actual />
      <Audios carpeta="refugio" texto="Escucha su voz" />
      <details className="ayuda"><summary>Necesito ayuda ya</summary>
        <p>Si sientes que no puedes con esto o estás en peligro, no te quedes sola: busca a alguien que esté cerca y llama.</p>
        <a className="boton" href="tel:123">Llamar al 123</a>
      </details>
    </>
  )
}
