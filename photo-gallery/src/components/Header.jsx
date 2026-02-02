import React from 'react';
import { Globe, Grid, Map, Upload } from 'lucide-react';
import './Header.css';

const Header = ({ currentLang, onLanguageChange, currentView, onViewChange, onUploadClick }) => {
  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'de', label: 'DE' },
    { code: 'zh', label: '中文' }
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <h1 className="logo">Gallery</h1>
        </div>

        <nav className="header-nav">
          <button
            className={`nav-btn ${currentView === 'grid' ? 'active' : ''}`}
            onClick={() => onViewChange('grid')}
            title="Grid View"
          >
            <Grid size={20} />
            <span>Grid</span>
          </button>
          <button
            className={`nav-btn ${currentView === 'map' ? 'active' : ''}`}
            onClick={() => onViewChange('map')}
            title="Map View"
          >
            <Map size={20} />
            <span>Map</span>
          </button>
          <button
            className="nav-btn upload-btn"
            onClick={onUploadClick}
            title="Upload Photo"
          >
            <Upload size={20} />
            <span>Upload</span>
          </button>
        </nav>

        <div className="header-right">
          <div className="language-selector">
            <Globe size={18} />
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="lang-select"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
