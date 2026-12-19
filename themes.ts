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
  cardBg: string;
  text: string;
  mutedText: string;
  cardBorder: string;
  accentBg: string;
  accentText: string;
  buttonBg: string;
  isDark?: boolean;
}

export interface ThemeSurface {
  isDark: boolean;
  bg: string;
  cardBg: string;
  cardBorder: string;
  text: string;
  mutedText: string;
  accentBg: string;
  accentText: string;
  buttonBg: string;
  headingClass: string;
  subtextClass: string;
  pillClass: string;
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
  // ================= 1. WARM TONE =================
  {
    id: 'seraphim',
    name: 'Seraphim',
    dot: 'bg-[#F5E6D3]',
    bg: 'bg-[#FAF8F5]',
    cardBg: 'bg-white',
    text: 'text-[#3A2B20]',
    mutedText: 'text-[#6B5A4D]',
    cardBorder: 'border-[#EAE2D6]',
    accentBg: 'bg-[#F4ECE1]',
    accentText: 'text-[#6B4F3A]',
    buttonBg: 'bg-[#FAF3EA] hover:bg-[#F1E5D6] border-[#E5D7C5] text-[#3A2B20]',
  },
  {
    id: 'ambrosia',
    name: 'Ambrosia',
    dot: 'bg-[#E6CCB2]',
    bg: 'bg-[#FBF7F2]',
    cardBg: 'bg-white',
    text: 'text-[#3E2C1E]',
    mutedText: 'text-[#735D4B]',
    cardBorder: 'border-[#EADBC8]',
    accentBg: 'bg-[#F4E9DC]',
    accentText: 'text-[#7C5A3C]',
    buttonBg: 'bg-[#FAF3EB] hover:bg-[#EFE2D2] border-[#E3CFAF] text-[#3E2C1E]',
  },
  {
    id: 'grimoire',
    name: 'Grimoire',
    dot: 'bg-[#8D6E63]',
    bg: 'bg-[#F6F1EE]',
    cardBg: 'bg-[#FCF9F7]',
    text: 'text-[#332420]',
    mutedText: 'text-[#68544E]',
    cardBorder: 'border-[#DFD2CA]',
    accentBg: 'bg-[#EAE0DA]',
    accentText: 'text-[#4E342E]',
    buttonBg: 'bg-[#F4EEEA] hover:bg-[#E6DCD5] border-[#D3C3B9] text-[#332420]',
  },
  {
    id: 'aurelia',
    name: 'Aurelia',
    dot: 'bg-[#FDE68A]',
    bg: 'bg-[#FFFDF2]',
    cardBg: 'bg-white',
    text: 'text-[#4A3408]',
    mutedText: 'text-[#7D6224]',
    cardBorder: 'border-[#F7E8B5]',
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#92600A]',
    buttonBg: 'bg-[#FFFAEB] hover:bg-[#FEF0C0] border-[#F5DF98] text-[#4A3408]',
  },
  {
    id: 'nectar-amber',
    name: 'Nectar Amber',
    dot: 'bg-[#F59E0B]',
    bg: 'bg-[#FFFBF0]',
    cardBg: 'bg-white',
    text: 'text-[#4A2606]',
    mutedText: 'text-[#7E5423]',
    cardBorder: 'border-[#FDE0A6]',
    accentBg: 'bg-[#FEF0CA]',
    accentText: 'text-[#92400E]',
    buttonBg: 'bg-[#FFF8E6] hover:bg-[#FDEBC2] border-[#FCD385] text-[#4A2606]',
  },
  {
    id: 'eos-dawn',
    name: 'Eos Dawn',
    dot: 'bg-[#FDBA74]',
    bg: 'bg-[#FFF7F2]',
    cardBg: 'bg-white',
    text: 'text-[#4E2818]',
    mutedText: 'text-[#825441]',
    cardBorder: 'border-[#FED7C3]',
    accentBg: 'bg-[#FFECE1]',
    accentText: 'text-[#B4532A]',
    buttonBg: 'bg-[#FFF5EF] hover:bg-[#FFE6D8] border-[#FCD1BA] text-[#4E2818]',
  },
  {
    id: 'phoenix-ember',
    name: 'Phoenix Ember',
    dot: 'bg-[#FB923C]',
    bg: 'bg-[#FFF6F2]',
    cardBg: 'bg-white',
    text: 'text-[#522114]',
    mutedText: 'text-[#854D3E]',
    cardBorder: 'border-[#FCD5C5]',
    accentBg: 'bg-[#FFE7DC]',
    accentText: 'text-[#B43E20]',
    buttonBg: 'bg-[#FFF2EC] hover:bg-[#FFE1D4] border-[#FBC4AE] text-[#522114]',
  },
  {
    id: 'fae-blossom',
    name: 'Fae Blossom',
    dot: 'bg-[#FFB7CE]',
    bg: 'bg-[#FFF0F5]',
    cardBg: 'bg-white',
    text: 'text-[#561F35]',
    mutedText: 'text-[#8A4D65]',
    cardBorder: 'border-[#FFD6E4]',
    accentBg: 'bg-[#FFE4EE]',
    accentText: 'text-[#B83B68]',
    buttonBg: 'bg-[#FFF5F8] hover:bg-[#FFE3EC] border-[#FFCBD9] text-[#561F35]',
  },
  {
    id: 'aphrodite',
    name: 'Aphrodite',
    dot: 'bg-[#E5989B]',
    bg: 'bg-[#FCF5F6]',
    cardBg: 'bg-white',
    text: 'text-[#4A2229]',
    mutedText: 'text-[#7C4F57]',
    cardBorder: 'border-[#EED2D5]',
    accentBg: 'bg-[#F6E4E6]',
    accentText: 'text-[#8B3A46]',
    buttonBg: 'bg-[#FBF1F2] hover:bg-[#F3DEE0] border-[#E7C6CA] text-[#4A2229]',
  },
  {
    id: 'ruby-chalice',
    name: 'Ruby Chalice',
    dot: 'bg-[#B55B6E]',
    bg: 'bg-[#FAF3F4]',
    cardBg: 'bg-white',
    text: 'text-[#441923]',
    mutedText: 'text-[#784954]',
    cardBorder: 'border-[#E6CCD2]',
    accentBg: 'bg-[#F0DFE3]',
    accentText: 'text-[#7A283B]',
    buttonBg: 'bg-[#F7ECEE] hover:bg-[#ECD6DB] border-[#DFBAC2] text-[#441923]',
  },

