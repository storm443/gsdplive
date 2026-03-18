import { MinimalistHeroText } from "@/components/ui/minimalist-hero-text";

export default function TextHeroDemo() {
  return (
    <MinimalistHeroText
      logoText="GSDP"
      navLinks={[
        { label: "HOME", href: "#" },
        { label: "PLATFORM", href: "#" },
        { label: "RESEARCH", href: "#" },
        { label: "ABOUT", href: "#" },
      ]}
      mainText="Engineering the future of pre-symptomatic medicine."
      readMoreLink="#"
      overlayText={{ part1: "Genetic", part2: "Prevention" }}
    />
  );
}
