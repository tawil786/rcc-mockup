import Image from "next/image";
import Link from "next/link";

export const RCC_LOGO_URL =
  "https://rachelcarsoncouncil.org/wp-content/themes/RCC/image/RCC_Logo.png";

type RccLogoProps = {
  /** Light-on-dark footer treatment */
  variant?: "default" | "onDark";
  className?: string;
  priority?: boolean;
};

export default function RccLogo({
  variant = "default",
  className = "",
  priority = false,
}: RccLogoProps) {
  return (
    <Link
      href="https://rachelcarsoncouncil.org/"
      className={`inline-flex shrink-0 items-center ${className}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Image
        src={RCC_LOGO_URL}
        alt="Rachel Carson Council"
        width={220}
        height={62}
        priority={priority}
        className={`h-9 w-auto sm:h-10 ${
          variant === "onDark" ? "brightness-0 invert" : ""
        }`}
      />
    </Link>
  );
}
