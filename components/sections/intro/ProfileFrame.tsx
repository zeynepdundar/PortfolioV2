import Image from "next/image";

/**
 * The profile photo on a thin warm mat, like a print mounted in a magazine.
 * The photo carries the colour and character; the mat only frames it.
 */
export default function ProfileFrame() {
  return (
    <figure
      // A slight tilt, like a print set down on the page; frame width unchanged.
      className="-rotate-[1.5deg] rounded-[6px] bg-[#ece3d6] p-[4.5%] shadow-[0_12px_28px_-20px_rgba(70,50,40,0.28)] dark:bg-[#2a2622] dark:shadow-[0_12px_28px_-20px_rgba(0,0,0,0.55)]"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
        <Image
          src="/images/profile.png"
          alt="Zeynep Dündar"
          fill
          priority
          sizes="(max-width: 1023px) 200px, 248px"
          className="object-cover object-top contrast-[0.95]"
        />
      </div>
    </figure>
  );
}
