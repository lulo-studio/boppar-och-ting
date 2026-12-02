// Bildikonen som visas i platshållare tills riktiga bilder finns.
export default function PlaceholderIcon({ className = "ph-icon" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2" />
      <path d="m21 17-5-5-8 8" />
    </svg>
  );
}
