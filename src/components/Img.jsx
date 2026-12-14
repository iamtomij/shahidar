// Image with lazy loading and a denim placeholder if the file is missing.
import { useState } from 'react'
export default function Img({ src, alt, className = '', eager = false }) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return (
      <div role="img" aria-label={alt} className={`twill flex items-center justify-center text-soft/80 text-sm ${className}`}>
        Add image: {src}
      </div>
    )
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} className={className} />
}
