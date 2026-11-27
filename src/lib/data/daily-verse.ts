export type DailyVerse = {
  id: string;
  date: string;
  verse: string;
  reference: string;
  reflection: string;
};

export const dailyVerses: DailyVerse[] = [
  {
    id: "verse-001",
    date: "2026-08-27",
    verse:
      "The Lord is my strength and my shield; my heart trusts in him, and he helps me.",
    reference: "Psalm 28:7",
    reflection:
      "When we place our trust in God, we find strength to face each day with courage and hope.",
  },
  {
    id: "verse-002",
    date: "2026-08-28",
    verse:
      "I can do all this through him who gives me strength.",
    reference: "Philippians 4:13",
    reflection:
      "God gives us strength to persevere through every season and challenge.",
  },
  {
    id: "verse-003",
    date: "2026-08-29",
    verse:
      "Trust in the Lord with all your heart and lean not on your own understanding.",
    reference: "Proverbs 3:5",
    reflection:
      "Faith invites us to trust God's direction even when we cannot see the whole path.",
  },
];