import React, { useState } from 'react';
import { MapPin, Lock, Users, Eye } from 'lucide-react';
import PhotoModal from './PhotoModal';
import './PhotoGrid.css';

const PhotoGrid = ({ photos, currentLang, currentUser }) => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [filter, setFilter] = useState('all');

  const getPrivacyIcon = (privacy) => {
    switch (privacy) {
      case 'private':
        return <Lock size={14} />;
      case 'limited':
        return <Users size={14} />;
      default:
        return <Eye size={14} />;
    }
  };

  const getPrivacyLabel = (privacy) => {
    switch (privacy) {
      case 'private':
        return { en: 'Private', de: 'Privat', zh: '私密' };
      case 'limited':
        return { en: 'Limited', de: 'Eingeschränkt', zh: '限制' };
      default:
        return { en: 'Public', de: 'Öffentlich', zh: '公开' };
    }
  };

  const filteredPhotos = photos.filter(photo => {
    if (filter === 'all') return true;
    if (filter === 'mine') return photo.uploadedBy === currentUser.email;
    return photo.privacy === filter;
  });

  return (
    <div className="photo-grid-container">
      <div className="filter-bar">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Photos ({photos.length})
        </button>
        <button
          className={`filter-btn ${filter === 'mine' ? 'active' : ''}`}
          onClick={() => setFilter('mine')}
        >
          My Photos ({photos.filter(p => p.uploadedBy === currentUser.email).length})
        </button>
        <button
          className={`filter-btn ${filter === 'public' ? 'active' : ''}`}
          onClick={() => setFilter('public')}
        >
          Public ({photos.filter(p => p.privacy === 'public').length})
        </button>
        <button
          className={`filter-btn ${filter === 'limited' ? 'active' : ''}`}
          onClick={() => setFilter('limited')}
        >
          Limited ({photos.filter(p => p.privacy === 'limited').length})
        </button>
        <button
          className={`filter-btn ${filter === 'private' ? 'active' : ''}`}
          onClick={() => setFilter('private')}
        >
          Private ({photos.filter(p => p.privacy === 'private').length})
        </button>
      </div>

      <div className="photo-grid">
        {filteredPhotos.map(photo => (
          <div
            key={photo.id}
            className="photo-card"
            onClick={() => setSelectedPhoto(photo)}
          >
            <div className="photo-image-container">
              <img
                src={photo.thumbnail}
                alt={photo.title[currentLang]}
                className="photo-image"
                loading="lazy"
              />
              <div className="photo-overlay">
                <div className="photo-privacy">
                  {getPrivacyIcon(photo.privacy)}
                  <span>{getPrivacyLabel(photo.privacy)[currentLang]}</span>
                </div>
              </div>
            </div>
            <div className="photo-info">
              <h3 className="photo-title">{photo.title[currentLang]}</h3>
              {photo.location && (
                <div className="photo-location">
                  <MapPin size={14} />
                  <span>{photo.location.name}</span>
                </div>
              )}
              <div className="photo-tags">
                {photo.tags[currentLang].slice(0, 3).map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
                {photo.tags[currentLang].length > 3 && (
                  <span className="tag-more">+{photo.tags[currentLang].length - 3}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPhoto && (
        <PhotoModal
          photo={selectedPhoto}
          currentLang={currentLang}
          onClose={() => setSelectedPhoto(null)}
          getPrivacyIcon={getPrivacyIcon}
          getPrivacyLabel={getPrivacyLabel}
        />
      )}
    </div>
  );
};

export default PhotoGrid;
