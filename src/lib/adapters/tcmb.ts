import { Quote } from '../types';
import { DOMParser } from 'xmldom';

export async function fetchTCMBQuotes(): Promise<Quote[]> {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);
        const res = await fetch('https://www.tcmb.gov.tr/kurlar/today.xml', {
            signal: controller.signal,
        });
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error('TCMB API hatası');

        const xmlText = await res.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        const currencies = xmlDoc.getElementsByTagName('Currency');

        const quotes: Quote[] = [];
        const timestamp = new Date().toISOString();

        for (let i = 0; i < currencies.length; i++) {
            const currency = currencies[i];
            const code = currency.getAttribute('CurrencyCode');
            const forexSelling = currency.getElementsByTagName('ForexSelling')[0]?.textContent;
            const banknoteSelling = currency.getElementsByTagName('BanknoteSelling')[0]?.textContent;

            if (code && (forexSelling || banknoteSelling)) {
                // ForexSelling öncelikli, yoksa BanknoteSelling kullan
                const priceStr = forexSelling || banknoteSelling;
                const price = parseFloat(priceStr || '');

                if (!isNaN(price) && price > 0) {
                    quotes.push({
                        assetId: `${code}-TRY`,
                        price,
                        change24h: null,
                        timestamp,
                        source: 'tcmb',
                    });
                }
            }
        }

        return quotes;
    } catch (error) {
        console.error('TCMB Adaptör Hatası:', error);
        return [];
    }
}

