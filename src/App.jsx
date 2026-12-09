import { useState } from 'react'
import { cuartos, saludos, peluches } from './textos.js'
import { Lucecita } from './comunes.jsx'
import Refugio from './Refugio.jsx'
import { Cobija, Jardin, Ventana, Buzon } from './Cuartos.jsx'

const VISTAS = { refugio: Refugio, cobija: Cobija, jardin: Jardin, ventana: Ventana, buzon: Buzon }

export default function App() {
  const [id, setId] = useState('inicio')
  const h = new Date().getHours()
  const momento = h >= 5 && h < 12 ? 'manana' : h >= 12 && h < 18 ? 'tarde' : 'noche'
  const cuarto = cuartos.find((c) => c.id === id)
  const Vista = VISTAS[id]
  const [anfitrion] = useState(() => peluches[Math.floor(Math.random() * peluches.length)])
  return (
    <main className={`${momento} ${id}`}>
      {Vista ? (
        <section key={id}>
          <button className="suave" onClick={() => setId('inicio')}>← La casita</button>
          <h1>{cuarto.emoji} {cuarto.titulo}</h1>
          <Vista />
        </section>
      ) : (
        <section key="inicio">
          <h1>{saludos[momento]}</h1>
          <div className="anfitrion"><img src={`/peluches/${anfitrion.id}.jpg`} alt={anfitrion.nombre} /><p>{anfitrion.nombre} te abrió la puerta. ¿Cómo te sientes?</p></div>
          {cuartos.map((c) => (
            <button key={c.id} className="puerta" onClick={() => setId(c.id)}><span>{c.emoji}</span><div><b>{c.sentir}</b><small>{c.titulo}</small></div></button>
          ))}
        </section>
      )}
      <Lucecita cuarto={id} />
    </main>
  )
}