  // ================= 2. COOL TONE =================
  {
    id: 'aether',
    name: 'Aether',
    dot: 'bg-[#93C5FD]',
    bg: 'bg-[#F0F8FF]',
    cardBg: 'bg-white',
    text: 'text-[#15365C]',
    mutedText: 'text-[#48688C]',
    cardBorder: 'border-[#BFDBFE]',
    accentBg: 'bg-[#E0F2FE]',
    accentText: 'text-[#1D5FA8]',
    buttonBg: 'bg-[#F2F9FF] hover:bg-[#E0F2FE] border-[#BAE0FD] text-[#15365C]',
  },
  {
    id: 'borealis-frost',
    name: 'Borealis Frost',
    dot: 'bg-[#67E8F9]',
    bg: 'bg-[#F0FBFE]',
    cardBg: 'bg-white',
    text: 'text-[#114252]',
    mutedText: 'text-[#427080]',
    cardBorder: 'border-[#C5EFF7]',
    accentBg: 'bg-[#DDF7FC]',
    accentText: 'text-[#0E7490]',
    buttonBg: 'bg-[#EFFBFE] hover:bg-[#D4F4FA] border-[#B2E8F3] text-[#114252]',
  },
  {
    id: 'atlantis',
    name: 'Atlantis',
    dot: 'bg-[#5EEAD4]',
    bg: 'bg-[#F0FDFA]',
    cardBg: 'bg-white',
    text: 'text-[#12423D]',
    mutedText: 'text-[#42726D]',
    cardBorder: 'border-[#B8EFE6]',
    accentBg: 'bg-[#CCFBF1]',
    accentText: 'text-[#0F766E]',
    buttonBg: 'bg-[#ECFEFC] hover:bg-[#CCFBF1] border-[#99F6E4] text-[#12423D]',
  },
  {
    id: 'elven-dew',
    name: 'Elven Dew',
    dot: 'bg-[#86EFAC]',
    bg: 'bg-[#F0FDF6]',
    cardBg: 'bg-white',
    text: 'text-[#16442A]',
    mutedText: 'text-[#46745A]',
    cardBorder: 'border-[#BBF7D0]',
    accentBg: 'bg-[#DCFCE7]',
    accentText: 'text-[#1E7A45]',
    buttonBg: 'bg-[#F2FFF8] hover:bg-[#DCFCE7] border-[#B7F2CC] text-[#16442A]',
  },
  {
    id: 'dryad-leaf',
    name: 'Dryad Leaf',
    dot: 'bg-[#74C69D]',
    bg: 'bg-[#F2F9F6]',
    cardBg: 'bg-white',
    text: 'text-[#1C3D2F]',
    mutedText: 'text-[#4C6D5F]',
    cardBorder: 'border-[#CBE8DA]',
    accentBg: 'bg-[#E0F2E9]',
    accentText: 'text-[#2D6A4F]',
    buttonBg: 'bg-[#EEF7F3] hover:bg-[#D8EFE4] border-[#BCE2D0] text-[#1C3D2F]',
  },
  {
    id: 'avalon',
    name: 'Avalon',
    dot: 'bg-[#A3B18A]',
    bg: 'bg-[#F5F7F1]',
    cardBg: 'bg-white',
    text: 'text-[#2C3622]',
    mutedText: 'text-[#5A664F]',
    cardBorder: 'border-[#DCE3D0]',
    accentBg: 'bg-[#E7EDE0]',
    accentText: 'text-[#4A5D36]',
    buttonBg: 'bg-[#F3F6EE] hover:bg-[#E4EBD9] border-[#CFD9BF] text-[#2C3622]',
  },
  {
    id: 'oracle-mist',
    name: 'Oracle Mist',
    dot: 'bg-[#C4B5FD]',
    bg: 'bg-[#F4F1FF]',
    cardBg: 'bg-white',
    text: 'text-[#312266]',
    mutedText: 'text-[#605291]',
    cardBorder: 'border-[#DDD6FE]',
    accentBg: 'bg-[#EBE5FF]',
    accentText: 'text-[#5B3FC4]',
    buttonBg: 'bg-[#F7F5FF] hover:bg-[#ECE6FF] border-[#D8CFFE] text-[#312266]',
  },
  {
    id: 'sylph-petal',
    name: 'Sylph Petal',
    dot: 'bg-[#D8B4E2]',
    bg: 'bg-[#FAF5FC]',
    cardBg: 'bg-white',
    text: 'text-[#3F2347]',
    mutedText: 'text-[#6F5378]',
    cardBorder: 'border-[#EADAF0]',
    accentBg: 'bg-[#F3E6F7]',
    accentText: 'text-[#733D82]',
    buttonBg: 'bg-[#F8F0FA] hover:bg-[#EEDCF5] border-[#E2C9EB] text-[#3F2347]',
  },
  {
    id: 'starlight-hymn',
    name: 'Starlight Hymn',
    dot: 'bg-[#818CF8]',
    bg: 'bg-[#F3F4FF]',
    cardBg: 'bg-white',
    text: 'text-[#23205C]',
    mutedText: 'text-[#53508A]',
    cardBorder: 'border-[#D5DAFB]',
    accentBg: 'bg-[#E5E9FF]',
    accentText: 'text-[#3730A3]',
    buttonBg: 'bg-[#F5F6FF] hover:bg-[#E4E8FF] border-[#C9D0FA] text-[#23205C]',
  },
  {
    id: 'nyx-veil',
    name: 'Nyx Veil',
    dot: 'bg-[#7E618C]',
    bg: 'bg-[#F7F3F8]',
    cardBg: 'bg-white',
    text: 'text-[#32203B]',
    mutedText: 'text-[#64516E]',
    cardBorder: 'border-[#E0D4E6]',
    accentBg: 'bg-[#ECE3F0]',
    accentText: 'text-[#52345E]',
    buttonBg: 'bg-[#F4EEF7] hover:bg-[#E6DAEB] border-[#D6C3DE] text-[#32203B]',
  },

