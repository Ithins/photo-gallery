import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.markercluster';
import { MapPin } from 'lucide-react';
import './MapView.css';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const MarkerClusterGroup = ({ photos, currentLang, onPhotoClick }) => {
  const map = useMap();
  const clusterGroupRef = useRef(null);

  useEffect(() => {
    if (!map) return;

    // Create cluster group
    const clusterGroup = L.markerClusterGroup({
      maxClusterRadius: 60,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      iconCreateFunction: function(cluster) {
        const childCount = cluster.getChildCount();
        let className = 'marker-cluster-';
        
        if (childCount < 10) {
          className += 'small';
        } else if (childCount < 50) {
          className += 'medium';
        } else {
          className += 'large';
        }

        return new L.DivIcon({
          html: '<div><span>' + childCount + '</span></div>',
          className: 'marker-cluster ' + className,
          iconSize: new L.Point(40, 40)
        });
      }
    });

    // Add markers for photos with locations
    photos.forEach(photo => {
      if (photo.location) {
        const marker = L.marker([photo.location.lat, photo.location.lng]);
        
        // Create popup content
        const popupContent = `
          <div class="map-popup">
            <img src="${photo.thumbnail}" alt="${photo.title[currentLang]}" class="popup-image" />
            <div class="popup-content">
              <h3 class="popup-title">${photo.title[currentLang]}</h3>
              <p class="popup-location">${photo.location.name}</p>
              <div class="popup-tags">
                ${photo.tags[currentLang].slice(0, 3).map(tag => 
                  `<span class="popup-tag">${tag}</span>`
                ).join('')}
              </div>
            </div>
          </div>
        `;

        marker.bindPopup(popupContent, {
          maxWidth: 300,
          className: 'custom-popup'
        });

        // Add click handler
        marker.on('click', () => {
          onPhotoClick(photo);
        });

        clusterGroup.addLayer(marker);
      }
    });

    map.addLayer(clusterGroup);
    clusterGroupRef.current = clusterGroup;

    // Fit bounds to show all markers
    if (photos.some(p => p.location)) {
      const bounds = clusterGroup.getBounds();
      map.fitBounds(bounds, { padding: [50, 50] });
    }

    return () => {
      if (clusterGroupRef.current) {
        map.removeLayer(clusterGroupRef.current);
      }
    };
  }, [map, photos, currentLang, onPhotoClick]);

  return null;
};

const MapView = ({ photos, currentLang, onPhotoClick }) => {
  const photosWithLocation = photos.filter(p => p.location);
  
  // Default center (Europe)
  const defaultCenter = [48.0, 10.0];
  const defaultZoom = 4;

  return (
    <div className="map-view-container">
      <div className="map-info">
        <MapPin size={16} />
        <span>{photosWithLocation.length} photos with location</span>
      </div>
      
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        className="map-container"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MarkerClusterGroup
          photos={photosWithLocation}
          currentLang={currentLang}
          onPhotoClick={onPhotoClick}
        />
      </MapContainer>
    </div>
  );
};

export default MapView;
