'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Calculator, Wallet, Moon, Sun, TrendingUp, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';

const navItems = [
    { name: 'Pazar Paneli', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Hesap Makinesi', href: '/calculator', icon: Calculator },
    { name: 'Portföy', href: '/portfolio', icon: Wallet },
];

export function AppShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { setTheme, theme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    // Sayfa değiştiğinde mobil menüyü kapat
    React.useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                    {/* Logo — anasayfaya yönlendir */}
                    <Link
                        href="/dashboard"
                        className="flex items-center gap-2 font-bold text-xl tracking-tight hover:opacity-80 transition-opacity"
                    >
                        <TrendingUp className="h-6 w-6 text-primary" />
                        <span>NetKâr</span>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
                                    pathname.startsWith(item.href) ? "text-primary border-b-2 border-primary py-1" : "text-muted-foreground"
                                )}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        >
                            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                            <Moon className="h-5 w-5 absolute rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                            <span className="sr-only">Temayı değiştir</span>
                        </Button>

                        {/* Mobil menü butonu */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                            <span className="sr-only">Menü</span>
                        </Button>
                    </div>
                </div>

                {/* Mobil menü dropdown */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t bg-background/95 backdrop-blur">
                        <nav className="max-w-7xl mx-auto flex flex-col px-4 py-3 space-y-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                                        pathname.startsWith(item.href)
                                            ? "bg-primary/10 text-primary"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    {item.name}
                                </Link>
                            ))}
                        </nav>
                    </div>
                )}
            </header>

            <main className="flex-1 max-w-7xl w-full mx-auto py-6 md:py-8 px-4 md:px-6">
                {children}
            </main>

            <footer className="border-t py-6">
                <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 md:h-12 md:flex-row px-4">
                    <p className="text-center text-sm leading-loose text-muted-foreground">
                        Kâr görselleştirme aracı. BtcTurk & TCMB üzerinden canlı veriler.
                    </p>
                </div>
            </footer>
        </div>
    );
}
