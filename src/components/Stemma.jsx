import { iniziali } from '../lib/format.js'

export default function Stemma({ squadra, grande = false }) {
  return (
    <span
      className={grande ? 'stemma stemma-grande' : 'stemma'}
      style={{ background: squadra?.colore ?? '#16a34a' }}
      aria-hidden="true"
    >
      {iniziali(squadra?.nome)}
    </span>
  )
}
