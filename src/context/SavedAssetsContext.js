'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const SavedAssetsContext = createContext();

export function SavedAssetsProvider({ children }) {
    const [savedAssets, setSavedAssets] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem('savedAssets');
            if (saved) {
                setSavedAssets(JSON.parse(saved));
            }
        } catch (error) {
            console.error('Failed to load saved assets:', error);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    // Save to localStorage whenever savedAssets changes
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('savedAssets', JSON.stringify(savedAssets));
        }
    }, [savedAssets, isLoaded]);

    const saveAsset = (asset) => {
        setSavedAssets((prev) => {
            if (prev.some((item) => item.uniqueKey === asset.uniqueKey)) {
                return prev;
            }
            return [...prev, asset];
        });
    };

    const removeAsset = (uniqueKey) => {
        setSavedAssets((prev) => prev.filter((item) => item.uniqueKey !== uniqueKey));
    };

    const isSaved = (uniqueKey) => {
        return savedAssets.some((item) => item.uniqueKey === uniqueKey);
    };

    const toggleSave = (asset) => {
        // Create a unique key if it doesn't exist. 
        // Using lotNumber + type + price + province usually makes a good composite key 
        // effectively, but ideally we should have a real ID. 
        // For this app, we'll construct one if missing.
        const headerKey = asset.uniqueKey || `${asset.lotNumber}-${asset.type}-${asset.price}`;
        const assetWithKey = { ...asset, uniqueKey: headerKey };

        if (isSaved(headerKey)) {
            removeAsset(headerKey);
        } else {
            saveAsset(assetWithKey);
        }
    };

    return (
        <SavedAssetsContext.Provider value={{ savedAssets, saveAsset, removeAsset, isSaved, toggleSave, isLoaded }}>
            {children}
        </SavedAssetsContext.Provider>
    );
}

export function useSavedAssets() {
    return useContext(SavedAssetsContext);
}
