import { useWishlist } from "../hooks/useWishlist";

interface Props {
    gameId: string | number;
    className?: string;
}

export default function WishlistButton({ gameId, className = "" }: Props) {
    const { isInWishlist, toggleWishlist } = useWishlist();
    const active = isInWishlist(gameId);

    return (
        <button
            type="button"
            aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={active}
            title={active ? "Remove from wishlist" : "Add to wishlist"}
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(gameId);
            }}
            className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-500 shadow-md ring-1 ring-slate-200 transition-all duration-200 hover:scale-105 hover:text-red-600 active:scale-95 ${active ? "text-red-600 ring-red-300" : ""
                } ${className}`}
        >
            <svg
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill={active ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
        </button>
    );
}