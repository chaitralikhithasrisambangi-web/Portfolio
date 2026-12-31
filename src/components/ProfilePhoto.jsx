import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

export default function ProfilePhoto({
  className = '',
  imgClassName = '',
  alt = '',
}) {
  const [src, setSrc] = useState(PROFILE.photoUrl || '/images/profile.jpg');

  const handleError = () => {
    if (src !== '/profile.jpeg') {
      setSrc('/profile.jpeg');
    }
  };

  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="async"
      onError={handleError}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'center',
        display: 'block',
      }}
      className={`object-cover object-center ${className} ${imgClassName}`}
    />
  );
}
