"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Search, ChevronDown, X, Check } from "lucide-react";

interface ComboboxOption {
    value: string;
    label: string;
    sublabel?: string;
}

interface ComboboxProps {
    options: ComboboxOption[];
    value: string;
    onValueChange: (value: string) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    disabled?: boolean;
    className?: string;
}

export function Combobox({
    options,
    value,
    onValueChange,
    placeholder = "Seçiniz...",
    searchPlaceholder = "Ara...",
    disabled = false,
    className,
}: ComboboxProps) {
    const [open, setOpen] = React.useState(false);
    const [search, setSearch] = React.useState("");
    const containerRef = React.useRef<HTMLDivElement>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const filteredOptions = React.useMemo(() => {
        if (!search) return options;
        const lower = search.toLowerCase();
        return options.filter(
            (o) =>
                o.value.toLowerCase().includes(lower) ||
                o.label.toLowerCase().includes(lower) ||
                o.sublabel?.toLowerCase().includes(lower)
        );
    }, [options, search]);

    const selectedOption = options.find((o) => o.value === value);

    // Dışarı tıklayınca kapat
    React.useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (
                containerRef.current &&
                !containerRef.current.contains(e.target as Node)
            ) {
                setOpen(false);
                setSearch("");
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Açıldığında input'a focus
    React.useEffect(() => {
        if (open && inputRef.current) {
            inputRef.current.focus();
        }
    }, [open]);

    return (
        <div ref={containerRef} className={cn("relative", className)}>
            {/* Trigger */}
            <button
                type="button"
                disabled={disabled}
                onClick={() => setOpen(!open)}
                className={cn(
                    "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background",
                    "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    "hover:bg-accent hover:text-accent-foreground transition-colors"
                )}
            >
                <span
                    className={cn(
                        "truncate",
                        !selectedOption && "text-muted-foreground"
                    )}
                >
                    {selectedOption
                        ? `${selectedOption.label}${selectedOption.sublabel ? ` (${selectedOption.sublabel})` : ""}`
                        : placeholder}
                </span>
                <div className="flex items-center gap-1">
                    {value && (
                        <span
                            role="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onValueChange("");
                                setSearch("");
                            }}
                            className="rounded-sm p-0.5 hover:bg-muted"
                        >
                            <X className="h-3.5 w-3.5 text-muted-foreground" />
                        </span>
                    )}
                    <ChevronDown
                        className={cn(
                            "h-4 w-4 text-muted-foreground transition-transform",
                            open && "rotate-180"
                        )}
                    />
                </div>
            </button>

            {/* Dropdown */}
            {open && (
                <div className="absolute z-50 mt-1 w-full rounded-md border bg-popover shadow-lg animate-in fade-in-0 zoom-in-95">
                    {/* Arama inputu */}
                    <div className="flex items-center border-b px-3">
                        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                        <input
                            ref={inputRef}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder={searchPlaceholder}
                            className="flex h-10 w-full bg-transparent py-3 pl-2 text-sm outline-none placeholder:text-muted-foreground"
                        />
                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="rounded-sm p-0.5 hover:bg-muted"
                            >
                                <X className="h-3.5 w-3.5 text-muted-foreground" />
                            </button>
                        )}
                    </div>

                    {/* Seçenekler */}
                    <div className="max-h-60 overflow-y-auto p-1">
                        {filteredOptions.length === 0 ? (
                            <div className="py-6 text-center text-sm text-muted-foreground">
                                Sonuç bulunamadı.
                            </div>
                        ) : (
                            filteredOptions.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => {
                                        onValueChange(option.value);
                                        setOpen(false);
                                        setSearch("");
                                    }}
                                    className={cn(
                                        "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm cursor-pointer",
                                        "hover:bg-accent hover:text-accent-foreground",
                                        "transition-colors",
                                        value === option.value &&
                                        "bg-accent/50"
                                    )}
                                >
                                    <Check
                                        className={cn(
                                            "h-4 w-4 shrink-0",
                                            value === option.value
                                                ? "opacity-100 text-primary"
                                                : "opacity-0"
                                        )}
                                    />
                                    <span className="truncate font-medium">
                                        {option.label}
                                    </span>
                                    {option.sublabel && (
                                        <span className="ml-auto text-xs text-muted-foreground">
                                            {option.sublabel}
                                        </span>
                                    )}
                                </button>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
