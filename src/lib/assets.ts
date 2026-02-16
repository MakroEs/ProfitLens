import { Asset } from './types';

export const ASSETS: Asset[] = [
    // Kripto Paralar
    { id: 'BTC-TRY', symbol: 'BTC/TRY', name: 'Bitcoin', type: 'CRYPTO', source: 'btcturk' },
    { id: 'ETH-TRY', symbol: 'ETH/TRY', name: 'Ethereum', type: 'CRYPTO', source: 'btcturk' },
    { id: 'USDT-TRY', symbol: 'USDT/TRY', name: 'Tether', type: 'CRYPTO', source: 'btcturk' },

    // Dövizler
    { id: 'USD-TRY', symbol: 'USD/TRY', name: 'Amerikan Doları', type: 'FX', source: 'tcmb' },
    { id: 'EUR-TRY', symbol: 'EUR/TRY', name: 'Euro', type: 'FX', source: 'tcmb' },
    { id: 'GBP-TRY', symbol: 'GBP/TRY', name: 'İngiliz Sterlini', type: 'FX', source: 'tcmb' },
    { id: 'JPY-TRY', symbol: 'JPY/TRY', name: 'Japon Yeni', type: 'FX', source: 'tcmb' },
    { id: 'CHF-TRY', symbol: 'CHF/TRY', name: 'İsviçre Frangı', type: 'FX', source: 'tcmb' },
    { id: 'CAD-TRY', symbol: 'CAD/TRY', name: 'Kanada Doları', type: 'FX', source: 'tcmb' },
    { id: 'AUD-TRY', symbol: 'AUD/TRY', name: 'Avustralya Doları', type: 'FX', source: 'tcmb' },
    { id: 'DKK-TRY', symbol: 'DKK/TRY', name: 'Danimarka Kronu', type: 'FX', source: 'tcmb' },
    { id: 'NOK-TRY', symbol: 'NOK/TRY', name: 'Norveç Kronu', type: 'FX', source: 'tcmb' },
    { id: 'SEK-TRY', symbol: 'SEK/TRY', name: 'İsveç Kronu', type: 'FX', source: 'tcmb' },
    { id: 'SAR-TRY', symbol: 'SAR/TRY', name: 'Suudi Arabistan Riyali', type: 'FX', source: 'tcmb' },
    { id: 'KWD-TRY', symbol: 'KWD/TRY', name: 'Kuveyt Dinarı', type: 'FX', source: 'tcmb' },
    { id: 'AED-TRY', symbol: 'AED/TRY', name: 'BAE Dirhemi', type: 'FX', source: 'tcmb' },
    { id: 'CNY-TRY', symbol: 'CNY/TRY', name: 'Çin Yuanı', type: 'FX', source: 'tcmb' },
    { id: 'RUB-TRY', symbol: 'RUB/TRY', name: 'Rus Rublesi', type: 'FX', source: 'tcmb' },

    // Kıymetli Madenler
    { id: 'XAU-TRY', symbol: 'XAU/TRY', name: 'Altın (Ons)', type: 'METAL', source: 'tcmb' },
    { id: 'XAG-TRY', symbol: 'XAG/TRY', name: 'Gümüş (Ons)', type: 'METAL', source: 'tcmb' },
    { id: 'XPT-TRY', symbol: 'XPT/TRY', name: 'Platin (Ons)', type: 'METAL', source: 'tcmb' },
];

export const DEFAULT_WATCHLIST = ['BTC-TRY', 'ETH-TRY', 'USDT-TRY', 'USD-TRY', 'EUR-TRY', 'XAU-TRY'];
