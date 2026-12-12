export const FALLBACK_IMAGE = "/images/placeholder.svg";

export function handleImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = FALLBACK_IMAGE;
}
