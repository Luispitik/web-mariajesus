import Image from "next/image";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  textColor?: "cream" | "dark";
}

export default function Logo({ size = "md", showText = true, textColor = "cream" }: LogoProps) {
  const sizes = {
    sm: { img: 40, text: "text-sm", sub: "text-xs" },
    md: { img: 48, text: "text-sm", sub: "text-xs" },
    lg: { img: 72, text: "text-lg", sub: "text-sm" },
  };

  const s = sizes[size];
  const textClasses = textColor === "cream" ? "text-cream" : "text-dark-text";

  return (
    <div className="flex items-center gap-3">
      <Image
        src="/images/logo.svg"
        alt="M.J. Gestión Inmobiliaria y Financiera"
        width={s.img}
        height={s.img}
        className="object-contain"
        priority
      />
      {showText && (
        <div>
          <p className={`${textClasses} font-display ${s.text} leading-tight`}>M.J. Gestión</p>
          <p className={`text-gold ${s.sub}`}>Inmobiliaria y Financiera</p>
        </div>
      )}
    </div>
  );
}
