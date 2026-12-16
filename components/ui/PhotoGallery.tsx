import Image from "next/image";

export type PhotoItem = {
  src: string;
  alt: string;
  rotate?: string;
  y?: string;
};

type PhotoGalleryProps = {
  photos: PhotoItem[];
  className?: string;
};

/**
 * A loose row of small paper prints, in the same hand as the hero's profile
 * photo: off-cream border with a faint edge line (so it reads on the page's
 * paper), square-ish corners, a light shadow and a slight, uneven tilt.
 */
export default function PhotoGallery({
  photos,
  className = "",
}: PhotoGalleryProps) {
  return (
    <ul
      className={`flex list-none items-end gap-3 overflow-visible px-1 py-4 sm:gap-5 ${className}`}
    >
      {photos.map((photo, index) => (
        <li
          key={index}
          className="relative min-w-0 max-w-[140px] flex-1"
          style={{
            transform: `rotate(${photo.rotate || "0deg"}) translateY(${photo.y || "0px"})`,
          }}
        >
          <figure className="rounded-[4px] bg-[#ede6dd] p-[6%] pb-[9%] shadow-[0_0_0_1px_rgba(70,50,40,0.08),0_10px_22px_-14px_rgba(70,50,40,0.32)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 dark:bg-[#2a2622] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_10px_22px_-14px_rgba(0,0,0,0.6)]">
            {/* Same 3:4 window for every print, so the row lines up */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="140px"
                className="object-cover"
              />
            </div>
          </figure>
        </li>
      ))}
    </ul>
  );
}
