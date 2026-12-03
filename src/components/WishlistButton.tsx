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
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(gameId);
            }}
            className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow transition hover:scale-110 ${active ? "text-red-600" : "text-slate-500"
                } ${className}`}
        >
            <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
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