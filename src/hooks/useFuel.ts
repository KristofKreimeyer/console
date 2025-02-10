import { useQuery } from '@tanstack/react-query';
import { useLocation } from './useLocation'; // Standort-Logik importieren

const API_KEY = '16c723fd-59a8-4685-22e6-f112ac9ff78a';

// 🔹 Definiere den erwarteten Typ für eine Tankstelle
export interface FuelStation {
  brand: string;
  price: number;
  street?: string;
  houseNumber?: string;
  place?: string;
}

// 🔹 Definiere den Typ für die API-Antwort
interface FuelApiResponse {
  stations: FuelStation[];
}

export const useFuel = (fuelType: string = 'diesel') => {
  const { latitude, longitude, error } = useLocation();

  return useQuery<FuelApiResponse>({
    queryKey: ['fuelPrices', latitude, longitude, fuelType],
    queryFn: async () => {
      if (error) throw new Error('❌ Standort konnte nicht ermittelt werden.');
      if (!latitude || !longitude) throw new Error('❌ Standortdaten fehlen.');

      const response = await fetch(
        `https://creativecommons.tankerkoenig.de/json/list.php?lat=${latitude}&lng=${longitude}&rad=4&sort=price&type=${fuelType}&apikey=${API_KEY}`
      );

      if (!response.ok) throw new Error('❌ Fehler beim Abrufen der Tankstellen-Daten.');

      const data: FuelApiResponse = await response.json();

      if (!data.stations || data.stations.length === 0) {
        return { stations: [] };
      }

      return data;
    },
    enabled: !!latitude && !!longitude, // Nur ausführen, wenn Standort vorhanden ist
  });
};
