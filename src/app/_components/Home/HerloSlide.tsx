import Link from "next/link";

type HeroSlideProps = {
  title: string;
  text: string;
  primaryBtn: { label: string; href: string; color: string };
  secondaryBtn: { label: string; href: string };
};

const btnColors = {
  green: "text-green-500",
  blue: "text-blue-500",
  purple: "text-purple-500",
};

export default function HeroSlide({
  title,
  text,
  primaryBtn,
  secondaryBtn,
}: HeroSlideProps) {
  return (
    <div
      className="h-[400px] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url(/Home-slide-1.png)" }}
    >
      <div className="w-full h-full bg-linear-to-r from-green-500/90 to-green-400/50 text-white">
        <div className="container mx-auto px-4 h-full flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4 max-w-96">{title}</h2>
          <p>{text}</p>

          <div className="mt-4">
            <Link
              href={primaryBtn.href}
              style={{ color: primaryBtn.color }}
              className="inline-block px-6 py-2 rounded-lg font-semibold bg-white text-green-500 border-2 border-white/50 hover:scale-105 transition-transform"
            >
              {primaryBtn.label}
            </Link>
            <Link
              href={secondaryBtn.href}
              className="inline-block ml-2 px-6 py-2 rounded-lg font-semibold border-2 border-white/50 text-white hover:scale-105 transition-transform"
            >
              {secondaryBtn.label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