  // ================= 3. LIGHT & COLORFUL =================
  {
    id: 'valkyrie-wing',
    name: 'Valkyrie Wing',
    dot: 'bg-[#CBD5E1]',
    bg: 'bg-[#F8FAFC]',
    cardBg: 'bg-white',
    text: 'text-[#1E293B]',
    mutedText: 'text-[#475569]',
    cardBorder: 'border-[#E2E8F0]',
    accentBg: 'bg-[#F1F5F9]',
    accentText: 'text-[#334155]',
    buttonBg: 'bg-[#F8FAFC] hover:bg-[#E2E8F0] border-[#CBD5E1] text-[#1E293B]',
  },
  {
    id: 'celestial-prism',
    name: 'Celestial Prism',
    dot: 'bg-gradient-to-tr from-[#FFB7CE] via-[#FDE68A] to-[#A5F3FC]',
    bg: 'bg-gradient-to-br from-[#FFF0F6] via-[#F5F3FF] to-[#ECFEFF]',
    cardBg: 'bg-white/95',
    text: 'text-[#331B5C]',
    mutedText: 'text-[#634B8A]',
    cardBorder: 'border-[#E9D5FF]',
    accentBg: 'bg-gradient-to-r from-[#FCE7F3] to-[#E0F2FE]',
    accentText: 'text-[#6D28D9]',
    buttonBg: 'bg-white hover:bg-[#FAF5FF] border-[#E9D5FF] text-[#331B5C]',
  },

