import Image from "next/image";

export default function PointerFollowImage({ src, alt }) {
  return (
    <div className="about-image-parallax">
      <div className="about-image-viewport">
        <Image
          src={src}
          alt={alt}
          width={900}
          height={900}
          sizes="(max-width: 1024px) 100vw, 34rem"
          className="about-image-parallax__image"
        />
      </div>
    </div>
  );
}
