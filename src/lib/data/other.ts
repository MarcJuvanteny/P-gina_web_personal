export type OtherItem = {
  id: string;
  category: "audiovisual" | "design";
  href: "/other/audiovisual" | "/other/design";
  accent: "coral" | "teal" | "amber";
};

// Placeholder carousel entries for the "other side" section on the home
// page. Titles/captions come from i18n placeholders for now.
export const otherItems: OtherItem[] = [
  { id: "av-1", category: "audiovisual", href: "/other/audiovisual", accent: "teal" },
  { id: "design-1", category: "design", href: "/other/design", accent: "amber" },
  { id: "av-2", category: "audiovisual", href: "/other/audiovisual", accent: "coral" },
  { id: "design-2", category: "design", href: "/other/design", accent: "teal" },
];

export type AudiovisualEntry = {
  id: string;
  kind: "tv" | "podcast";
};

export const audiovisualEntries: AudiovisualEntry[] = [
  { id: "tv-1", kind: "tv" },
  { id: "tv-2", kind: "tv" },
  { id: "podcast-1", kind: "podcast" },
  { id: "podcast-2", kind: "podcast" },
  { id: "podcast-3", kind: "podcast" },
];

export type DesignEntry = {
  id: string;
  accent: "coral" | "teal" | "amber";
};

export const designEntries: DesignEntry[] = [
  { id: "design-piece-1", accent: "coral" },
  { id: "design-piece-2", accent: "teal" },
  { id: "design-piece-3", accent: "amber" },
  { id: "design-piece-4", accent: "coral" },
];
