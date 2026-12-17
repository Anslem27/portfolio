import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Anslem Seguya",
  initials: "SA",
  url: "https://dev.backlogr.site",
  location: "World",
  locationLink: "https://www.google.com/maps/place/kampala",
  description:
    "Software engineer in building mobile apps and web experiences with Flutter, Dart, and TypeScript.",
  summary:
    "I’m a software engineer. I build mobile apps and web experiences, with a focus on Flutter and practical digital products. I also write about coding and what I’m learning on [Medium](https://medium.com/@anslemAnsy).",
  avatarUrl: "/me.jpeg",
  skills: [
    "Flutter",
    "Next.js",
    "Typescript",
    "React",
    "Dart",
    "Kotlin",
    "Postgres",
    "Docker",
    "Swift",
    "Swift UI",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "anslembarn@gmail.com",
    tel: "+256784491735",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Anslem27/",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/seguya-anslem",
        icon: Icons.linkedin,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:anslembarn@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  projects: [
    {
      title: "Luma, Lemmy client",
      href: "https://backlogr.site/",
      dates: "2026",
      active: true,
      description:
        "A mobile Lemmy client for exploring communities, sharing posts, joining conversations, and commenting with the Lemmy community.",
      technologies: ["Flutter", "Dart", "Lemmy"],
      links: [
        {
          type: "Website",
          href: "https://backlogr.site/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/luma.png",
      video: "",
    },
    {
      title: "Buildabase, PC builder",
      href: "https://buildbase-gamma.vercel.app/",
      dates: "2026",
      active: true,
      description:
        "A website for planning PC builds, exploring components, and putting together a setup that fits your needs and budget.",
      technologies: ["Next.js", "TypeScript"],
      links: [
        {
          type: "Website",
          href: "https://buildbase-gamma.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/buildbase.png",
      video: "",
    },
    {
      title: "Backlogr - Game backlog tracking mobile app.",
      href: "#",
      dates: "July 2025 - Feb 2024",
      active: true,
      description:
        "Backlogr helps you track, rate, and organize your entire game collection. Manage your backlog, wishlist upcoming titles, and share your gaming journey with friends. Never lose track of what to play next!",
      technologies: [
        "Flutter",
        "Dart",
        "Firebase",
        "Provider",
        "Shared Prefs",
        "Hive CE",
      ],
      links: [
        {
          type: "Google Play Store",
          href: "https://play.google.com/store/apps/details?id=com.backlog.backlogr&hl=en-US",
          icon: <Icons.globe className="size-3" />,
        },
        // website
        {
          type: "Website",
          href: "https://www.backlogr.site/en/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/backlogr.png",
      video:
        "",
    },
    {
      title: "Versify",
      href: "https://play.google.com/store/apps/details?id=com.versify.app",
      dates: "June 2023 - Present",
      active: true,
      description:
        "Versify is a modern eBook reader and poetry app.",
      technologies: [
        "Flutter",
        "Dart",
        "Provider",
        "Shared Prefs",
        "Hive ce",
      ],
      links: [
        {
          type: "Website",
          href: "https://play.google.com/store/apps/details?id=com.versify.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://versify-site.vercel.app/",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/versify_dark.png",
      video: "",
    },
    {
      title: "Gem Music",
      href: "https://gem-one.vercel.app/",
      dates: "April 2023 - September 2023",
      active: true,
      description:
        "Gem Music is a modernly designed music app, with more than you could've ever imagined.",
      technologies: [
        "Flutter",
        "Dart",
        "Hive ce",
      ],
      links: [
        {
          type: "Website",
          href: "https://gem-one.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Anslem27/gem-music",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/gem.webp",
      video: "",
    },
    {
      title: "Growing - ui",
      href: "https://barnstorm.gumroad.com/l/habit-flutter-app",
      dates: "April 2023 - March 2024",
      active: true,
      description:
        "Growing (Become the best version of yourself) - Habit tracker a habit tracking flutter ui. Available on gumroad.",
      technologies: [
        "Flutter",
        "Dart",
      ],
      links: [
        {
          type: "Website",
          href: "https://barnstorm.gumroad.com/l/habit-flutter-app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/growing.png",
      video:
        "",
    },
  ],
} as const;
