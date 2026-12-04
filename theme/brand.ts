/** Deep blue + white brand theme */

export const brand = {
  name: "Natsol Consultant",
  colors: {
    stone: "#F5F8FC",
    stoneDeep: "#E8EEF6",
    card: "#FFFFFF",
    obsidian: "#0B1F3A",
    charcoal: "#132A4A",
    teal: "#1A4F8B",
    tealDark: "#103070",
    tealLight: "#D6E4F7",
    tealTint: "#EEF4FB",
    ochre: "#2563EB",
    ochreHover: "#1D4ED8",
    ochreLight: "#DBEAFE",
    ochreText: "#1E3A8A",
    rule: "#C9D7EA",
    muted: "#5B6B82",
  },
  fonts: {
    display: { name: "Space Grotesk", cssVar: "--font-space-grotesk" },
    body: { name: "Inter", cssVar: "--font-inter" },
    mono: { name: "IBM Plex Mono", cssVar: "--font-ibm-plex-mono" },
  },
} as const;

export type Brand = typeof brand;
