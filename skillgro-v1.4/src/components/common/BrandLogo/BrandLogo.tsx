import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, MouseEventHandler } from "react";
import adsshalaLogo from "@/assets/img/brand/Adsshala_logo.png";
import styles from "./BrandLogo.module.css";

type Props = {
  /** Logo height in px (width follows the image's aspect ratio). */
  height?: number;
  /** Logo height in px below 768px wide; defaults to `height`. */
  mobileHeight?: number;
  /** Wrap in a link (default "/"); pass null for no link. */
  href?: string | null;
  priority?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export default function BrandLogo({
  height = 44,
  mobileHeight,
  href = "/",
  priority,
  className,
  onClick,
}: Props) {
  const width = Math.round((height * adsshalaLogo.width) / adsshalaLogo.height);
  const vars = {
    "--brand-logo-h": `${height}px`,
    ...(mobileHeight ? { "--brand-logo-h-sm": `${mobileHeight}px` } : {}),
  } as CSSProperties;

  const logo = (
    <span className={[styles.frame, className].filter(Boolean).join(" ")} style={vars}>
      <span className={styles.inner}>
        <Image
          src={adsshalaLogo}
          alt="Adsshala — Ab Lakshya Hua Aasan"
          width={width}
          height={height}
          className={styles.img}
          priority={priority}
        />
      </span>
    </span>
  );

  return href ? (
    <Link href={href} onClick={onClick} className={styles.link} aria-label="Adsshala home">
      {logo}
    </Link>
  ) : (
    logo
  );
}
