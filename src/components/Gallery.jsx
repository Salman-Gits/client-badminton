import React from 'react';
import './Gallery.css';

const galleryItems = [
  {
    id: 1,
    type: 'image',
    url: '/assets/anniversary.2998045ec1a55a5a7010.jpeg',
    alt: '3rd Anniversary Celebration'
  },
  {
    id: 2,
    type: 'image',
    url: '/assets/ad-2.eb9c261278d9abe225fa.jpeg',
    alt: 'KG Shuttle Court Opening Details'
  },
  {
    id: 3,
    type: 'video',
    url: '/assets/ad-video2.81be1fc65a39dded86f4.mp4',
    alt: 'Promotional Video'
  },
  {
    id: 4,
    type: 'image',
    url: '/assets/ad-1.cf922dcbdd9a10feaa3a.jpg',
    alt: 'Reopening Guidelines'
  }
];

const Gallery = () => {
  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <h2 className="section-title" data-text="Our Gallery">Our Gallery</h2>
        
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className={`gallery-item ${item.type === 'video' ? 'video-span' : ''}`}>
              <div className="item-inner glass-panel">
                {item.type === 'image' ? (
                  <img src={item.url} alt={item.alt} className="gallery-img" loading="lazy" />
                ) : (
                  <video 
                    src={item.url} 
                    className="gallery-video" 
                    controls 
                    muted 
                    loop 
                    playsInline
                    poster="/assets/quotes-5.1e3db7d63c9d2a818448.jpg"
                  ></video>
                )}
                <div className="hover-overlay">
                  <span>{item.alt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
