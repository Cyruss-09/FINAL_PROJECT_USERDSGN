import { useCallback, useMemo, useSyncExternalStore } from "react";

const KEY = "novaplay-wishlist";
type Id = string | number;

const listeners = new Set<() => void>();

function read(): string {
    try {
        return localStorage.getItem(KEY) ?? "[]";
    } catch {
        return "[]";
    }
}

function subscribe(callback: () => void) {
    listeners.add(callback);
    window.addEventListener("storage", callback);
    return () => {
        listeners.delete(callback);
        window.removeEventListener("storage", callback);
    };
}

function write(ids: Id[]) {
    try {
        localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {

    }
    listeners.forEach((listener) => listener());
}

export function useWishlist() {
    const raw = useSyncExternalStore(subscribe, read, () => "[]");

    const wishlist = useMemo<Id[]>(() => {
        try {
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }, [raw]);

    const isInWishlist = useCallback((id: Id) => wishlist.includes(id), [wishlist]);

    const toggleWishlist = useCallback(
        (id: Id) => {
            write(wishlist.includes(id) ? wishlist.filter((x) => x !== id) : [...wishlist, id]);
        },
        [wishlist]
    );

    return { wishlist, isInWishlist, toggleWishlist };
}