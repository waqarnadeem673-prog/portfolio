export interface SocialLink {
  id: string;
  name: string;
  label: string;
  url: string;
  handle: string;
  icon: string;
  primary?: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    label: "Explore Code Repositories",
    url: "https://github.com",
    handle: "suleman-rafique",
    icon: "Github",
    primary: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    label: "Professional Career & Network",
    url: "https://linkedin.com",
    handle: "suleman-rafique",
    icon: "Linkedin",
    primary: true,
  },
  {
    id: "twitter",
    name: "X / Twitter",
    label: "Engineering Insights & Thoughts",
    url: "https://twitter.com",
    handle: "@suleman_dev",
    icon: "Twitter",
  },
  {
    id: "email",
    name: "Email",
    label: "Direct Inquiries",
    url: "mailto:suleman@example.com",
    handle: "suleman@example.com",
    icon: "Mail",
    primary: true,
  },
];
