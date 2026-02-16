"use client";

import { useMemo } from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    XAxis,
    YAxis,
} from "recharts";
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart";
import { PriceHistoryPoint } from "@/hooks/use-price-history";

interface PriceChartProps {
    data: PriceHistoryPoint[];
    assetId: string;
    isPositive: boolean;
}

const chartConfig = {
    price: {
        label: "Fiyat",
        color: "var(--chart-1)",
    },
} satisfies ChartConfig;

export function PriceChart({ data, assetId, isPositive }: PriceChartProps) {
    const formattedData = useMemo(() => {
        return data.map((point) => ({
            ...point,
            formattedDate: new Date(point.date).toLocaleDateString("tr-TR", {
                day: "numeric",
                month: "short",
            }),
        }));
    }, [data]);

    const { min, max } = useMemo(() => {
        const prices = data.map((d) => d.price);
        const minPrice = Math.min(...prices);
        const maxPrice = Math.max(...prices);
        const padding = (maxPrice - minPrice) * 0.1;
        return {
            min: Math.floor(minPrice - padding),
            max: Math.ceil(maxPrice + padding),
        };
    }, [data]);

    const gradientColor = isPositive
        ? "var(--color-positive)"
        : "var(--color-negative)";

    return (
        <div
            style={
                {
                    "--color-positive": "oklch(0.65 0.2 145)",
                    "--color-negative": "oklch(0.65 0.2 25)",
                } as React.CSSProperties
            }
        >
            <ChartContainer
                config={chartConfig}
                className="h-[350px] w-full"
            >
                <AreaChart
                    data={formattedData}
                    margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                >
                    <defs>
                        <linearGradient
                            id="priceGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="5%"
                                stopColor={gradientColor}
                                stopOpacity={0.4}
                            />
                            <stop
                                offset="95%"
                                stopColor={gradientColor}
                                stopOpacity={0.0}
                            />
                        </linearGradient>
                    </defs>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        className="stroke-muted/30"
                        vertical={false}
                    />
                    <XAxis
                        dataKey="formattedDate"
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        interval="preserveStartEnd"
                        tick={{ fontSize: 11 }}
                    />
                    <YAxis
                        domain={[min, max]}
                        tickLine={false}
                        axisLine={false}
                        tickMargin={8}
                        tick={{ fontSize: 11 }}
                        tickFormatter={(value) =>
                            value.toLocaleString("tr-TR", {
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 2,
                            })
                        }
                        width={70}
                    />
                    <ChartTooltip
                        content={
                            <ChartTooltipContent
                                formatter={(value, name) => (
                                    <div className="flex items-center gap-2">
                                        <span className="text-muted-foreground">
                                            Fiyat:
                                        </span>
                                        <span className="font-mono font-bold">
                                            {Number(value).toLocaleString(
                                                "tr-TR",
                                                {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 4,
                                                }
                                            )}{" "}
                                            TRY
                                        </span>
                                    </div>
                                )}
                            />
                        }
                    />
                    <Area
                        type="monotone"
                        dataKey="price"
                        stroke={gradientColor}
                        strokeWidth={2.5}
                        fill="url(#priceGradient)"
                        dot={false}
                        activeDot={{
                            r: 5,
                            fill: gradientColor,
                            stroke: "var(--background)",
                            strokeWidth: 2,
                        }}
                    />
                </AreaChart>
            </ChartContainer>
        </div>
    );
}
