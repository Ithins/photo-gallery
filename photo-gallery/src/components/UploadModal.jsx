import React, { useState } from 'react';
import { X, Upload, Image as ImageIcon, MapPin, Tag, Globe } from 'lucide-react';
import './UploadModal.css';

const UploadModal = ({ onClose, currentLang }) => {
  const [formData, setFormData] = useState({
    title: '',
    tags: '',
    location: '',
    privacy: 'public',
    image: null
  });
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would upload to the server
    console.log('Upload:', formData);
    alert('Photo upload functionality will be implemented with backend!');
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const labels = {
    en: {
      title: 'Upload Photo',
      photoTitle: 'Photo Title',
      tags: 'Tags (comma-separated)',
      location: 'Location',
      privacy: 'Privacy',
      public: 'Public',
      limited: 'Limited',
      private: 'Private',
      upload: 'Upload',
      cancel: 'Cancel',
      selectImage: 'Select an image',
      dragDrop: 'or drag and drop'
    },
    de: {
      title: 'Foto hochladen',
      photoTitle: 'Fototitel',
      tags: 'Tags (kommagetrennt)',
      location: 'Standort',
      privacy: 'Privatsphäre',
      public: 'Öffentlich',
      limited: 'Eingeschränkt',
      private: 'Privat',
      upload: 'Hochladen',
      cancel: 'Abbrechen',
      selectImage: 'Bild auswählen',
      dragDrop: 'oder per Drag & Drop'
    },
    zh: {
      title: '上传照片',
      photoTitle: '照片标题',
      tags: '标签（逗号分隔）',
      location: '位置',
      privacy: '隐私',
      public: '公开',
      limited: '限制',
      private: '私密',
      upload: '上传',
      cancel: '取消',
      selectImage: '选择图片',
      dragDrop: '或拖放'
    }
  };

  const t = labels[currentLang];

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="upload-modal">
        <div className="upload-header">
          <h2>{t.title}</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="upload-form">
          <div className="upload-preview-area">
            {preview ? (
              <div className="preview-container">
                <img src={preview} alt="Preview" className="preview-image" />
                <button
                  type="button"
                  className="change-image-btn"
                  onClick={() => document.getElementById('image-input').click()}
                >
                  <ImageIcon size={20} />
                  Change Image
                </button>
              </div>
            ) : (
              <div
                className="upload-dropzone"
                onClick={() => document.getElementById('image-input').click()}
              >
                <Upload size={48} />
                <p className="dropzone-text">{t.selectImage}</p>
                <p className="dropzone-subtext">{t.dragDrop}</p>
              </div>
            )}
            <input
              id="image-input"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
              required
            />
          </div>

          <div className="form-group">
            <label>
              <Globe size={16} />
              {t.photoTitle}
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter title in English"
              required
            />
            <p className="form-hint">Automatic translation to German and Chinese will be applied</p>
          </div>

          <div className="form-group">
            <label>
              <Tag size={16} />
              {t.tags}
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="nature, landscape, mountains"
              required
            />
            <p className="form-hint">Will be translated to all languages</p>
          </div>

          <div className="form-group">
            <label>
              <MapPin size={16} />
              {t.location}
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="City, Country"
            />
          </div>

          <div className="form-group">
            <label>{t.privacy}</label>
            <select
              value={formData.privacy}
              onChange={(e) => setFormData({ ...formData, privacy: e.target.value })}
            >
              <option value="public">{t.public}</option>
              <option value="limited">{t.limited}</option>
              <option value="private">{t.private}</option>
            </select>
          </div>

          <div className="upload-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              {t.cancel}
            </button>
            <button type="submit" className="submit-btn">
              <Upload size={18} />
              {t.upload}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
