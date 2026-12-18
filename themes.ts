// themes.ts
export type ThemeId =
  | 'seraphim'
  | 'aurelia'
  | 'aether'
  | 'celestial-prism'
  | 'eos-dawn'
  | 'valkyrie-wing'
  | 'ambrosia'
  | 'phoenix-ember'
  | 'fae-blossom'
  | 'aphrodite'
  | 'elven-dew'
  | 'avalon'
  | 'grimoire'
  | 'sylph-petal'
  | 'dryad-leaf'
  | 'nectar-amber'
  | 'ruby-chalice'
  | 'oracle-mist'
  | 'starlight-hymn'
  | 'atlantis'
  | 'astral-throne'
  | 'borealis-frost'
  | 'nyx-veil'
  | 'eclipse-void'
  | 'obsidian-cream'
  | 'midnight-amber'
  | 'forest-sage'
  | 'plum-dusk'
  | 'burgundy-cream'
  | 'petrol-cream';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  dot: string;
  bg: string;
  cardBorder: string;
  accentBg: string;
  accentText: string;
  buttonBg: string;
  isDark?: boolean;
}

export const DARK_THEME_KEYWORDS = [
  'dark',
  'black',
  'night',
  'midnight',
  'obsidian',
  'forest-sage',
  'plum-dusk',
  'burgundy-cream',
  'petrol-cream',
  'astral-throne',
  'eclipse-void',
  'charcoal',
  'noir',
];

