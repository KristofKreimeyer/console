import { useState, useEffect } from 'react';

interface LocationData {
  latitude: number;
  longitude: number;
  error?: string;
}

export const useLocation = (): LocationData => {
  const [location, setLocation] = useState<LocationData | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      console.error('❌ Geolocation wird nicht unterstützt.');
      setLocation({ latitude: 0, longitude: 0, error: 'Geolocation not supported' });
      return;
    }

    const success = (position: GeolocationPosition) => {
      console.log('✅ Standort erfolgreich abgerufen:', position.coords);
      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
    };

    const error = (err: GeolocationPositionError) => {
      console.error('❌ Fehler beim Abrufen des Standorts:', err);
      setLocation({ latitude: 0, longitude: 0, error: err.message });
    };

    navigator.geolocation.getCurrentPosition(success, error, {
      enableHighAccuracy: true,
      timeout: 10000, // 10 Sekunden Timeout
      maximumAge: 0,
    });
  }, []);

  return location || { latitude: 0, longitude: 0, error: 'Fetching location...' };
};
