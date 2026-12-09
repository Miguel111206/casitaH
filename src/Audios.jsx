import { useState } from 'react'

// Detecta solo todos los audios que pongas en src/audios/<carpeta>/
const archivos = import.meta.glob('./audios/*/*.{m4a,M4A,mp3,MP3,wav,WAV,aac,AAC}', { eager: true, query: '?url', import: 'default' })

const deCarpeta = (c) => [...new Set(Object.entries(archivos).filter(([ruta]) => ruta.split('/')[2] === c).map(([, url]) => url))]

const otroDe = (lista, actual) => {
  const opciones = lista.length > 1 ? lista.filter((x) => x !== actual) : lista
  return opciones[Math.floor(Math.random() * opciones.length)]
}

export default function Audios({ carpeta, texto }) {
  const lista = deCarpeta(carpeta)
  const [actual, setActual] = useState(() => otroDe(lista))
  const [auto, setAuto] = useState(false)
  if (!lista.length) return null
  return (
    <div className="audio">
      <span>{texto}</span>
      <audio key={actual} controls autoPlay={auto} preload="metadata" src={actual} />
      {lista.length > 1 && <button className="suave" onClick={() => { setAuto(true); setActual(otroDe(lista, actual)) }}>🔀 Escuchar otro</button>}
    </div>
  )
}
