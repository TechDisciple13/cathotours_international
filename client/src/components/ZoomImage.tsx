import { useState, type ComponentProps } from 'react'
import { useTranslation } from 'react-i18next'
import ImageSlot from './ImageSlot'
import Lightbox, { type LightboxImage } from './Lightbox'

type Props = ComponentProps<typeof ImageSlot> & {
  /** Photos parcourues avec les flèches, et position de celle-ci. Sans groupe : la photo seule. */
  group?: LightboxImage[]
  index?: number
}

/** Photo cliquable : léger zoom au survol, plein écran au clic. `className` porte la taille, la position et les arrondis. */
export default function ZoomImage({ group, index = 0, className = '', ...image }: Props) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)

  if (failed) return <ImageSlot {...image} className={className} />

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={t('lightbox.open', { name: image.alt })} className={`group block cursor-zoom-in overflow-hidden ${className}`}>
        <ImageSlot {...image} onFail={() => setFailed(true)} className="size-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
      </button>
      {open && <Lightbox images={group ?? [{ src: image.src, alt: image.alt }]} start={group ? index : 0} onClose={() => setOpen(false)} />}
    </>
  )
}
