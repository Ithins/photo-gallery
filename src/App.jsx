import React, { useState } from 'react';
import Header from './components/Header';
import PhotoGrid from './components/PhotoGrid';
import MapView from './components/MapView';
import PhotoModal from './components/PhotoModal';
import UploadModal from './components/UploadModal';
import { mockPhotos, currentUser } from './data/mockData';
import './App.css';

function App() {
  const [currentLang, setCurrentLang] = useState('en');
  const [currentView, setCurrentView] = useState('grid');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const getPrivacyIcon = (privacy) => {
    // This function is defined in PhotoGrid, but we need it here too
    return null;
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

  return (
    <div className="app">
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        currentView={currentView}
        onViewChange={setCurrentView}
        onUploadClick={() => setShowUploadModal(true)}
      />

      <main className="main-content">
        {currentView === 'grid' ? (
          <PhotoGrid
            photos={mockPhotos}
            currentLang={currentLang}
            currentUser={currentUser}
          />
        ) : (
          <MapView
            photos={mockPhotos}
            currentLang={currentLang}
            onPhotoClick={setSelectedPhoto}
          />
        )}
      </main>

      {selectedPhoto && currentView === 'map' && (
        <PhotoModal
          photo={selectedPhoto}
          currentLang={currentLang}
          onClose={() => setSelectedPhoto(null)}
          getPrivacyIcon={getPrivacyIcon}
          getPrivacyLabel={getPrivacyLabel}
        />
      )}

      {showUploadModal && (
        <UploadModal
          onClose={() => setShowUploadModal(false)}
          currentLang={currentLang}
        />
      )}
    </div>
  );
}

export default App;
