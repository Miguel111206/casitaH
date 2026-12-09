import { useState } from 'react'
import { peluches, sobres, sobreSecreto, vales, cartaExtrano } from './textos.js'
import Audios from './Audios.jsx'
import { leer, guardar, useMantener } from './comunes.jsx'

function Peluche({ p, alAbrazar }) {
  const [activo, gestos] = useMantener(alAbrazar, 1000)
  return (
    <button className={'peluche' + (activo ? ' abrazo' : '')} {...gestos}>
      <img src={`/peluches/${p.id}.jpg`} alt={p.nombre} draggable="false" />
      <b>{p.nombre}</b><small>{p.don}</small>
    </button>
  )
}

export function Cobija() {
  const [dice, setDice] = useState(null)
  const [pena, setPena] = useState('')
  const [vuela, setVuela] = useState(false)
  const abrazar = (p) => setDice({ nombre: p.nombre, frase: p.frases[Math.floor(Math.random() * p.frases.length)] })
  return (
    <>
      <p className="centro">Mantén presionado al que quieras abrazar</p>
      <div className="cama">{peluches.map((p) => <Peluche key={p.id} p={p} alAbrazar={() => abrazar(p)} />)}</div>
      {dice && <div className="carta" role="status"><b>{dice.nombre}:</b> {dice.frase}</div>}
      <h3>Suéltalo en un farolito</h3>
      <p>Esto no se guarda ni se envía a nadie.</p>
      <textarea value={pena} onChange={(e) => setPena(e.target.value)} placeholder="Lo que me pesa es…" />
      <button className="boton" disabled={!pena.trim()} onClick={() => { setPena(''); setVuela(true) }}>Soltar 🏮</button>
      <Audios carpeta="cobija" texto="Algo para acompañarte" />
      {vuela && <div className="farolito" onAnimationEnd={() => setVuela(false)}>🏮</div>}
    </>
  )
}

// Toma todas las fotos de src/fotos/
const fotos = Object.values(import.meta.glob('./fotos/*.{jpg,jpeg,png,JPG,JPEG,PNG}', { eager: true, query: '?url', import: 'default' }))
const LUGARES = [[18, 22], [68, 14], [45, 46], [20, 72], [76, 66], [44, 10], [80, 40], [48, 80]]

const FLORES = ['🌷', '🌻', '🌸', '🌼', '🌺', '🌹']
export function Jardin() {
  const [flores, setFlores] = useState(() => leer('flores', []))
  const [texto, setTexto] = useState('')
  const [ver, setVer] = useState(null)
  const plantar = () => {
    const l = [...flores, { t: texto.trim(), f: new Date().toLocaleDateString('es-CO'), e: FLORES[flores.length % FLORES.length] }]
    setFlores(l); guardar('flores', l); setTexto('')
  }
  return (
    <>
      <p>¿Qué te hizo feliz? Plántalo para recordarlo en un día gris.</p>
      <textarea value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Hoy…" />
      <button className="boton" disabled={!texto.trim()} onClick={plantar}>Plantar 🌱</button>
      <div className="flores">{flores.length ? flores.map((x, i) => <button key={i} onClick={() => setVer(x)}>{x.e}</button>) : <p>Tu primera flor está esperando.</p>}</div>
      {ver && <div className="carta"><small>{ver.f}</small><p>{ver.t}</p></div>}
      <Audios carpeta="jardin" texto="Celebremos esto" />
    </>
  )
}

export function Ventana() {
  const [estrella, setEstrella] = useState(null)
  return (
    <>
      <p className="centro">Cada estrella guarda un recuerdo</p>
      <div className="lienzo cielo">{LUGARES.slice(0, fotos.length).map(([x, y], i) => (
        <button key={i} aria-label={`Recuerdo ${i + 1}`} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => setEstrella(i)}>⭐</button>
      ))}</div>
      {estrella !== null && <img className="foto" src={fotos[estrella]} alt={`Recuerdo ${estrella + 1}`} />}
      <div className="carta">{cartaExtrano}</div>
      <Audios carpeta="ventana" texto="Un mensaje para ti" />
      <Audios carpeta="canciones" texto="Una canción" />
    </>
  )
}

export function Buzon() {
  const [abierto, setAbierto] = useState(null)
  const [vale, setVale] = useState(null)
  const es26 = new Date().getDate() === 26
  const lista = [...sobres, sobreSecreto]
  return (
    <>
      <div className="sobres">{lista.map((s, i) => {
        const cerrado = s === sobreSecreto && !es26
        return <button key={s.titulo} disabled={cerrado} onClick={() => setAbierto(i)}><span>{cerrado ? '🔒' : '💌'}</span>{s.titulo}</button>
      })}</div>
      {abierto !== null && <div className="carta"><h3>{lista[abierto].titulo}</h3><p>{lista[abierto].texto}</p></div>}
      <button className="boton" onClick={() => setVale(vales[Math.floor(Math.random() * vales.length)])}>Sacar un vale 🎟️</button>
      {vale && <div className="carta">Vale por: <b>{vale}</b>. Muéstraselo a Miguel.</div>}
      <Audios carpeta="buzon" texto="Un poquito de cariño" />
    </>
  )
}
