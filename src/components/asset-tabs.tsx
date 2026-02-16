'use client';

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star } from "lucide-react";

interface AssetTabsProps {
    activeTab: string;
    onTabChange: (value: string) => void;
    favoriteCount?: number;
}

export function AssetTabs({ activeTab, onTabChange, favoriteCount = 0 }: AssetTabsProps) {
    return (
        <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
            <TabsList className="flex w-full overflow-x-auto lg:w-[520px] h-auto flex-wrap sm:flex-nowrap gap-1 p-1">
                <TabsTrigger value="ALL" className="flex-1 min-w-fit text-xs sm:text-sm">Hepsi</TabsTrigger>
                <TabsTrigger value="FAV" className="flex-1 min-w-fit text-xs sm:text-sm flex items-center gap-1">
                    <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    <span>Fav</span>
                    {favoriteCount > 0 && (
                        <span className="text-[10px] bg-primary/20 text-primary px-1 py-0 rounded-full font-bold leading-tight">
                            {favoriteCount}
                        </span>
                    )}
                </TabsTrigger>
                <TabsTrigger value="CRYPTO" className="flex-1 min-w-fit text-xs sm:text-sm">Kripto</TabsTrigger>
                <TabsTrigger value="FX" className="flex-1 min-w-fit text-xs sm:text-sm">Döviz</TabsTrigger>
                <TabsTrigger value="METAL" className="flex-1 min-w-fit text-xs sm:text-sm">Metal</TabsTrigger>
            </TabsList>
        </Tabs>
    );
}