  // ================= 4. DARK TONE =================
  // ปรับ text / mutedText เป็นสีเข้ม เพื่อให้อ่านชัดบนการ์ดสีครีมสว่าง
  {
    id: 'astral-throne',
    name: 'Astral Throne',
    dot: 'bg-[#334155]',
    bg: 'bg-[#0F172A]',
    cardBg: 'bg-[#F8FAFC]',
    text: 'text-stone-900',
    mutedText: 'text-stone-600',
    cardBorder: 'border-slate-300',
    accentBg: 'bg-[#E2E8F0]',
    accentText: 'text-[#1E293B]',
    buttonBg: 'bg-[#F1F5F9] hover:bg-[#E2E8F0] border-[#CBD5E1] text-[#1E293B]',
    isDark: true,
  },
  {
    id: 'eclipse-void',
    name: 'Eclipse Void',
    dot: 'bg-[#3F3F46]',
    bg: 'bg-[#18181B]',
    cardBg: 'bg-[#FAF8F5]',
    text: 'text-stone-900',
    mutedText: 'text-stone-600',
    cardBorder: 'border-zinc-300',
    accentBg: 'bg-[#E4E4E7]',
    accentText: 'text-[#18181B]',
    buttonBg: 'bg-[#F4F4F5] hover:bg-[#E4E4E7] border-[#D4D4D8] text-[#18181B]',
    isDark: true,
  },
  {
    id: 'obsidian-cream',
    name: 'Abyssal Sanctum',
    dot: 'bg-[#2B4C7E]',
    bg: 'bg-[#162B49]',
    cardBg: 'bg-[#FBF7EE]',
    text: 'text-stone-900',
    mutedText: 'text-stone-600',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#1E3A5F]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE] text-[#1E3A5F]',
    isDark: true,
  },
  {
    id: 'petrol-cream',
    name: 'Leviathan Tide',
    dot: 'bg-[#2B738C]',
    bg: 'bg-[#133845]',
    cardBg: 'bg-[#FBF7EE]',
    text: 'text-stone-900',
    mutedText: 'text-stone-600',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#1F5A6E]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE] text-[#1F5A6E]',
    isDark: true,
  },
  {
    id: 'forest-sage',
    name: 'Verdant Crypt',
    dot: 'bg-[#2E6B55]',
    bg: 'bg-[#143328]',
    cardBg: 'bg-[#FBF7EE]',
    text: 'text-stone-900',
    mutedText: 'text-stone-600',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#1F4E3D]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE] text-[#1F4E3D]',
    isDark: true,
  },
  {
    id: 'midnight-amber',
    name: 'Relic Hearth',
    dot: 'bg-[#7A4E2F]',
    bg: 'bg-[#3B2414]',
    cardBg: 'bg-[#FBF7EE]',
    text: 'text-stone-900',
    mutedText: 'text-stone-600',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#5C3A21]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE] text-[#5C3A21]',
    isDark: true,
  },
  {
    id: 'burgundy-cream',
    name: 'Crimson Chalice',
    dot: 'bg-[#8F384E]',
    bg: 'bg-[#461724]',
    cardBg: 'bg-[#FBF7EE]',
    text: 'text-stone-900',
    mutedText: 'text-stone-600',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#6D283A]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE] text-[#6D283A]',
    isDark: true,
  },
  {
    id: 'plum-dusk',
    name: 'Nocturne Velvet',
    dot: 'bg-[#68408A]',
    bg: 'bg-[#2F1B42]',
    cardBg: 'bg-[#FBF7EE]',
    text: 'text-stone-900',
    mutedText: 'text-stone-600',
    cardBorder: 'border-[#E3D7BE]',
    accentBg: 'bg-[#F4EDE0]',
    accentText: 'text-[#4A2C63]',
    buttonBg: 'bg-[#FBF7EE] hover:bg-[#F4EDE0] border-[#E3D7BE] text-[#4A2C63]',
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

export function getThemeSurface(themeId: string): ThemeSurface {
  const theme = getThemeById(themeId);
  const dark = isDarkTheme(themeId);

  return {
    isDark: dark,
    bg: theme.bg,
    cardBg: theme.cardBg,
    cardBorder: theme.cardBorder,
    text: theme.text,
    mutedText: theme.mutedText,
    accentBg: theme.accentBg,
    accentText: theme.accentText,
    buttonBg: theme.buttonBg,
    // ใช้กับหัวข้อ/ข้อความที่วางนอกการ์ดบนพื้นหลังสีเข้ม (เช่น หน้า IPA)
    headingClass: dark ? 'text-zinc-50' : theme.text,
    subtextClass: dark ? 'text-zinc-300' : theme.mutedText,
    pillClass: dark
      ? 'bg-zinc-800/90 text-zinc-100 border-zinc-600'
      : 'bg-white/90 text-stone-700 border-stone-200',
  };
}
