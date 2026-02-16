import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Activity, Clock, BarChart3 } from "lucide-react";

interface KPICardsProps {
    assetCount: number;
    lastUpdated: string;
}

export function KPICards({ assetCount, lastUpdated }: KPICardsProps) {
    const formattedTime = lastUpdated
        ? new Date(lastUpdated).toLocaleTimeString('tr-TR')
        : "⎯";

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Takip Edilen Varlıklar</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{assetCount}</div>
                    <p className="text-xs text-muted-foreground">Aktif izleme listesi</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Son Güncelleme</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{formattedTime}</div>
                    <p className="text-xs text-muted-foreground">Her dakika güncellenir</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Piyasa Durumu</CardTitle>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">Stabil</div>
                    <p className="text-xs text-muted-foreground">Oynaklık bazlı durum</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Örnek Kâr</CardTitle>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-green-500">+12.5%</div>
                    <p className="text-xs text-muted-foreground">Varsayımsal gösterge</p>
                </CardContent>
            </Card>
        </div>
    );
}
