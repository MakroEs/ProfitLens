import { CalcResult } from './types';

/**
 * Calculates profit and ROI based on amount, prices and fees.
 * 
 * units = amountTRY / buyPrice
 * targetValue = units * targetPrice
 * grossProfit = targetValue - amountTRY
 * feeCost = (amountTRY + targetValue) * (feePercent/100)
 * netProfit = grossProfit - feeCost
 * roi% = (netProfit / amountTRY) * 100
 */
export function calculateProfit(
    amountTRY: number,
    buyPrice: number,
    targetPrice: number,
    feePercent: number = 0
): CalcResult {
    if (amountTRY <= 0 || buyPrice <= 0) {
        return {
            units: 0,
            targetValueTRY: 0,
            grossProfitTRY: 0,
            netProfitTRY: 0,
            roi: 0,
        };
    }

    const units = amountTRY / buyPrice;
    const targetValueTRY = units * targetPrice;
    const grossProfitTRY = targetValueTRY - amountTRY;
    const totalVolume = amountTRY + targetValueTRY;
    const feeCost = totalVolume * (feePercent / 100);
    const netProfitTRY = grossProfitTRY - feeCost;
    const roi = (netProfitTRY / amountTRY) * 100;

    return {
        units,
        targetValueTRY,
        grossProfitTRY,
        netProfitTRY,
        roi,
    };
}
