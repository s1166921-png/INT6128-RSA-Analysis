import { useState } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

export function ImageWithFallback({ src, alt, ...props }: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        style={{
          width: props.width || '100%',
          height: props.height || '200px',
          backgroundColor: '#f1f5f9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#64748b',
          fontSize: '0.875rem',
          ...props.style
        }}
      >
        Image not available
      </div>
    );
  }

  return (
    <img
      {...props}
      src={src}
      alt={alt}
      onError={() => setError(true)}
    />
  );
}
