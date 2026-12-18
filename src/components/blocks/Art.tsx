/** Image slot: shows `image` when there is one, otherwise the generated CSS artwork. */
export function Art({ art, image, className = '' }: { art: string; image?: string; className?: string }) {
  return (
    <div
      className={`art ${image ? 'photo' : art} ${className}`}
      style={image ? { backgroundImage: `url("${image}")` } : undefined}
    />
  );
}
