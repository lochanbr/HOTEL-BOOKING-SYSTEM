import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import HotelImage from './HotelImage.jsx'

function HotelGallery({ photos, hotelName, city }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const closeButtonRef = useRef(null)
  const openerRef = useRef(null)
  const safePhotos = photos.slice(0, 5)
  const activePhoto = safePhotos[activeIndex]

  useEffect(() => {
    if (!isViewerOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const closeOnKeys = (event) => {
      if (event.key === 'Escape') setIsViewerOpen(false)
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index + 1) % safePhotos.length)
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index - 1 + safePhotos.length) % safePhotos.length)
      if (event.key === 'Tab') {
        const buttons = document.querySelectorAll('.hotel-gallery-viewer button')
        if (!buttons.length) return
        const first = buttons[0]
        const last = buttons[buttons.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnKeys)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnKeys)
      openerRef.current?.focus()
    }
  }, [isViewerOpen, safePhotos.length])

  function showPhoto(index, event) {
    openerRef.current = event.currentTarget
    setActiveIndex(index)
    setIsViewerOpen(true)
  }

  function movePhoto(direction) {
    setActiveIndex((index) => (index + direction + safePhotos.length) % safePhotos.length)
  }

  return (
    <>
      <div className="hotel-gallery-grid" aria-label={`${hotelName} illustrative photo gallery`}>
        {safePhotos.map((photo, index) => (
          <button
            className={`hotel-gallery-tile${index === 0 ? ' hotel-gallery-tile--primary' : ''}`}
            type="button"
            key={`${photo.src}-${index}`}
            onClick={(event) => showPhoto(index, event)}
            aria-label={`View sample ${photo.description} photo for ${hotelName}`}
          >
            <HotelImage
              src={photo.src}
              alt={photo.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            {index === 0 && <span className="hotel-gallery-expand"><Maximize2 size={15} /> View gallery</span>}
            <span className="hotel-gallery-photo-label">Sample {photo.label}</span>
          </button>
        ))}
      </div>

      {isViewerOpen && (
        <div
          className="hotel-gallery-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`${hotelName} sample photo viewer`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsViewerOpen(false)
          }}
        >
          <button
            ref={closeButtonRef}
            className="hotel-gallery-viewer-close"
            type="button"
            aria-label="Close photo viewer"
            onClick={() => setIsViewerOpen(false)}
          >
            <X size={21} />
          </button>
          <button
            className="hotel-gallery-viewer-arrow hotel-gallery-viewer-arrow--previous"
            type="button"
            aria-label="Previous photo"
            onClick={() => movePhoto(-1)}
          >
            <ChevronLeft size={24} />
          </button>
          <figure>
            <HotelImage
              className="hotel-gallery-viewer-image"
              src={activePhoto.src}
              alt={activePhoto.alt}
              loading="eager"
            />
            <figcaption>
              {hotelName}, {city} - representative sample {activePhoto.description} photo {activeIndex + 1} of {safePhotos.length}
              {activePhoto.source && (
                <span className="hotel-gallery-attribution">
                  Image credit: <a href={activePhoto.source.sourceUrl} target="_blank" rel="noreferrer">
                    {activePhoto.source.author}
                  </a>
                  {' · '}
                  <a
                    href={activePhoto.source.licenseUrl || activePhoto.source.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {activePhoto.source.license}
                  </a>
                </span>
              )}
            </figcaption>
          </figure>
          <button
            className="hotel-gallery-viewer-arrow hotel-gallery-viewer-arrow--next"
            type="button"
            aria-label="Next photo"
            onClick={() => movePhoto(1)}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </>
  )
}

export default HotelGallery
