import { useState } from 'react'

export function Malo({ activo }: { activo: boolean }) {
  if (activo) {
    const [n] = useState(0)
    return <span>{n}</span>
  }
  return null
}
