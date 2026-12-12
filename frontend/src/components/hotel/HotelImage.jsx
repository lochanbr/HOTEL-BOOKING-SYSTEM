import { useState } from 'react'
import { BedDouble, Building2 } from 'lucide-react'
import './HotelImage.css'

function HotelImage({ src, alt, className = '', loading = 'lazy', kind = 'property' }) {
  const [failedSrc, setFailedSrc] = useState('')
  const hasFailed = !src || failedSrc === src
  const ImageIcon = kind === 'room' ? BedDouble : Building2

  if (hasFailed) {
    return (
      <div className={`hotel-image-fallback ${className}`} role="img" aria-label={alt}>
        <ImageIcon size={28} strokeWidth={1.3} aria-hidden="true" />
        <span>Sample {kind} image</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  )
}

export default HotelImage