export const THEMES: ThemeConfig[] = [
  // ================= 1. WARM TONE (อุ่น ครีม ทอง พีช ส้ม ชมพู) =================
  {
    id: 'seraphim',
    name: 'Seraphim',
    dot: 'bg-[#F5E6D3]',
    bg: 'bg-[#FAF8F5]',
    cardBorder: 'border-[#EAE2D6]',
    accentBg: 'bg-[#F4ECE1]',
    accentText: 'text-[#6B4F3A]',
    buttonBg: 'bg-[#FAF3EA] hover:bg-[#F1E5D6] border-[#E5D7C5]',
  },
  {
    id: 'ambrosia',
    name: 'Ambrosia',
    dot: 'bg-[#E6CCB2]',
    bg: 'bg-[#FBF7F2]',
    cardBorder: 'border-[#EADBC8]',
    accentBg: 'bg-[#F4E9DC]',
    accentText: 'text-[#7C5A3C]',
    buttonBg: 'bg-[#FAF3EB] hover:bg-[#EFE2D2] border-[#E3CFAF]',
  },
  {
    id: 'grimoire',
    name: 'Grimoire',
    dot: 'bg-[#8D6E63]',
    bg: 'bg-[#F6F1EE]',
    cardBorder: 'border-[#DFD2CA]',
    accentBg: 'bg-[#EAE0DA]',
    accentText: 'text-[#4E342E]',
    buttonBg: 'bg-[#F4EEEA] hover:bg-[#E6DCD5] border-[#D3C3B9]',
  },
  {
    id: 'aurelia',
    name: 'Aurelia',
    dot: 'bg-[#FDE68A]',
    bg: 'bg-[#FFFDF2]',
    cardBorder: 'border-[#F7E8B5]',
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#92600A]',
    buttonBg: 'bg-[#FFFAEB] hover:bg-[#FEF0C0] border-[#F5DF98]',
  },
  {
    id: 'nectar-amber',
    name: 'Nectar Amber',
    dot: 'bg-[#F59E0B]',
    bg: 'bg-[#FFFBF0]',
    cardBorder: 'border-[#FDE0A6]',
    accentBg: 'bg-[#FEF0CA]',
    accentText: 'text-[#92400E]',
    buttonBg: 'bg-[#FFF8E6] hover:bg-[#FDEBC2] border-[#FCD385]',
  },
  {
    id: 'eos-dawn',
    name: 'Eos Dawn',
    dot: 'bg-[#FDBA74]',
    bg: 'bg-[#FFF7F2]',
    cardBorder: 'border-[#FED7C3]',
    accentBg: 'bg-[#FFECE1]',
    accentText: 'text-[#B4532A]',
    buttonBg: 'bg-[#FFF5EF] hover:bg-[#FFE6D8] border-[#FCD1BA]',
  },
  {
    id: 'phoenix-ember',
    name: 'Phoenix Ember',
    dot: 'bg-[#FB923C]',
    bg: 'bg-[#FFF6F2]',
    cardBorder: 'border-[#FCD5C5]',
    accentBg: 'bg-[#FFE7DC]',
    accentText: 'text-[#B43E20]',
    buttonBg: 'bg-[#FFF2EC] hover:bg-[#FFE1D4] border-[#FBC4AE]',
  },
  {
    id: 'fae-blossom',
    name: 'Fae Blossom',
    dot: 'bg-[#FFB7CE]',
    bg: 'bg-[#FFF0F5]',
    cardBorder: 'border-[#FFD6E4]',
    accentBg: 'bg-[#FFE4EE]',
    accentText: 'text-[#B83B68]',
    buttonBg: 'bg-[#FFF5F8] hover:bg-[#FFE3EC] border-[#FFCBD9]',
  },
  {
    id: 'aphrodite',
    name: 'Aphrodite',
    dot: 'bg-[#E5989B]',
    bg: 'bg-[#FCF5F6]',
    cardBorder: 'border-[#EED2D5]',
    accentBg: 'bg-[#F6E4E6]',
    accentText: 'text-[#8B3A46]',
    buttonBg: 'bg-[#FBF1F2] hover:bg-[#F3DEE0] border-[#E7C6CA]',
  },
  {
    id: 'ruby-chalice',
    name: 'Ruby Chalice',
    dot: 'bg-[#B55B6E]',
    bg: 'bg-[#FAF3F4]',
    cardBorder: 'border-[#E6CCD2]',
    accentBg: 'bg-[#F0DFE3]',
    accentText: 'text-[#7A283B]',
    buttonBg: 'bg-[#F7ECEE] hover:bg-[#ECD6DB] border-[#DFBAC2]',
  },

  // ================= 2. COOL TONE (ฟ้า เขียว มิ้นท์ ม่วง) =================
  {
    id: 'aether',
    name: 'Aether',
    dot: 'bg-[#93C5FD]',
    bg: 'bg-[#F0F8FF]',
    cardBorder: 'border-[#BFDBFE]',
    accentBg: 'bg-[#E0F2FE]',
    accentText: 'text-[#1D5FA8]',
    buttonBg: 'bg-[#F2F9FF] hover:bg-[#E0F2FE] border-[#BAE0FD]',
  },
  {
    id: 'borealis-frost',
    name: 'Borealis Frost',
    dot: 'bg-[#67E8F9]',
    bg: 'bg-[#F0FBFE]',
    cardBorder: 'border-[#C5EFF7]',
    accentBg: 'bg-[#DDF7FC]',
    accentText: 'text-[#0E7490]',
    buttonBg: 'bg-[#EFFBFE] hover:bg-[#D4F4FA] border-[#B2E8F3]',
  },
  {
    id: 'atlantis',
    name: 'Atlantis',
    dot: 'bg-[#5EEAD4]',
    bg: 'bg-[#F0FDFA]',
    cardBorder: 'border-[#B8EFE6]',
    accentBg: 'bg-[#CCFBF1]',
    accentText: 'text-[#0F766E]',
    buttonBg: 'bg-[#ECFEFC] hover:bg-[#CCFBF1] border-[#99F6E4]',
  },
  {
    id: 'elven-dew',
    name: 'Elven Dew',
    dot: 'bg-[#86EFAC]',
    bg: 'bg-[#F0FDF6]',
    cardBorder: 'border-[#BBF7D0]',
    accentBg: 'bg-[#DCFCE7]',
    accentText: 'text-[#1E7A45]',
    buttonBg: 'bg-[#F2FFF8] hover:bg-[#DCFCE7] border-[#B7F2CC]',
  },
  {
    id: 'dryad-leaf',
    name: 'Dryad Leaf',
    dot: 'bg-[#74C69D]',
    bg: 'bg-[#F2F9F6]',
    cardBorder: 'border-[#CBE8DA]',
    accentBg: 'bg-[#E0F2E9]',
    accentText: 'text-[#2D6A4F]',
    buttonBg: 'bg-[#EEF7F3] hover:bg-[#D8EFE4] border-[#BCE2D0]',
  },
  {
    id: 'avalon',
    name: 'Avalon',
    dot: 'bg-[#A3B18A]',
    bg: 'bg-[#F5F7F1]',
    cardBorder: 'border-[#DCE3D0]',
    accentBg: 'bg-[#E7EDE0]',
    accentText: 'text-[#4A5D36]',
    buttonBg: 'bg-[#F3F6EE] hover:bg-[#E4EBD9] border-[#CFD9BF]',
  },
  {
    id: 'oracle-mist',
    name: 'Oracle Mist',
    dot: 'bg-[#C4B5FD]',
    bg: 'bg-[#F4F1FF]',
    cardBorder: 'border-[#DDD6FE]',
    accentBg: 'bg-[#EBE5FF]',
    accentText: 'text-[#5B3FC4]',
    buttonBg: 'bg-[#F7F5FF] hover:bg-[#ECE6FF] border-[#D8CFFE]',
  },
  {
    id: 'sylph-petal',
    name: 'Sylph Petal',
    dot: 'bg-[#D8B4E2]',
    bg: 'bg-[#FAF5FC]',
    cardBorder: 'border-[#EADAF0]',
    accentBg: 'bg-[#F3E6F7]',
    accentText: 'text-[#733D82]',
    buttonBg: 'bg-[#F8F0FA] hover:bg-[#EEDCF5] border-[#E2C9EB]',
  },
  {
    id: 'starlight-hymn',
    name: 'Starlight Hymn',
    dot: 'bg-[#818CF8]',
    bg: 'bg-[#F3F4FF]',
    cardBorder: 'border-[#D5DAFB]',
    accentBg: 'bg-[#E5E9FF]',
    accentText: 'text-[#3730A3]',
    buttonBg: 'bg-[#F5F6FF] hover:bg-[#E4E8FF] border-[#C9D0FA]',
  },
  {
    id: 'nyx-veil',
    name: 'Nyx Veil',
    dot: 'bg-[#7E618C]',
    bg: 'bg-[#F7F3F8]',
    cardBorder: 'border-[#E0D4E6]',
    accentBg: 'bg-[#ECE3F0]',
    accentText: 'text-[#52345E]',
    buttonBg: 'bg-[#F4EEF7] hover:bg-[#E6DAEB] border-[#D6C3DE]',
  },

  // ================= 3. LIGHT & COLORFUL (สว่างกลาง / ไล่เฉด) =================
  {
    id: 'valkyrie-wing',
    name: 'Valkyrie Wing',
    dot: 'bg-[#CBD5E1]',
    bg: 'bg-[#F8FAFC]',
    cardBorder: 'border-[#E2E8F0]',
    accentBg: 'bg-[#F1F5F9]',
    accentText: 'text-[#334155]',
    buttonBg: 'bg-[#F8FAFC] hover:bg-[#E2E8F0] border-[#CBD5E1]',
  },
  {
    id: 'celestial-prism',
    name: 'Celestial Prism',
    dot: 'bg-gradient-to-tr from-[#FFB7CE] via-[#FDE68A] to-[#A5F3FC]',
    bg: 'bg-gradient-to-br from-[#FFF0F6] via-[#F5F3FF] to-[#ECFEFF]',
    cardBorder: 'border-[#E9D5FF]',
    accentBg: 'bg-gradient-to-r from-[#FCE7F3] to-[#E0F2FE]',
    accentText: 'text-[#6D28D9]',
    buttonBg: 'bg-white hover:bg-[#FAF5FF] border-[#E9D5FF]',
  },

  // ================= 4. DARK TONE (เข้ม + ครีมนวล .dark-soft) =================
  {
    id: 'astral-throne',
    name: 'Astral Throne',
    dot: 'bg-[#1E293B]',
    bg: 'bg-[#0F172A]',
    cardBorder: 'border-[#334155]',
    accentBg: 'bg-[#E2E8F0]',
    accentText: 'text-[#1E293B]',
    buttonBg: 'bg-[#F1F5F9] hover:bg-[#E2E8F0] border-[#CBD5E1]',
    isDark: true,
  },
  {
    id: 'eclipse-void',
    name: 'Eclipse Void',
    dot: 'bg-[#27272A]',
    bg: 'bg-[#18181B]',
    cardBorder: 'border-[#3F3F46]',
    accentBg: 'bg-[#E4E4E7]',
    accentText: 'text-[#18181B]',
    buttonBg: 'bg-[#F4F4F5] hover:bg-[#E4E4E7] border-[#D4D4D8]',
    isDark: true,
  },
  {
    id: 'obsidian-cream',
    name: 'Navy Cream',
    dot: 'bg-[#1E3A5F]',
    bg: 'bg-[#162B49]',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#1E3A5F]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE]',
    isDark: true,
  },
  {
    id: 'petrol-cream',
    name: 'Petrol Cream',
    dot: 'bg-[#1F5A6E]',
    bg: 'bg-[#133845]',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#1F5A6E]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE]',
    isDark: true,
  },
  {
    id: 'forest-sage',
    name: 'Pine Cream',
    dot: 'bg-[#1F4E3D]',
    bg: 'bg-[#143328]',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#1F4E3D]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE]',
    isDark: true,
  },
    {
    id: 'midnight-amber',
    name: 'Espresso Cream',
    dot: 'bg-[#5C3A21]',
    bg: 'bg-[#3B2414]',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#5C3A21]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE]',
    isDark: true,
  },  {
    id: 'burgundy-cream',
    name: 'Burgundy Cream',
    dot: 'bg-[#6D283A]',
    bg: 'bg-[#461724]',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#6D283A]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE]',
    isDark: true,
  },
  {
    id: 'petrol-cream',
    name: 'Petrol Cream',
    dot: 'bg-[#1F5A6E]',
    bg: 'bg-[#133845]',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#1F5A6E]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE]',
    isDark: true,
  },
  ];

export function getThemeById(themeId: string): ThemeConfig {
  return THEMES.find((t) => t.id === themeId) ?? THEMES[0];
}

export function isDarkTheme(themeId: string): boolean {
  const theme = THEMES.find((t) => t.id === themeId);
  if (theme?.isDark !== undefined) return theme.isDark;
  return DARK_THEME_KEYWORDS.some((kw) => themeId.toLowerCase().includes(kw));
}
