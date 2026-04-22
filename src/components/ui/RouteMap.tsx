'use client';
import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import 'leaflet-routing-machine';

interface Location {
  lat: number;
  lng: number;
  address?: string;
}

interface RouteMapProps {
  donorLocation: Location;
}

// Fix leaflet icon issue in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export function RouteMap({ donorLocation }: RouteMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const routingControlRef = useRef<L.Routing.Control | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !mapRef.current) return;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([donorLocation.lat, donorLocation.lng], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(mapInstanceRef.current);
    }

    const map = mapInstanceRef.current;

    // Try to get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const volLat = position.coords.latitude;
          const volLng = position.coords.longitude;

          if (routingControlRef.current) {
            map.removeControl(routingControlRef.current);
          }

          routingControlRef.current = L.Routing.control({
            waypoints: [
              L.latLng(volLat, volLng),
              L.latLng(donorLocation.lat, donorLocation.lng),
            ],
            routeWhileDragging: false,
            addWaypoints: false,
            fitSelectedRoutes: true,
            showAlternatives: false,
            lineOptions: {
              styles: [{ color: '#1D9E75', opacity: 0.8, weight: 5 }],
              extendToWaypoints: true,
              missingRouteTolerance: 0,
            },
          }).addTo(map);
        },
        (err) => {
          console.error("Error getting location:", err);
          // Fallback to just showing donor location
          L.marker([donorLocation.lat, donorLocation.lng]).addTo(map)
            .bindPopup('Donor Location').openPopup();
        }
      );
    } else {
      L.marker([donorLocation.lat, donorLocation.lng]).addTo(map)
        .bindPopup('Donor Location').openPopup();
    }

    return () => {
      if (routingControlRef.current && map) {
        map.removeControl(routingControlRef.current);
      }
    };
  }, [donorLocation]);

  const openGoogleMaps = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const volLat = position.coords.latitude;
          const volLng = position.coords.longitude;
          window.open(`https://www.google.com/maps/dir/?api=1&origin=${volLat},${volLng}&destination=${donorLocation.lat},${donorLocation.lng}`, '_blank');
        },
        () => {
          window.open(`https://www.google.com/maps/search/?api=1&query=${donorLocation.lat},${donorLocation.lng}`, '_blank');
        }
      );
    } else {
      window.open(`https://www.google.com/maps/search/?api=1&query=${donorLocation.lat},${donorLocation.lng}`, '_blank');
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div 
        ref={mapRef} 
        className="w-full h-[300px] rounded-[12px] border border-[#e8e8e4] overflow-hidden z-0 relative"
      />
      <button
        onClick={openGoogleMaps}
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-[8px] bg-[#E6F1FB] text-[#0C447C] text-[13px] font-medium hover:bg-[#d4e6f9] transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        Open in Google Maps
      </button>
    </div>
  );
}
