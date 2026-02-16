'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'netkar-favorites';

export function useFavorites() {
    const [favorites, setFavorites] = useState<string[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // localStorage'dan yükle
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                setFavorites(JSON.parse(stored));
            }
        } catch (e) {
            console.error('Favoriler yüklenemedi:', e);
        }
        setIsLoaded(true);
    }, []);

    // localStorage'a kaydet
    useEffect(() => {
        if (isLoaded) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
            } catch (e) {
                console.error('Favoriler kaydedilemedi:', e);
            }
        }
    }, [favorites, isLoaded]);

    const toggleFavorite = useCallback((assetId: string) => {
        setFavorites(prev => {
            if (prev.includes(assetId)) {
                return prev.filter(id => id !== assetId);
            }
            return [...prev, assetId];
        });
    }, []);

    const isFavorite = useCallback((assetId: string) => {
        return favorites.includes(assetId);
    }, [favorites]);

    return { favorites, toggleFavorite, isFavorite, isLoaded };
}
