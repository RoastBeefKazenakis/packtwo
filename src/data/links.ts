export type LinkItem = {
  title: string;
  description?: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  badge?: string;
};

export const links: LinkItem[] = [
  {
    title: "GitHub",
    description: "Repos, stars, and projects.",
    href: "https://github.com/",
    imageSrc: "/assets/github.svg",
    imageAlt: "GitHub logo mark",
    badge: "Code"
  },
  {
    title: "Figma",
    description: "Design files and prototypes.",
    href: "https://www.figma.com/",
    imageSrc: "/assets/figma.svg",
    imageAlt: "Figma logo",
    badge: "Design"
  },
  {
    title: "Notion",
    description: "Docs and notes hub.",
    href: "https://www.notion.so/",
    imageSrc: "/assets/notion.svg",
    imageAlt: "Notion logo",
    badge: "Docs"
  },
  {
    title: "YouTube",
    description: "Playlists and references.",
    href: "https://www.youtube.com/",
    imageSrc: "/assets/youtube.svg",
    imageAlt: "YouTube play button",
    badge: "Video"
  },
  {
    title: "Linear",
    description: "Issues and roadmaps.",
    href: "https://linear.app/",
    imageSrc: "/assets/linear.svg",
    imageAlt: "Linear logo",
    badge: "Tasks"
  },
  {
    title: "Cursor",
    description: "Your editor, supercharged.",
    href: "https://cursor.com/",
    imageSrc: "/assets/cursor.svg",
    imageAlt: "Cursor logo",
    badge: "Tools"
  }
];

