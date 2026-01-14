'use client';

import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useSavedAssets } from '../context/SavedAssetsContext';

// Fix for default Leaflet markers in Next.js/Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component to update map center when assets change
function MapController({ center }) {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.setView(center, map.getZoom());
        }
    }, [center, map]);
    return null;
}

export default function MapComponent({ assets, searchParams }) {
    const { toggleSave, isSaved } = useSavedAssets();
    const [markers, setMarkers] = useState([]);
    const [processingCount, setProcessingCount] = useState(0);
    const [mapCenter, setMapCenter] = useState([13.7563, 100.5018]); // Default Bangkok

    useEffect(() => {
        let isMounted = true;
        const processAssets = async () => {
            const newMarkers = [];
            const toGeocode = [];

            // 1. Check Cache first
            assets.forEach(asset => {
                // Construct a unique key for address
                const addressKey = `${asset.tumbol || ''} ${asset.ampur || ''} ${asset.province || ''}`.trim();

                if (!addressKey) return;

                const cached = localStorage.getItem(`geo_${addressKey}`);
                if (cached) {
                    try {
                        const { lat, lon } = JSON.parse(cached);
                        newMarkers.push({ ...asset, lat, lon });
                    } catch (e) {
                        // Invalid cache
                    }
                } else {
                    toGeocode.push({ ...asset, addressKey });
                }
            });

            // Set initial markers from cache
            if (isMounted) {
                setMarkers(prev => {
                    // Combine previous markers (if any) with knew known ones, avoiding duplicates
                    // For simplicity, just replacing or merging could work, but here we rebuild for the current 'assets' prop
                    return newMarkers;
                });

                // If we found some markers and map is at default, center on the first one
                if (newMarkers.length > 0) {
                    setMapCenter([parseFloat(newMarkers[0].lat), parseFloat(newMarkers[0].lon)]);
                }
            }

            // 2. Geocode the rest (Rate Limited)
            setProcessingCount(toGeocode.length);

            for (let i = 0; i < toGeocode.length; i++) {
                if (!isMounted) break;

                const item = toGeocode[i];

                // Delay 1 second between requests to respect Nominatim TOS
                await new Promise(r => setTimeout(r, 1000));

                try {
                    const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(item.addressKey)}&format=json&limit=1`, {
                        headers: {
                            'User-Agent': 'LandAuctionApp/1.0'
                        }
                    });

                    if (response.ok) {
                        const data = await response.json();
                        if (data && data.length > 0) {
                            const { lat, lon } = data[0];

                            // Cache it
                            localStorage.setItem(`geo_${item.addressKey}`, JSON.stringify({ lat, lon }));

                            if (isMounted) {
                                setMarkers(prev => [...prev, { ...item, lat, lon }]);
                                // Update center if it's the first one found
                                if (i === 0 && newMarkers.length === 0) {
                                    setMapCenter([parseFloat(lat), parseFloat(lon)]);
                                }
                            }
                        }
                    }
                } catch (err) {
                    console.error("Geocoding error", err);
                }

                if (isMounted) {
                    setProcessingCount(prev => prev - 1);
                }
            }
        };

        processAssets();

        return () => { isMounted = false; };
    }, [assets]);

    // Helper to build query string
    const buildDetailLink = (asset) => {
        const params = new URLSearchParams();
        params.set('province', asset.province || '');
        params.set('index', asset.rowIndex);
        params.set('type', asset.type);
        params.set('price', asset.price);
        params.set('lot', asset.lotNumber);
        params.set('details', asset.details);

        // Pass parent search params if available to ensure scraper finds the right item
        if (searchParams) {
            if (searchParams.ampur) params.set('search_ampur', searchParams.ampur);
            if (searchParams.tumbol) params.set('search_tumbol', searchParams.tumbol);
            if (searchParams.assetType) params.set('search_type', searchParams.assetType);
            if (searchParams.priceMin) params.set('search_price_min', searchParams.priceMin);
            if (searchParams.priceMax) params.set('search_price_max', searchParams.priceMax);
        }

        return `/asset/view?${params.toString()}`;
    };

    return (
        <div style={{ height: '500px', width: '100%', position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color, #e2e8f0)' }}>
            {processingCount > 0 && (
                <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    zIndex: 1000,
                    background: 'rgba(255, 255, 255, 0.9)',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    Geocoding remaining: {processingCount}...
                </div>
            )}

            <MapContainer
                center={mapCenter}
                zoom={10}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapController center={mapCenter} />

                {markers.map((asset, idx) => (
                    <Marker
                        key={`${asset.rowIndex}-${idx}`}
                        position={[asset.lat, asset.lon]}
                    >
                        <Popup>
                            <div style={{ width: '200px' }}>
                                {asset.imageUrl && (
                                    <div style={{ position: 'relative' }}>
                                        <img src={asset.imageUrl} alt="Asset" style={{ width: '100%', height: '120px', objectFit: 'cover', borderRadius: '4px', marginBottom: '8px' }} />
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                toggleSave(asset);
                                            }}
                                            style={{
                                                position: 'absolute',
                                                top: '5px',
                                                right: '5px',
                                                zIndex: 1000,
                                                background: 'white',
                                                border: 'none',
                                                borderRadius: '50%',
                                                width: '24px',
                                                height: '24px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                cursor: 'pointer',
                                                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                                                fontSize: '14px'
                                            }}
                                            title={isSaved(asset.uniqueKey || `${asset.lotNumber}-${asset.type}-${asset.price}`) ? "Remove from Saved" : "Save Item"}
                                        >
                                            {isSaved(asset.uniqueKey || `${asset.lotNumber}-${asset.type}-${asset.price}`) ? '♥' : '♡'}
                                        </button>
                                    </div>
                                )}
                                <div style={{ fontWeight: '600', marginBottom: '4px' }}>{asset.details}</div>
                                <div style={{ fontSize: '0.9rem', color: '#64748b' }}>
                                    <div>Lot: {asset.lotNumber}</div>
                                    <div style={{ color: '#0f766e', fontWeight: 'bold' }}>{asset.price} THB</div>
                                    <div>{asset.rai} ไร่ {asset.ngan} งาน {asset.wah} ตร.ว.</div>
                                </div>
                                <a href={buildDetailLink(asset)}
                                    style={{ display: 'block', marginTop: '8px', color: '#3b82f6', textDecoration: 'none', fontSize: '0.9rem' }}>
                                    View Details &rarr;
                                </a>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
