import React from 'react';
import { X, MapPin, Calendar, User } from 'lucide-react';
import { format } from 'date-fns';
import './PhotoModal.css';

const PhotoModal = ({ photo, currentLang, onClose, getPrivacyIcon, getPrivacyLabel }) => {
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="modal-body">
          <div className="modal-image-container">
            <img src={photo.url} alt={photo.title[currentLang]} className="modal-image" />
          </div>

          <div className="modal-info">
            <div className="modal-header">
              <h2 className="modal-title">{photo.title[currentLang]}</h2>
              <div className="modal-privacy">
                {getPrivacyIcon(photo.privacy)}
                <span>{getPrivacyLabel(photo.privacy)[currentLang]}</span>
              </div>
            </div>

            <div className="modal-meta">
              {photo.location && (
                <div className="meta-item">
                  <MapPin size={16} />
                  <span>{photo.location.name}</span>
                </div>
              )}
              <div className="meta-item">
                <Calendar size={16} />
                <span>{format(new Date(photo.uploadedAt), 'PPP')}</span>
              </div>
              <div className="meta-item">
                <User size={16} />
                <span>{photo.uploadedBy}</span>
              </div>
            </div>

            <div className="modal-section">
              <h3 className="section-title">Tags</h3>
              <div className="modal-tags">
                {photo.tags[currentLang].map((tag, idx) => (
                  <span key={idx} className="modal-tag">{tag}</span>
                ))}
              </div>
            </div>

            {currentLang !== 'en' && (
              <div className="modal-section">
                <h3 className="section-title">English</h3>
                <p className="translation-title">{photo.title.en}</p>
                <div className="modal-tags">
                  {photo.tags.en.map((tag, idx) => (
                    <span key={idx} className="modal-tag-small">{tag}</span>
                  ))}
                </div>
              </div>
            )}

            {currentLang !== 'de' && (
              <div className="modal-section">
                <h3 className="section-title">Deutsch</h3>
                <p className="translation-title">{photo.title.de}</p>
                <div className="modal-tags">
                  {photo.tags.de.map((tag, idx) => (
                    <span key={idx} className="modal-tag-small">{tag}</span>
                  ))}
                </div>
              </div>
            )}

            {currentLang !== 'zh' && (
              <div className="modal-section">
                <h3 className="section-title">中文</h3>
                <p className="translation-title">{photo.title.zh}</p>
                <div className="modal-tags">
                  {photo.tags.zh.map((tag, idx) => (
                    <span key={idx} className="modal-tag-small">{tag}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoModal;
