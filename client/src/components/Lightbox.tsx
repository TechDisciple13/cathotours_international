import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'

export interface LightboxImage { src: string; alt: string }

interface Props { images: LightboxImage[]; start: number; onClose: () => void }
interface View { scale: number; x: number; y: number }

const MAX = 4
const STEP = 0.5
const RESET: View = { scale: 1, x: 0, y: 0 }
const btn = 'flex size-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline-white disabled:opacity-40'

/** Photo en plein écran : boutons, molette, pincement ou double-clic pour zoomer, glisser pour se déplacer. */
export default function Lightbox({ images, start, onClose }: Props) {
  const { t } = useTranslation()
  const dialog = useRef<HTMLDialogElement>(null)
  const area = useRef<HTMLDivElement>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const gesture = useRef({ startX: 0, startY: 0, moved: false, pinched: false })
  const [index, setIndex] = useState(start)
  const [view, setView] = useState<View>(RESET)
  const current = images[index]
  const many = images.length > 1

  useEffect(() => {
    const d = dialog.current
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    if (d && !d.open) d.showModal()
    return () => { root.style.overflow = previous }
  }, [])

  // Fermeture native : le focus revient sur la photo cliquée, puis l'évènement close appelle onClose
  const close = () => dialog.current?.close()

  const clamp = (v: View): View => {
    const scale = Math.min(MAX, Math.max(1, v.scale))
    const maxX = ((scale - 1) * (area.current?.clientWidth ?? 0)) / 2
    const maxY = ((scale - 1) * (area.current?.clientHeight ?? 0)) / 2
    return { scale, x: Math.min(maxX, Math.max(-maxX, v.x)), y: Math.min(maxY, Math.max(-maxY, v.y)) }
  }
  const zoom = (factor: (scale: number) => number) => setView((v) => {
    const scale = Math.min(MAX, Math.max(1, factor(v.scale)))
    return clamp({ scale, x: (v.x * scale) / v.scale, y: (v.y * scale) / v.scale })
  })
  const go = (delta: number) => {
    if (!many) return
    setIndex((i) => (i + delta + images.length) % images.length)
    setView(RESET)
  }

  const keyDown = (e: KeyboardEvent) => {
    e.stopPropagation()
    if (e.key === 'ArrowRight') go(1)
    else if (e.key === 'ArrowLeft') go(-1)
    else if (e.key === '+' || e.key === '=') zoom((s) => s + STEP)
    else if (e.key === '-') zoom((s) => s - STEP)
  }

  const pointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 1) gesture.current = { startX: e.clientX, startY: e.clientY, moved: false, pinched: false }
    else gesture.current.pinched = true
  }
  const pointerMove = (e: PointerEvent) => {
    const before = pointers.current.get(e.pointerId)
    if (!before) return
    const now = { x: e.clientX, y: e.clientY }
    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1]
    pointers.current.set(e.pointerId, now)
    if (Math.hypot(now.x - gesture.current.startX, now.y - gesture.current.startY) > 8) gesture.current.moved = true
    if (other) {
      const ratio = Math.hypot(now.x - other.x, now.y - other.y) / Math.max(1, Math.hypot(before.x - other.x, before.y - other.y))
      zoom((s) => s * ratio)
    } else {
      setView((v) => (v.scale > 1 ? clamp({ ...v, x: v.x + now.x - before.x, y: v.y + now.y - before.y }) : v))
    }
  }
  const pointerUp = (e: PointerEvent) => {
    if (!pointers.current.delete(e.pointerId) || pointers.current.size > 0) return
    const { startX, startY, moved, pinched } = gesture.current
    if (pinched || e.type === 'pointercancel') return
    const dx = e.clientX - startX
    if (view.scale === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - startY)) go(dx < 0 ? 1 : -1)
    // Un clic à côté de la photo ferme la fenêtre
    else if (!moved) {
      const box = area.current?.querySelector('img')?.getBoundingClientRect()
      if (box && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) close()
    }
  }

  return createPortal(
    <dialog ref={dialog} aria-label={current.alt} onClose={onClose} onKeyDown={keyDown} onClick={(e) => e.stopPropagation()} className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-black/90 text-white backdrop:bg-transparent">
      <div
        ref={area}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
        onWheel={(e) => zoom((s) => s * (e.deltaY < 0 ? 1.15 : 1 / 1.15))}
        onDoubleClick={() => setView((v) => (v.scale > 1 ? RESET : { ...RESET, scale: 2 }))}
        className={`absolute inset-0 flex touch-none select-none items-center justify-center px-3 py-16 md:px-20 ${view.scale > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
      >
        <img
          key={current.src}
          src={current.src}
          alt={current.alt}
          draggable={false}
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
          className="max-h-full max-w-full rounded object-contain"
        />
      </div>

      <button type="button" onClick={close} aria-label={t('lightbox.close')} className={`absolute right-3 top-3 ${btn}`}><X className="size-5" aria-hidden="true" /></button>
      {many && (
        <>
          <p className="absolute left-4 top-5 rounded-full bg-black/60 px-3 py-1 text-xs" aria-live="polite">{index + 1} / {images.length}</p>
          <button type="button" onClick={() => go(-1)} aria-label={t('carousel.prev')} className={`absolute left-3 top-1/2 -translate-y-1/2 ${btn}`}><ChevronLeft className="size-6" aria-hidden="true" /></button>
          <button type="button" onClick={() => go(1)} aria-label={t('carousel.next')} className={`absolute right-3 top-1/2 -translate-y-1/2 ${btn}`}><ChevronRight className="size-6" aria-hidden="true" /></button>
        </>
      )}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
        <button type="button" onClick={() => zoom((s) => s - STEP)} disabled={view.scale <= 1} aria-label={t('lightbox.zoomOut')} className={btn}><ZoomOut className="size-5" aria-hidden="true" /></button>
        <span className="min-w-14 rounded-full bg-black/60 px-2 py-1 text-center text-xs tabular-nums">{Math.round(view.scale * 100)} %</span>
        <button type="button" onClick={() => zoom((s) => s + STEP)} disabled={view.scale >= MAX} aria-label={t('lightbox.zoomIn')} className={btn}><ZoomIn className="size-5" aria-hidden="true" /></button>
      </div>
    </dialog>,
    document.body,
  )
}
