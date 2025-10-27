import React, { useState, useEffect } from 'react';
import './ImageGallery.scss';

interface ImageGalleryProps {
  images: string[];
  title: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, title }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);

    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  if (!images || images.length === 0) {
    return null;
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    const startX = touch.clientX;
    
    const handleTouchMove = (moveEvent: TouchEvent) => {
      const currentTouch = moveEvent.touches[0];
      const diffX = startX - currentTouch.clientX;
      
      if (Math.abs(diffX) > 50) {
        if (diffX > 0 && selectedImageIndex < images.length - 1) {
          setSelectedImageIndex(selectedImageIndex + 1);
        } else if (diffX < 0 && selectedImageIndex > 0) {
          setSelectedImageIndex(selectedImageIndex - 1);
        }
        document.removeEventListener('touchmove', handleTouchMove);
      }
    };

    const handleTouchEnd = () => {
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };

    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);
  };

  if (isMobile) {
    return (
      <div className="image-gallery image-gallery--mobile">
        <div className="image-gallery__carousel" onTouchStart={handleTouchStart}>
          <div className="image-gallery__counter">
            {selectedImageIndex + 1} / {images.length}
          </div>
          <div 
            className="image-gallery__carousel-track"
            style={{ transform: `translateX(-${selectedImageIndex * 100}%)` }}
          >
            {images.map((image, index) => (
              <div key={index} className="image-gallery__carousel-slide">
                <img
                  src={image}
                  alt={`${title} - Vista ${index + 1}`}
                  className="image-gallery__carousel-image"
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className="image-gallery__dots">
          {images.map((_, index) => (
            <button
              key={index}
              className={`image-gallery__dot ${
                index === selectedImageIndex ? 'image-gallery__dot--active' : ''
              }`}
              onClick={() => setSelectedImageIndex(index)}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="image-gallery">
      <div className="image-gallery__thumbnails">
        {images.map((image, index) => (
          <button
            key={index}
            className={`image-gallery__thumbnail ${
              index === selectedImageIndex ? 'image-gallery__thumbnail--active' : ''
            }`}
            onClick={() => setSelectedImageIndex(index)}
          >
            <img
              src={image}
              alt={`${title} - Vista ${index + 1}`}
            />
          </button>
        ))}
      </div>
      
      <div className="image-gallery__main">
        <img
          src={images[selectedImageIndex]}
          alt={title}
          className="image-gallery__main-image"
        />
      </div>
    </div>
  );
};

export default ImageGallery;