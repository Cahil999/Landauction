(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/MapComponent.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MapComponent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$MapContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/MapContainer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$TileLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/TileLayer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Marker$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/Marker.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Popup$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/Popup.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/hooks.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$SavedAssetsContext$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/SavedAssetsContext.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
// Fix for default Leaflet markers in Next.js/Webpack
delete __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Icon.Default.prototype._getIconUrl;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
});
// Component to update map center when assets change
function MapController({ center }) {
    _s();
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MapController.useEffect": ()=>{
            if (center) {
                map.setView(center, map.getZoom());
            }
        }
    }["MapController.useEffect"], [
        center,
        map
    ]);
    return null;
}
_s(MapController, "IoceErwr5KVGS9kN4RQ1bOkYMAg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$hooks$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMap"]
    ];
});
_c = MapController;
function MapComponent({ assets, searchParams }) {
    _s1();
    const { toggleSave, isSaved } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$SavedAssetsContext$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSavedAssets"])();
    const [markers, setMarkers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [processingCount, setProcessingCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [mapCenter, setMapCenter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        13.7563,
        100.5018
    ]); // Default Bangkok
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MapComponent.useEffect": ()=>{
            let isMounted = true;
            const processAssets = {
                "MapComponent.useEffect.processAssets": async ()=>{
                    const newMarkers = [];
                    const toGeocode = [];
                    // 1. Check Cache first
                    assets.forEach({
                        "MapComponent.useEffect.processAssets": (asset)=>{
                            // Construct a unique key for address
                            const addressKey = `${asset.tumbol || ''} ${asset.ampur || ''} ${asset.province || ''}`.trim();
                            if (!addressKey) return;
                            const cached = localStorage.getItem(`geo_${addressKey}`);
                            if (cached) {
                                try {
                                    const { lat, lon } = JSON.parse(cached);
                                    newMarkers.push({
                                        ...asset,
                                        lat,
                                        lon
                                    });
                                } catch (e) {
                                // Invalid cache
                                }
                            } else {
                                toGeocode.push({
                                    ...asset,
                                    addressKey
                                });
                            }
                        }
                    }["MapComponent.useEffect.processAssets"]);
                    // Set initial markers from cache
                    if (isMounted) {
                        setMarkers({
                            "MapComponent.useEffect.processAssets": (prev)=>{
                                // Combine previous markers (if any) with knew known ones, avoiding duplicates
                                // For simplicity, just replacing or merging could work, but here we rebuild for the current 'assets' prop
                                return newMarkers;
                            }
                        }["MapComponent.useEffect.processAssets"]);
                        // If we found some markers and map is at default, center on the first one
                        if (newMarkers.length > 0) {
                            setMapCenter([
                                parseFloat(newMarkers[0].lat),
                                parseFloat(newMarkers[0].lon)
                            ]);
                        }
                    }
                    // 2. Geocode the rest (Rate Limited)
                    setProcessingCount(toGeocode.length);
                    for(let i = 0; i < toGeocode.length; i++){
                        if (!isMounted) break;
                        const item = toGeocode[i];
                        // Delay 1 second between requests to respect Nominatim TOS
                        await new Promise({
                            "MapComponent.useEffect.processAssets": (r)=>setTimeout(r, 1000)
                        }["MapComponent.useEffect.processAssets"]);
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
                                    localStorage.setItem(`geo_${item.addressKey}`, JSON.stringify({
                                        lat,
                                        lon
                                    }));
                                    if (isMounted) {
                                        setMarkers({
                                            "MapComponent.useEffect.processAssets": (prev)=>[
                                                    ...prev,
                                                    {
                                                        ...item,
                                                        lat,
                                                        lon
                                                    }
                                                ]
                                        }["MapComponent.useEffect.processAssets"]);
                                        // Update center if it's the first one found
                                        if (i === 0 && newMarkers.length === 0) {
                                            setMapCenter([
                                                parseFloat(lat),
                                                parseFloat(lon)
                                            ]);
                                        }
                                    }
                                }
                            }
                        } catch (err) {
                            console.error("Geocoding error", err);
                        }
                        if (isMounted) {
                            setProcessingCount({
                                "MapComponent.useEffect.processAssets": (prev)=>prev - 1
                            }["MapComponent.useEffect.processAssets"]);
                        }
                    }
                }
            }["MapComponent.useEffect.processAssets"];
            processAssets();
            return ({
                "MapComponent.useEffect": ()=>{
                    isMounted = false;
                }
            })["MapComponent.useEffect"];
        }
    }["MapComponent.useEffect"], [
        assets
    ]);
    // Helper to build query string
    const buildDetailLink = (asset)=>{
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            height: '500px',
            width: '100%',
            position: 'relative',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid var(--border-color, #e2e8f0)'
        },
        children: [
            processingCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    zIndex: 1000,
                    background: 'rgba(255, 255, 255, 0.9)',
                    padding: '4px 12px',
                    borderRadius: '4px',
                    fontSize: '0.8rem',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                },
                children: [
                    "Geocoding remaining: ",
                    processingCount,
                    "..."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MapComponent.js",
                lineNumber: 149,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$MapContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MapContainer"], {
                center: mapCenter,
                zoom: 10,
                style: {
                    height: '100%',
                    width: '100%'
                },
                scrollWheelZoom: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$TileLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TileLayer"], {
                        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                        url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MapComponent.js",
                        lineNumber: 170,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MapController, {
                        center: mapCenter
                    }, void 0, false, {
                        fileName: "[project]/src/components/MapComponent.js",
                        lineNumber: 174,
                        columnNumber: 17
                    }, this),
                    markers.map((asset, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Marker$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Marker"], {
                            position: [
                                asset.lat,
                                asset.lon
                            ],
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Popup$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Popup"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        width: '200px'
                                    },
                                    children: [
                                        asset.imageUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                position: 'relative'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: asset.imageUrl,
                                                    alt: "Asset",
                                                    style: {
                                                        width: '100%',
                                                        height: '120px',
                                                        objectFit: 'cover',
                                                        borderRadius: '4px',
                                                        marginBottom: '8px'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MapComponent.js",
                                                    lineNumber: 185,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        toggleSave(asset);
                                                    },
                                                    style: {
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
                                                    },
                                                    title: isSaved(asset.uniqueKey || `${asset.lotNumber}-${asset.type}-${asset.price}`) ? "Remove from Saved" : "Save Item",
                                                    children: isSaved(asset.uniqueKey || `${asset.lotNumber}-${asset.type}-${asset.price}`) ? '♥' : '♡'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MapComponent.js",
                                                    lineNumber: 186,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MapComponent.js",
                                            lineNumber: 184,
                                            columnNumber: 37
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                fontWeight: '600',
                                                marginBottom: '4px'
                                            },
                                            children: asset.details
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MapComponent.js",
                                            lineNumber: 215,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                fontSize: '0.9rem',
                                                color: '#64748b'
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        "Lot: ",
                                                        asset.lotNumber
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MapComponent.js",
                                                    lineNumber: 217,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        color: '#0f766e',
                                                        fontWeight: 'bold'
                                                    },
                                                    children: [
                                                        asset.price,
                                                        " THB"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MapComponent.js",
                                                    lineNumber: 218,
                                                    columnNumber: 37
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        asset.rai,
                                                        " ไร่ ",
                                                        asset.ngan,
                                                        " งาน ",
                                                        asset.wah,
                                                        " ตร.ว."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MapComponent.js",
                                                    lineNumber: 219,
                                                    columnNumber: 37
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MapComponent.js",
                                            lineNumber: 216,
                                            columnNumber: 33
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: buildDetailLink(asset),
                                            style: {
                                                display: 'block',
                                                marginTop: '8px',
                                                color: '#3b82f6',
                                                textDecoration: 'none',
                                                fontSize: '0.9rem'
                                            },
                                            children: "View Details →"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MapComponent.js",
                                            lineNumber: 221,
                                            columnNumber: 33
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/MapComponent.js",
                                    lineNumber: 182,
                                    columnNumber: 29
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/MapComponent.js",
                                lineNumber: 181,
                                columnNumber: 25
                            }, this)
                        }, `${asset.rowIndex}-${idx}`, false, {
                            fileName: "[project]/src/components/MapComponent.js",
                            lineNumber: 177,
                            columnNumber: 21
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MapComponent.js",
                lineNumber: 164,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MapComponent.js",
        lineNumber: 147,
        columnNumber: 9
    }, this);
}
_s1(MapComponent, "0Kq5O3fb8iDrInBpU6y+ClZRj48=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$SavedAssetsContext$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSavedAssets"]
    ];
});
_c1 = MapComponent;
var _c, _c1;
__turbopack_context__.k.register(_c, "MapController");
__turbopack_context__.k.register(_c1, "MapComponent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/MapComponent.js [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/MapComponent.js [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=src_components_MapComponent_fddb70a0.js.map