(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/context/SavedAssetsContext.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SavedAssetsProvider",
    ()=>SavedAssetsProvider,
    "useSavedAssets",
    ()=>useSavedAssets
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
const SavedAssetsContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])();
function SavedAssetsProvider({ children }) {
    _s();
    const [savedAssets, setSavedAssets] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoaded, setIsLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Load from localStorage on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SavedAssetsProvider.useEffect": ()=>{
            try {
                const saved = localStorage.getItem('savedAssets');
                if (saved) {
                    setSavedAssets(JSON.parse(saved));
                }
            } catch (error) {
                console.error('Failed to load saved assets:', error);
            } finally{
                setIsLoaded(true);
            }
        }
    }["SavedAssetsProvider.useEffect"], []);
    // Save to localStorage whenever savedAssets changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SavedAssetsProvider.useEffect": ()=>{
            if (isLoaded) {
                localStorage.setItem('savedAssets', JSON.stringify(savedAssets));
            }
        }
    }["SavedAssetsProvider.useEffect"], [
        savedAssets,
        isLoaded
    ]);
    const saveAsset = (asset)=>{
        setSavedAssets((prev)=>{
            if (prev.some((item)=>item.uniqueKey === asset.uniqueKey)) {
                return prev;
            }
            return [
                ...prev,
                asset
            ];
        });
    };
    const removeAsset = (uniqueKey)=>{
        setSavedAssets((prev)=>prev.filter((item)=>item.uniqueKey !== uniqueKey));
    };
    const isSaved = (uniqueKey)=>{
        return savedAssets.some((item)=>item.uniqueKey === uniqueKey);
    };
    const toggleSave = (asset)=>{
        // Create a unique key if it doesn't exist. 
        // Using lotNumber + type + price + province usually makes a good composite key 
        // effectively, but ideally we should have a real ID. 
        // For this app, we'll construct one if missing.
        const headerKey = asset.uniqueKey || `${asset.lotNumber}-${asset.type}-${asset.price}`;
        const assetWithKey = {
            ...asset,
            uniqueKey: headerKey
        };
        if (isSaved(headerKey)) {
            removeAsset(headerKey);
        } else {
            saveAsset(assetWithKey);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SavedAssetsContext.Provider, {
        value: {
            savedAssets,
            saveAsset,
            removeAsset,
            isSaved,
            toggleSave,
            isLoaded
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/SavedAssetsContext.js",
        lineNumber: 65,
        columnNumber: 9
    }, this);
}
_s(SavedAssetsProvider, "vP0q0kOLXn0HxOFZBsZpTPT6Ex4=");
_c = SavedAssetsProvider;
function useSavedAssets() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(SavedAssetsContext);
}
_s1(useSavedAssets, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "SavedAssetsProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_context_SavedAssetsContext_b477fde1.js.map