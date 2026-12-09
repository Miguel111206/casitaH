const LUGARES = { inicio: 'la entrada', refugio: 'El refugio (ansiedad)', cobija: 'La cobija (tristeza)', jardin: 'El jardín (felicidad)', ventana: 'La ventana (te extraña)', buzon: 'El buzón (quiere cariño)' }

export default async (req) => {
  if (req.method !== 'POST') return new Response('No permitido', { status: 405 })
  const { cuarto } = await req.json().catch(() => ({}))
  const lugar = LUGARES[cuarto] || LUGARES.inicio
  const { RESEND_API_KEY, MIGUEL_EMAIL } = process.env
  if (!RESEND_API_KEY || !MIGUEL_EMAIL) return new Response('Falta configurar', { status: 500 })
  const hora = new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' })
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'La casita <onboarding@resend.dev>',
      to: [MIGUEL_EMAIL],
      subject: 'Hellen quiere que estés cerca 🤍',
      text: `Encendió la lucecita desde ${lugar}.\n${hora}`,
    }),
  })
  return new Response(null, { status: r.ok ? 204 : 502 })
}
