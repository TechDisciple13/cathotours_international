import { useState } from 'react'

interface ImageSlotProps {
  src: string
  alt: string
  label: string
  className?: string
  objectPosition?: string
  /** Largeur affichée (attribut HTML sizes), pour choisir entre la version 640 px et la version 1600 px. */
  sizes?: string
  /** Image visible dès l'ouverture de la page : chargée en priorité. */
  priority?: boolean
  /** Appelé si le fichier est absent (l'emplacement neutre s'affiche alors). */
  onFail?: () => void
}

export default function ImageSlot({ src, alt, label, className = '', objectPosition, sizes = '(min-width: 768px) 50vw, 100vw', priority = false, onFail }: ImageSlotProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        {...(alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true })}
        data-placeholder="true"
        className={`flex items-center justify-center bg-surface text-center text-[10px] text-ink/75 ${className}`}
      >
        {label}
      </div>
    )
  }

  return (
    <img
      {...(src.endsWith('.webp') && { srcSet: `${src.replace(/\.webp$/, '-sm.webp')} 640w, ${src} 1600w`, sizes })}
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => { setFailed(true); onFail?.() }}
      style={objectPosition ? { objectPosition } : undefined}
      className={`object-cover ${className}`}
    />
  )
}
