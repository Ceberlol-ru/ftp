import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Copy, Check, Pencil, Trash2, Plus, X, Tag, Sun, Moon, Info, GripVertical, Rows3, LayoutGrid, Star, Flame, Settings, Sparkles, BarChart3, RefreshCw, MessageSquarePlus } from 'lucide-react';

function detectBrand() {
  const base = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '';
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  const isFtp = base.includes('ftp') || path.startsWith('/ftp');
  return isFtp
    ? {
        key: 'ftp',
        name: 'ФИНТЕХПАРТНЕР',
        storagePrefix: 'ftp_',
        hasLiteTab: false,
        normalizeSelfie: false,
        phoneHint: '8-800-700-20-50',
        regUrl: 'https://web-zaim.ru',
        light: {
          name: 'Breeze',
          fontHeading: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontBody: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          bg: '#EFF7FC',
          lane: '#E1F1FA',
          card: '#FFFFFF',
          fg: '#0F172A',
          mutedText: '#475569',
          primary: '#2094C8',
          primaryFg: '#FFFFFF',
          accent: '#2CB58F',
          status: {
            success: { bg: '#DCFCE7', fg: '#166534' },
            warning: { bg: '#FEF3C7', fg: '#92400E' },
            danger: { bg: '#FEE2E2', fg: '#991B1B' },
            neutral: { bg: '#E4E7EC', fg: '#374151' },
          },
        },
        dark: {
          name: 'Breeze Dark',
          fontHeading: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontBody: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          bg: '#0F1720',
          lane: '#172330',
          card: '#1E293B',
          fg: '#F1F5F9',
          mutedText: '#CBD5E1',
          primary: '#38BDF8',
          primaryFg: '#0F172A',
          accent: '#34D399',
          status: {
            success: { bg: '#14532D', fg: '#BBF7D0' },
            warning: { bg: '#78350F', fg: '#FDE68A' },
            danger: { bg: '#7F1D1D', fg: '#FECACA' },
            neutral: { bg: '#334155', fg: '#E2E8F0' },
          },
        },
      }
    : {
        key: 'yukki',
        name: 'ЮККИ',
        storagePrefix: 'yukki_',
        hasLiteTab: true,
        normalizeSelfie: true,
        phoneHint: '8-800-600-77-27',
        regUrl: 'https://ykky.ru',
        light: {
          name: 'Yukki',
          fontHeading: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontBody: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          bg: '#FFF8F9',
          lane: '#FFF0F2',
          card: '#FFFFFF',
          fg: '#0F172A',
          mutedText: '#475569',
          primary: '#F4485E',
          primaryFg: '#FFFFFF',
          accent: '#2CB58F',
          status: {
            success: { bg: '#DCFCE7', fg: '#166534' },
            warning: { bg: '#FEF3C7', fg: '#92400E' },
            danger: { bg: '#FEE2E2', fg: '#991B1B' },
            neutral: { bg: '#E4E7EC', fg: '#374151' },
          },
        },
        dark: {
          name: 'Yukki Dark',
          fontHeading: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontBody: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          bg: '#18181F',
          lane: '#212029',
          card: '#282632',
          fg: '#F1F5F9',
          mutedText: '#CBD5E1',
          primary: '#FB7185',
          primaryFg: '#0F172A',
          accent: '#34D399',
          status: {
            success: { bg: '#14532D', fg: '#BBF7D0' },
            warning: { bg: '#78350F', fg: '#FDE68A' },
            danger: { bg: '#7F1D1D', fg: '#FECACA' },
            neutral: { bg: '#334155', fg: '#E2E8F0' },
          },
        },
      };
}

const IS_TEST = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('test') === '1';
const BRAND = detectBrand();
const LIGHT_THEME = BRAND.light;
const DARK_THEME = BRAND.dark;

const TEMPLATE_COLORS = [
  { id: 'red', label: 'Красный', bg: '#FECACA', border: '#F87171', darkBg: '#3D1E26', darkBorder: '#883447', dot: '#EF4444' },
  { id: 'blue', label: 'Синий', bg: '#DBEAFE', border: '#93C5FD', darkBg: '#1B2D4A', darkBorder: '#355C96', dot: '#3B82F6' },
  { id: 'yellow', label: 'Жёлтый', bg: '#FEF08A', border: '#FDE047', darkBg: '#3D3516', darkBorder: '#8C7A26', dot: '#EAB308' },
  { id: 'purple', label: 'Фиолетовый', bg: '#F3E8FF', border: '#D8B4FE', darkBg: '#2E2147', darkBorder: '#64469C', dot: '#A855F7' },
  { id: 'pink', label: 'Розовый', bg: '#FCE7F3', border: '#F9A8D4', darkBg: '#3F1F38', darkBorder: '#8A3B79', dot: '#EC4899' },
  { id: 'green', label: 'Зелёный', bg: '#DCFCE7', border: '#86EFAC', darkBg: '#19362B', darkBorder: '#2F6E56', dot: '#22C55E' },
  { id: 'teal', label: 'Бирюзовый', bg: '#CCFBF1', border: '#5EEAD4', darkBg: '#173638', darkBorder: '#2B6E73', dot: '#14B8A6' },
  { id: 'light-yellow', label: 'Светло-жёлтый', bg: '#FEF9C3', border: '#FDE047', darkBg: '#3A3620', darkBorder: '#7D743B', dot: '#FACC15' },
  { id: 'beige', label: 'Бежевый', bg: '#F3E8D9', border: '#D6BFA3', darkBg: '#362E26', darkBorder: '#786654', dot: '#C2A886' },
  { id: 'orange', label: 'Оранжевый', bg: '#FFEDD5', border: '#FDBA74', darkBg: '#422616', darkBorder: '#9A5226', dot: '#F97316' },
  { id: 'purple-yellow', label: 'номер+почта', bg: 'linear-gradient(135deg, #F3E8FF 0%, #F3E8FF 25%, #FEF9C3 100%)', border: '#D8B4FE', darkBg: 'linear-gradient(135deg, #2E2147 0%, #2E2147 30%, #3D3516 100%)', darkBorder: '#785A7A', dot: 'linear-gradient(135deg, #A855F7 0%, #A855F7 25%, #FACC15 100%)' },
  { id: 'purple-blue', label: 'Номер+ПД', bg: 'linear-gradient(135deg, #F3E8FF 0%, #F3E8FF 15%, #DBEAFE 100%)', border: '#D8B4FE', darkBg: 'linear-gradient(135deg, #2E2147 0%, #2E2147 25%, #1B2D4A 100%)', darkBorder: '#4E528C', dot: 'linear-gradient(135deg, #A855F7 0%, #A855F7 15%, #3B82F6 100%)' },
];

const DARK_TAG_FILTER_STYLES = {
  red: { bg: '#3F181E', border: 'rgba(248, 113, 113, 0.55)', color: '#FDA4AF' },
  green: { bg: '#11382A', border: 'rgba(52, 211, 153, 0.55)', color: '#5EEAD4' },
  pink: { bg: '#3D1A34', border: 'rgba(244, 114, 182, 0.55)', color: '#F9A8D4' },
  yellow: { bg: '#383014', border: 'rgba(250, 204, 21, 0.5)', color: '#FDE047' },
  'light-yellow': { bg: '#363218', border: 'rgba(253, 224, 71, 0.45)', color: '#FEF08A' },
  blue: { bg: '#172842', border: 'rgba(96, 165, 250, 0.55)', color: '#93C5FD' },
  purple: { bg: '#291D40', border: 'rgba(192, 132, 252, 0.55)', color: '#D8B4FE' },
  teal: { bg: '#133234', border: 'rgba(45, 212, 191, 0.55)', color: '#5EEAD4' },
  orange: { bg: '#3D2214', border: 'rgba(251, 146, 60, 0.55)', color: '#FDBA74' },
  beige: { bg: '#332B23', border: 'rgba(214, 191, 163, 0.5)', color: '#E7D5C0' },
};

function getDarkTagFilterStyle(tagColorId, colorObj) {
  if (DARK_TAG_FILTER_STYLES[tagColorId]) return DARK_TAG_FILTER_STYLES[tagColorId];
  return { bg: colorObj.darkBg, border: 'rgba(192, 132, 252, 0.55)', color: '#E9D5FF' };
}

const META_PREFIX = '__TEMPLATE_META__:';
const INFO_PREFIX = '__HEADER_INFO__:';
const TAG_COLORS_PREFIX = '__TAG_COLORS__:';
const CANCEL_PREFIX = '__CANCEL_REASONS__:';
const NONRES_PREFIX = '__NONRESIDENT_TEMPLATES__:';
const LITE_PREFIX = '__YKKY_LITE_TEMPLATES__:';
const STATS_PREFIX = '__USAGE_STATS__:';
const TOUR_RESET_PREFIX = '__TABS_TOUR_RESET__:';
const SUGGESTIONS_PREFIX = '__USER_SUGGESTIONS__:';
const DEFAULT_HEADER_INFO = 'Здесь вы можете разместить важную памятку или регламент работы с шаблонами для сотрудников.';
const NEW_BADGE_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

const GRID_COLS_CLASSES = {
  7: 'grid grid-cols-1 gap-2 min-[2000px]:gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7',
  8: 'grid grid-cols-1 gap-2 min-[2000px]:gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8',
  9: 'grid grid-cols-1 gap-2 min-[2000px]:gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9',
};

function normalizeText(text) {
  if (typeof text !== 'string' || !BRAND.normalizeSelfie) return text;
  return text.replace(/СЭЛФИ/g, 'СЕЛФИ').replace(/Сэлфи/g, 'Селфи').replace(/сэлфи/g, 'селфи');
}

function getSavedTheme() {
  try {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return true;
  } catch {}
  return false;
}

function AutoFitTitle({ text, query, renderHighlighted, className, style, canvasId, gridCols, extraDep }) {
  const ref = useRef(null);
  useEffect(() => {
    let rafId = 0;
    const fit = () => {
      const el = ref.current;
      if (!el) return;
      el.style.fontSize = "";
      if (el.scrollWidth <= el.clientWidth) return;
      const computed = parseFloat(window.getComputedStyle(el).fontSize) || 13.5;
      let size = computed;
      while (el.scrollWidth > el.clientWidth && size > 9) {
        size -= 0.5;
        el.style.fontSize = size + "px";
      }
    };
    rafId = requestAnimationFrame(fit);
    const t = setTimeout(() => { cancelAnimationFrame(rafId); rafId = requestAnimationFrame(fit); }, 150);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(() => { cancelAnimationFrame(rafId); rafId = requestAnimationFrame(fit); }).catch(() => {}); }
    const onResize = () => { cancelAnimationFrame(rafId); rafId = requestAnimationFrame(fit); };
    window.addEventListener("resize", onResize);
    return () => { clearTimeout(t); cancelAnimationFrame(rafId); window.removeEventListener("resize", onResize); };
  }, [text, gridCols, extraDep]);
  return (
    <h2 ref={ref} data-canvas-id={canvasId} title={text} className={className + " whitespace-nowrap overflow-hidden block min-w-0 flex-1"} style={style}>
      {renderHighlighted(text, query)}
    </h2>
  );
}

function renderFlagSvg(country) {
  const c = String(country || '').toLowerCase();
  if (c === 'kg') {
    return (
      <svg viewBox="0 0 24 16" className="w-[21px] h-[14px] rounded-[2px] inline-block shrink-0" aria-label="Кыргызстан">
        <rect width="24" height="16" fill="#E8112D" />
        <circle cx="12" cy="8" r="3.4" fill="#FFEF00" />
        <circle cx="12" cy="8" r="2.1" fill="#E8112D" />
      </svg>
    );
  }
  if (c === 'uz') {
    return (
      <svg viewBox="0 0 24 16" className="w-[21px] h-[14px] rounded-[2px] inline-block shrink-0" aria-label="Узбекистан">
        <rect width="24" height="5" y="0" fill="#0099B5" />
        <rect width="24" height="0.7" y="5" fill="#CE1126" />
        <rect width="24" height="4.6" y="5.7" fill="#FFFFFF" />
        <rect width="24" height="0.7" y="10.3" fill="#CE1126" />
        <rect width="24" height="5" y="11" fill="#1EB53A" />
        <circle cx="4.2" cy="2.5" r="1.4" fill="#FFFFFF" />
        <circle cx="4.7" cy="2.5" r="1.15" fill="#0099B5" />
      </svg>
    );
  }
  if (c === 'tj') {
    return (
      <svg viewBox="0 0 24 16" className="w-[21px] h-[14px] rounded-[2px] inline-block shrink-0" aria-label="Таджикистан">
        <rect width="24" height="4.5" y="0" fill="#CC0000" />
        <rect width="24" height="7" y="4.5" fill="#FFFFFF" />
        <rect width="24" height="4.5" y="11.5" fill="#006600" />
        <path d="M9.6 8.8 Q12 7.2 14.4 8.8" stroke="#F8C300" strokeWidth="0.8" fill="none" />
        <circle cx="12" cy="7.2" r="0.7" fill="#F8C300" />
      </svg>
    );
  }
  if (c === 'kz') {
    return (
      <svg viewBox="0 0 24 16" className="w-[21px] h-[14px] rounded-[2px] inline-block shrink-0" aria-label="Казахстан">
        <rect width="24" height="16" fill="#00AFCA" />
        <rect width="2.2" height="16" x="0" y="0" fill="#FEC50C" />
        <circle cx="13" cy="8" r="2.8" fill="#FEC50C" />
      </svg>
    );
  }
  if (c === 'az') {
    return (
      <svg viewBox="0 0 24 16" className="w-[21px] h-[14px] rounded-[2px] inline-block shrink-0" aria-label="Азербайджан">
        <rect width="24" height="5.33" y="0" fill="#00B5E2" />
        <rect width="24" height="5.34" y="5.33" fill="#EF3340" />
        <rect width="24" height="5.33" y="10.67" fill="#509E2F" />
        <circle cx="11.5" cy="8" r="1.8" fill="#FFFFFF" />
        <circle cx="12.1" cy="8" r="1.45" fill="#EF3340" />
        <circle cx="13.7" cy="8" r="0.55" fill="#FFFFFF" />
      </svg>
    );
  }
  return null;
}

const FLAG_EMOJI_MAP = { '🇰🇬': 'kg', '🇺🇿': 'uz', '🇹🇯': 'tj', '🇰🇿': 'kz', '🇦🇿': 'az' };

function renderTagWithFlag(tagName) {
  const str = String(tagName || '');
  const parts = str.split(/(🇰🇬|🇺🇿|🇹🇯|🇰🇿|🇦🇿)/g);
  if (parts.length === 1) return str;
  return (
    <span className="inline-flex items-center gap-1.5">
      {parts.map((part, idx) => FLAG_EMOJI_MAP[part] ? <React.Fragment key={idx}>{renderFlagSvg(FLAG_EMOJI_MAP[part])}</React.Fragment> : part ? <span key={idx}>{part}</span> : null)}
    </span>
  );
}

const DEFAULT_LITE_TEMPLATES = [
  { id: 'lite-1', title: 'НОМЕР ИЗМЕНЕН ЮККИ ЛАЙТ', color: 'green', tag: '', body: '[~robot1c] Уважаемый Клиент, Ваш номер телефона был изменен в нашем сервисе, если Вы не оставляли данный запрос, просьба связаться с нами по номеру телефона горячей линии 8(800)700-63-66. Звонок бесплатный.' },
  { id: 'lite-2', title: 'ЗВОНОК НА ВХ ЮККИ ЛАЙТ', color: 'yellow', tag: '', body: '[~robot1c] Здравствуйте! Для замены данных обратитесь, пожалуйста, по телефону горячей линии 8(800)700-63-66.' },
  { id: 'lite-3', title: 'ПД ИЗМЕНЕНЫ ЮККИ ЛАЙТ', color: 'green', tag: '', body: '[~robot1c] Уважаемый Клиент, Ваши данные были изменены в нашем сервисе, если Вы не оставляли данный запрос, просьба связаться с нами по номеру телефона 8(800)700-63-66. Звонок бесплатный.' },
  { id: 'lite-5', title: 'ОТКАЗ [ 30 ДНЕЙ ]', color: 'red', tag: '', body: '[~robot1c] Здравствуйте! Мы вынуждены отказать в замене номера телефона, номер не прошел проверку на безопасность, пожалуйста обратитесь через 30 дней.' },
  { id: 'lite-6', title: 'ОТКАЗ [БЕЗ ПРИЧИНЫ]', color: 'red', tag: '', body: '[~robot1c] Здравствуйте! Вам отказано в смене данных.' },
  { id: 'lite-10', title: 'ВОПРОСЫ ВХ ЮККИ ЛАЙТ', color: 'blue', tag: '', body: '[~robot1c] Здравствуйте! Для уточнения интересующей Вас информации обратитесь по телефону горячей линии 8(800)700-63-66.' },
];

const DEFAULT_NONRES_TEMPLATES = [
  { id: 'nr-1', title: 'НАПРАВИТЬ ВСЕ ФОТОГРАФИИ [ ПД ]', color: 'blue', tag: '', body: '[~robot1c] Здравствуйте! Для изменения паспортных данных необходимо направить ответным письмом:\n\n1) Фото 2-3 страниц паспорта иностранного гражданина;\n2) Фото лица с паспортом (селфи) в руках, на котором все данные будут отчетливо видны.\nВсю запрашиваемую информацию необходимо направить в одном письме.' },
  { id: 'nr-2', title: 'СМЕНА НОМЕРА ТЕЛЕФОНА', color: 'green', tag: '', body: '[~robot1c] Здравствуйте! Для изменения номера телефона необходимо направить ответным письмом:\n\n1) Отдельное фото 2-3 страниц паспорта иностранного гражданина;\n2) Фото лица с паспортом (селфи) в руках, на котором все данные будут отчетливо видны;\n3) Написать действующий номер телефона из анкеты и новый номер.\nВсю запрашиваемую информацию необходимо направить в одном письме.' },
  { id: 'nr-4', title: 'НОМЕР ИЗМЕНЕН', color: 'green', tag: '', body: `[~robot1c] Уважаемый Клиент, Ваш номер телефона был изменен в нашем сервисе, если Вы не оставляли данный запрос, просьба связаться с нами по номеру телефона горячей линии ${BRAND.phoneHint}. Звонок бесплатный.` },
  { id: 'nr-5', title: 'ДАННЫЕ ИЗМЕНЕНЫ', color: 'green', tag: '', body: `[~robot1c] Уважаемый Клиент, Ваши данные были изменены в нашем сервисе, если Вы не оставляли данный запрос, просьба связаться с нами по номеру телефона ${BRAND.phoneHint}. Звонок бесплатный.` },
  { id: 'nr-26', title: 'РЕГИСТРАЦИЯ НЕРЕЗЫ', color: '', tag: '', body: `[~robot1c] Уважаемый клиент, пройти регистрацию для иностранных граждан Вы можете по ссылке: ${BRAND.regUrl}/client/registration` },
];

const DEFAULT_CANCEL_REASONS = [
  {
    "id": "p-1",
    "category": "passport",
    "text": "Андерр. Отмена. (Нет селфи)",
    "tag": ""
  },
  {
    "id": "p-2",
    "category": "passport",
    "text": "Андерр. Отмена. (Нет фото паспорта)",
    "tag": ""
  },
  {
    "id": "p-3",
    "category": "passport",
    "text": "Андерр. Отмена. (Нет фото паспорта и селфи)",
    "tag": ""
  },
  {
    "id": "p-4",
    "category": "passport",
    "text": "Андерр. Отмена. (Нет лицевой стороны ID- карты / Нет оборотной стороны ID- карты)",
    "tag": ""
  },
  {
    "id": "p-5",
    "category": "passport",
    "text": "Андерр. Отмена. Паспорт недействителен - необходим новый паспорт",
    "tag": ""
  },
  {
    "id": "p-6",
    "category": "passport",
    "text": "Андерр. Отмена. (Селфи/паспорт размыты/плохого качества, нужно новое фото)",
    "tag": ""
  },
  {
    "id": "p-7",
    "category": "passport",
    "text": "Андерр. Отмена. ID-карта у граждан Узбекистана не принимаем. Нужно добавить фото паспорта",
    "tag": ""
  },
  {
    "id": "p-8",
    "category": "passport",
    "text": "Андерр. Отмена. Скорректировали ПД: (копируем старые данные)",
    "tag": ""
  },
  {
    "id": "p-9",
    "category": "passport",
    "text": "Андерр. Отмена. Скрины/сканы не подходят. Необходимо прикрепить фото документов",
    "tag": ""
  },
  {
    "id": "p-10",
    "category": "passport",
    "text": "Андерр. Отмена. Лишний символ в графе id карта в ПО - запросить паспорт",
    "tag": ""
  },
  {
    "id": "p-11",
    "category": "passport",
    "text": "Андерр. Отказ. Лишний символ в графе id/паспорт в ПО - документа нет.",
    "tag": ""
  },
  {
    "id": "p-12",
    "category": "passport",
    "text": "Андерр. Отмена. Не меняется тип основного документа в ПО",
    "tag": ""
  },
  {
    "id": "a-1",
    "category": "additional",
    "text": "Андерр. Отмена. Номер принятия в ВНЖ не сохраняется в ПО необходимо запросить МК",
    "tag": ""
  },
  {
    "id": "a-2",
    "category": "additional",
    "text": "Андерр. Отмена. Необходим документ из посольства/консульства о замене паспорта",
    "tag": ""
  },
  {
    "id": "a-3",
    "category": "additional",
    "text": "Андерр. Отмена. (Нет фото Миграционной карты)",
    "tag": ""
  },
  {
    "id": "a-4",
    "category": "additional",
    "text": "Андерр. Отмена. В МК серия/номер длинные - необходимо запросить РПВ/ВНЖ",
    "tag": ""
  },
  {
    "id": "a-5",
    "category": "additional",
    "text": "Андерр. Отмена. Нет селфи и миграционной карты",
    "tag": ""
  },
  {
    "id": "a-6",
    "category": "additional",
    "text": "Андерр. Отмена. Необходимо приложить фото документа по которому выдана МК",
    "tag": ""
  },
  {
    "id": "a-7",
    "category": "additional",
    "text": "Андерр. Отмена. Необходимо добавить дополнительный документ: Нотариально заверенный перевод/регистрацию/РВП/ВНЖ/ПАТЕНТ (Кроме Кыргызов и Казахов)",
    "tag": ""
  },
  {
    "id": "a-8",
    "category": "additional",
    "text": "Андерр. Отмена. (МК/РВП/ВНЖ размыты/плохого качества, нужно новое фото)",
    "tag": ""
  },
  {
    "id": "a-9",
    "category": "additional",
    "text": "Андерр. Отмена. МК на латинице - необходимо запросить что-то из этого: РПВ / ВНЖ / Нотариально заверенный перевод / Уведомление о прибытии / Трудовой патент ((лицевая, оборотная) - кроме Кыргызстана и Казахстана)",
    "tag": ""
  },
  {
    "id": "a-10",
    "category": "additional",
    "text": "Андерр. Отмена. В МК серия/номер не сохраняются - необходимо запросить РПВ/ВНЖ",
    "tag": ""
  },
  {
    "id": "a-11",
    "category": "additional",
    "text": "Андерр. Отмена. Граждан Узбекистана с паспортом зелёного цвета, заявки одобряем только в случае, если дополнительно предоставлен документ ВНЖ (Нужен ВНЖ)",
    "tag": ""
  },
  {
    "id": "a-12",
    "category": "additional",
    "text": "Андер. ФИО в МК на нац.языке: Необходимо добавить дополнительный документ (один из): Нотариально заверенный перевод / регистрация / РВП / ВНЖ / Патент (патента у Кыргызов и Казахов нет)",
    "tag": ""
  },
  {
    "id": "a-13",
    "category": "additional",
    "text": "Андерр. Отмена. Отказ по сверке РАМ / Отказ по СБП. Необходимо добавить дополнительный документ (один из): Нотариально заверенный перевод / регистрация / РВП / ВНЖ / Патент (патента у Кыргызов и Казахов нет)",
    "tag": ""
  },
  {
    "id": "a-14",
    "category": "additional",
    "text": "Андерр. Отмена. Серия и/или номер МК исправлены ручкой, написаны от руки с исправлениями - необходимо запросить дубликат МК/Оборотную сторону МК (если печать есть на лицевой стороне дубликата, можно не запрашивать оборотную) / РВП / ВНЖ",
    "tag": ""
  }
];

function App({ data, updateItem, deleteItem, insertItem, followLink }) {
  const P = BRAND.storagePrefix;
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem(P + 'theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {}
    return getSavedTheme();
  });
  const THEME = isDark ? DARK_THEME : LIGHT_THEME;
  useEffect(() => {
    try {
      const ns = "http:/" + "/www.w3.org/2000/svg";
      const ftpSvg = "<svg xmlns='" + ns + "' viewBox='0 0 64 64'>" +
      "<rect x='1' y='1' width='62' height='62' rx='14' fill='#FFFFFF' stroke='#CBD5E1' stroke-width='1.5'/>" +
      "<g transform='translate(15, 7) scale(1.12)'>" +
      "<path d='M2 5 C5.8 5 8.5 7.8 8.5 11.5 L8.5 32.5 C8.5 36.2 5.8 39 2 39 Z' fill='#0077DC'/>" +
      "<path d='M2 5 C5.8 5 8.5 7.8 8.5 11.5 L8.5 19.5 C4.8 19.5 2 16.8 2 13 Z' fill='#00E5B0'/>" +
      "<path d='M11 2 H21.5 C27 2 30.5 6 30.5 11 C30.5 14.5 28.8 17.5 26 19.5 L19.5 27.5 L14 23 L20.5 15.2 C21.8 13.8 22.2 12.6 22.2 11.2 C22.2 9.4 21 8.2 19 8.2 H15.5 C12.8 8.2 11 5.8 11 2 Z' fill='#0077DC'/>" +
      "<path d='M21.5 2 C25.5 2 28.5 4.5 30 8.2 L22.2 8.2 C21 6.2 20 4.2 21.5 2 Z' fill='#1890FF'/>" +
      "<path d='M16.5 17.5 L26.5 27.5 C29.2 30.2 30 34 28.5 37.5 L20.5 37.5 L20.5 31.2 C21.8 31.2 22.5 30.2 21.4 29 L13 20.5 C11.8 19.4 12.2 17.8 13.8 17.2 Z' fill='#00E5B0'/>" +
      "<path d='M11 42 H22.5 C27 42 30.2 39 30.2 35.2 L21 35.2 H15.5 C12.8 35.2 11 38.2 11 42 Z' fill='#0077DC'/>" +
      "<path d='M21.5 35.2 H30.2 C30.2 39 27.8 41.5 24.5 42 Z' fill='#00B8D9'/>" +
      "</g></svg>";
    const yukkiSvg = "<svg xmlns='" + ns + "' viewBox='0 0 64 64'>" +
        "<defs><clipPath id='yc'><circle cx='32' cy='32' r='25'/></clipPath></defs>" +
        "<rect width='64' height='64' rx='14' fill='#F4485E'/>" +
        "<circle cx='32' cy='32' r='25' fill='#FFFFFF'/>" +
        "<g clip-path='url(#yc)'>" +
        "<rect x='13' y='16' width='8.5' height='32' rx='2' fill='#F4485E'/>" +
        "<rect x='20' y='28.5' width='9.5' height='7' fill='#F4485E'/>" +
        "<circle cx='42.5' cy='32' r='16' fill='#F4485E'/>" +
        "<circle cx='42.5' cy='32' r='7.8' fill='#FFFFFF'/>" +
        "</g></svg>";
      const svg = BRAND.key === "ftp" ? ftpSvg : yukkiSvg;
      let link = document.querySelector("link[rel*='icon']");
      if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
      link.type = "image/svg+xml";
      link.href = "data:image/svg+xml," + encodeURIComponent(svg);
    } catch {}
  }, []);
  const handleThemeChange = (nextDark) => {
    setIsDark(nextDark);
    try { localStorage.setItem(P + 'theme', nextDark ? 'dark' : 'light'); } catch {}
  };

  const DEFAULT_ONBOARDING_ITEMS = [
    { id: 'copy', icon: 'copy', title: 'Быстрое копирование', text: 'нажмите на любую карточку — готовый текст сразу скопируется.' },
    { id: 'theme', icon: 'theme', title: 'Смена темы', text: 'переключатель ☀️ / 🌙 меняет светлую и тёмную тему.' },
    { id: 'grid', icon: 'grid', title: 'Сетка (7 | 8 | 9)', text: 'переключатель меняет число ячеек по горизонтали.' },
    { id: 'compact', icon: 'compact', title: 'Режим «Компактно»', text: 'скрывает текст ответов, оставляя только заголовки.' },
    { id: 'fav', icon: 'fav', title: 'Избранное', text: 'звёздочка закрепляет шаблоны вверху (количество не ограничено).' },
    { id: 'freq', icon: 'freq', title: 'Часто используемые', text: 'до 7 самых частых шаблонов поднимаются вверх (сброс кнопкой 🔥).' },
    { id: 'tags', icon: 'tags', title: 'Вкладки и теги', text: 'переключайтесь между разделами и фильтруйте ответы по тегам.' },
    { id: 'search', icon: 'search', title: 'Умный поиск', text: 'воспользуйтесь строкой поиска сверху, чтобы мгновенно найти нужный шаблон по названию, тексту или тегу.' },
    { id: 'settings', icon: 'settings', title: 'Индивидуальные настройки', text: 'выбранная тема, сетка, компактный вид, избранное и частые шаблоны сохраняются лично в вашем браузере.' },
  ];

  const [showTabsTour, setShowTabsTour] = useState(false);
  const [tourResetNotice, setTourResetNotice] = useState(false);
  const [confirmResetTour, setConfirmResetTour] = useState(false);
  const tourBootCheckedRef = useRef(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingFading, setOnboardingFading] = useState(true);
  const [onboardingPaused, setOnboardingPaused] = useState(false);
  const [onboardingSecondsLeft, setOnboardingSecondsLeft] = useState(15);
  const [highlightInfoIcon, setHighlightInfoIcon] = useState(false);
  const [isEditingOnboarding, setIsEditingOnboarding] = useState(false);
  const [onboardingDraftList, setOnboardingDraftList] = useState([]);
  const [onboardingCacheNotice, setOnboardingCacheNotice] = useState(false);
  const [pendingResetAt, setPendingResetAt] = useState(0);
  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);
  const [isSuggestOpen, setIsSuggestOpen] = useState(false);
  const [suggestSubject, setSuggestSubject] = useState('');
  const [suggestAuthor, setSuggestAuthor] = useState('');
  const [suggestText, setSuggestText] = useState('');
  const [suggestSentToast, setSuggestSentToast] = useState(false);
  const [isAdminSuggestOpen, setIsAdminSuggestOpen] = useState(false);
  const pendingStatsRef = useRef({ copies: {}, visitLogged: false });

  const openOnboardingManual = () => {
    setOnboardingSecondsLeft(15); setOnboardingPaused(false);
    setIsEditingOnboarding(false); setOnboardingFading(true);
    setShowOnboarding(true);
  };
  const dismissOnboarding = () => {
    setOnboardingFading(true); setIsEditingOnboarding(false);
    try { localStorage.setItem(P + 'onboarding_seen_v1', String(Date.now())); } catch {}
    setTimeout(() => {
      setShowOnboarding(false); setHighlightInfoIcon(true);
      setTimeout(() => setHighlightInfoIcon(false), 2600);
    }, 450);
  };
  useEffect(() => {
    if (!showOnboarding) return;
    const e = setTimeout(() => setOnboardingFading(false), 60);
    if (onboardingPaused || isEditingOnboarding) return () => clearTimeout(e);
    const iv = setInterval(() => {
      setOnboardingSecondsLeft((p) => {
        if (p <= 1) { clearInterval(iv); dismissOnboarding(); return 0; }
        return p - 1;
      });
    }, 1000);
    return () => { clearTimeout(e); clearInterval(iv); };
  }, [showOnboarding, onboardingPaused, isEditingOnboarding]);

  const [updateBannerVisible, setUpdateBannerVisible] = useState(() => {
    try {
      if (sessionStorage.getItem(P + 'just_updated') === '1') {
        sessionStorage.removeItem(P + 'just_updated');
        return true;
      }
    } catch {}
    return false;
  });
  const [updateBannerFading, setUpdateBannerFading] = useState(true);

  useEffect(() => {
    if (!updateBannerVisible) return;
    setUpdateBannerFading(true);
    const raf = requestAnimationFrame(() => setUpdateBannerFading(false));
    const fadeTimer = setTimeout(() => setUpdateBannerFading(true), 6000);
    const hideTimer = setTimeout(() => setUpdateBannerVisible(false), 6500);
    return () => { cancelAnimationFrame(raf); clearTimeout(fadeTimer); clearTimeout(hideTimer); };
  }, [updateBannerVisible]);

  useEffect(() => {
    let initialScript = null;
    let hasNewVersion = false;
    let hiddenTimer = null;
    const extractBundle = (html) => {
      const m = html.match(/src="([^"]*assets\/index-[^"]+\.js)"/);
      return m ? m[1] : null;
    };
    const triggerReload = () => {
      try { sessionStorage.setItem(P + 'just_updated', '1'); } catch {}
      window.location.reload();
    };
    const scheduleReloadIfHidden = () => {
      if (!hasNewVersion) return;
      if (document.hidden) {
        if (!hiddenTimer) hiddenTimer = setTimeout(triggerReload, 10 * 60 * 1000);
      } else if (hiddenTimer) {
        clearTimeout(hiddenTimer);
        hiddenTimer = null;
      }
    };
    const checkVersion = async () => {
      try {
        const base = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';
        const res = await fetch(base + 'index.html?t=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) return;
        const html = await res.text();
        const current = extractBundle(html);
        if (!current) return;
        if (!initialScript) { initialScript = current; return; }
        if (current !== initialScript) {
          hasNewVersion = true;
          scheduleReloadIfHidden();
        }
      } catch {}
    };
    checkVersion();
    const pollIv = setInterval(checkVersion, 3 * 60 * 1000);
    document.addEventListener('visibilitychange', scheduleReloadIfHidden);
    return () => {
      clearInterval(pollIv);
      if (hiddenTimer) clearTimeout(hiddenTimer);
      document.removeEventListener('visibilitychange', scheduleReloadIfHidden);
    };
  }, [P]);

  const [activeTab, setActiveTab] = useState('templates');
  const [cancelToastVisible, setCancelToastVisible] = useState(false);
  const [cancelToastFading, setCancelToastFading] = useState(false);
  const [cancelSearchQuery, setCancelSearchQuery] = useState('');
  const [cancelSelectedTag, setCancelSelectedTag] = useState('ALL');
  const [cancelCopiedId, setCancelCopiedId] = useState(null);
  const [cancelModalItem, setCancelModalItem] = useState(null);
  const [cancelModalCategory, setCancelModalCategory] = useState('passport');
  const [cancelModalText, setCancelModalText] = useState('');
  const [cancelModalTag, setCancelModalTag] = useState('');
  const [isCancelAddMode, setIsCancelAddMode] = useState(false);
  const [cancelDeletingItem, setCancelDeletingItem] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('ALL');
  const [copiedId, setCopiedId] = useState(null);
  const [expandedIds, setExpandedIds] = useState({});
  const [copyFallbackText, setCopyFallbackText] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editBody, setEditBody] = useState('');
  const [editTag, setEditTag] = useState('');
  const [editColor, setEditColor] = useState('');
  const [editIsNew, setEditIsNew] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [addTitle, setAddTitle] = useState('');
  const [addBody, setAddBody] = useState('');
  const [addTag, setAddTag] = useState('');
  const [addColor, setAddColor] = useState('');
  const [addIsNew, setAddIsNew] = useState(true);
  const [isCreatingTemplate, setIsCreatingTemplate] = useState(false);
  const [deletingItem, setDeletingItem] = useState(null);
  const fallbackRef = useRef(null);

  const [nonresSearchQuery, setNonresSearchQuery] = useState('');
  const [nonresSelectedTag, setNonresSelectedTag] = useState('ALL');
  const [nonresEditingItem, setNonresEditingItem] = useState(null);
  const [nonresEditTitle, setNonresEditTitle] = useState('');
  const [nonresEditBody, setNonresEditBody] = useState('');
  const [nonresEditTag, setNonresEditTag] = useState('');
  const [nonresEditColor, setNonresEditColor] = useState('');
  const [nonresEditIsNew, setNonresEditIsNew] = useState(false);
  const [isNonresAddOpen, setIsNonresAddOpen] = useState(false);
  const [nonresAddTitle, setNonresAddTitle] = useState('');
  const [nonresAddBody, setNonresAddBody] = useState('');
  const [nonresAddTag, setNonresAddTag] = useState('');
  const [nonresAddColor, setNonresAddColor] = useState('');
  const [nonresAddIsNew, setNonresAddIsNew] = useState(true);
  const [nonresDeletingItem, setNonresDeletingItem] = useState(null);

  const [liteSearchQuery, setLiteSearchQuery] = useState('');
  const [liteSelectedTag, setLiteSelectedTag] = useState('ALL');
  const [liteEditingItem, setLiteEditingItem] = useState(null);
  const [liteEditTitle, setLiteEditTitle] = useState('');
  const [liteEditBody, setLiteEditBody] = useState('');
  const [liteEditTag, setLiteEditTag] = useState('');
  const [liteEditColor, setLiteEditColor] = useState('');
  const [liteEditIsNew, setLiteEditIsNew] = useState(false);
  const [isLiteAddOpen, setIsLiteAddOpen] = useState(false);
  const [liteAddTitle, setLiteAddTitle] = useState('');
  const [liteAddBody, setLiteAddBody] = useState('');
  const [liteAddTag, setLiteAddTag] = useState('');
  const [liteAddColor, setLiteAddColor] = useState('');
  const [liteAddIsNew, setLiteAddIsNew] = useState(true);
  const [liteDeletingItem, setLiteDeletingItem] = useState(null);

  useEffect(() => {
    setCancelToastVisible(true);
    setCancelToastFading(true);
    const raf = requestAnimationFrame(() => setCancelToastFading(false));
    const fadeTimer = setTimeout(() => setCancelToastFading(true), 5000);
    const hideTimer = setTimeout(() => setCancelToastVisible(false), 5500);
    return () => { cancelAnimationFrame(raf); clearTimeout(fadeTimer); clearTimeout(hideTimer); };
  }, [activeTab]);

  const sheetRange = data && data[0] ? data[0] : null;
  const rows = sheetRange && Array.isArray(sheetRange.data) ? sheetRange.data : [];
  const canEdit = typeof updateItem === 'function';
  const canInsert = typeof insertItem === 'function';
  const canDelete = typeof deleteItem === 'function';

  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [isCompactMode, setIsCompactMode] = useState(() => {
    try { return localStorage.getItem(P + 'compact') === 'true'; } catch { return false; }
  });
  useEffect(() => { try { localStorage.setItem(P + 'compact', String(isCompactMode)); } catch {} }, [isCompactMode]);

  const [favoriteIds, setFavoriteIds] = useState(() => {
    try { const s = localStorage.getItem(P + 'favorites_v1'); return s ? JSON.parse(s) : []; } catch { return []; }
  });
  useEffect(() => { try { localStorage.setItem(P + 'favorites_v1', JSON.stringify(favoriteIds)); } catch {} }, [favoriteIds]);

  const [usageCounts, setUsageCounts] = useState(() => {
    try { const s = localStorage.getItem(P + 'usage_v1'); return s ? JSON.parse(s) : {}; } catch { return {}; }
  });
  useEffect(() => { try { localStorage.setItem(P + 'usage_v1', JSON.stringify(usageCounts)); } catch {} }, [usageCounts]);

  const [gridCols, setGridCols] = useState(() => {
    try { const s = Number(localStorage.getItem(P + 'grid_cols')); if ([7, 8, 9].includes(s)) return s; } catch {}
    return 8;
  });
  const handleChangeGridCols = (cols) => {
    if (![7, 8, 9].includes(cols)) return;
    setGridCols(cols);
    try { localStorage.setItem(P + 'grid_cols', String(cols)); } catch {}
  };

  const [isSortMode, setIsSortMode] = useState(false);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [selectedBulkIds, setSelectedBulkIds] = useState([]);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [bulkColorAction, setBulkColorAction] = useState('keep');
  const [bulkTagAction, setBulkTagAction] = useState('keep');
  const [bulkTagValue, setBulkTagValue] = useState('');
  const [draggedItemId, setDraggedItemId] = useState(null);
  const [dragOverItemId, setDragOverItemId] = useState(null);

  useEffect(() => { if (!isAdminUnlocked) setIsBulkMode(false); }, [isAdminUnlocked]);
  useEffect(() => { setIsBulkMode(false); setSelectedBulkIds([]); setIsBulkModalOpen(false); }, [activeTab]);
  useEffect(() => { if (!isBulkMode) setSelectedBulkIds([]); }, [isBulkMode]);

  useEffect(() => {
    let keyBuffer = [];
    const target = ['KeyA', 'KeyD', 'KeyM', 'KeyI', 'KeyN'];
    const handleKeyDown = (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      keyBuffer = [...keyBuffer, e.code].slice(-5);
      if (keyBuffer.length === 5 && keyBuffer.every((code, idx) => code === target[idx])) {
        if (canEdit) {
          setIsAdminUnlocked((prev) => { if (prev) { setIsSortMode(false); setIsBulkMode(false); } return !prev; });
        }
        keyBuffer = [];
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canEdit]);

  const {
    items,
    blocks,
    metaMap,
    metaRowIndex,
    headerInfoText,
    infoRowIndex,
    tagColorsMap,
    tagColorsRowIndex,
    cancelReasons,
    cancelRowIndex,
    nonresTemplates,
    nonresRowIndex,
    liteTemplates,
    liteRowIndex,
    statsData,
    statsRowIndex,
    tourResetAt,
    tourResetRowIndex,
    suggestionsList,
    suggestionsRowIndex,
  } = useMemo(() => {
    const parsed = [];
    const blockList = [];
    let foundMetaMap = {};
    let foundMetaRowIndex = null;
    let foundHeaderInfo = DEFAULT_HEADER_INFO;
    let foundInfoRowIndex = null;
    let foundTagColorsMap = {};
    let foundTagColorsRowIndex = null;
    let foundCancelReasons = DEFAULT_CANCEL_REASONS;
    let foundCancelRowIndex = null;
    let foundNonresTemplates = DEFAULT_NONRES_TEMPLATES.map((t) => ({
      ...t,
      title: normalizeText(t.title),
      body: normalizeText(t.body),
      newCreatedAt: null,
      isNew: false,
    }));
    let foundNonresRowIndex = null;
    let foundLiteTemplates = DEFAULT_LITE_TEMPLATES.map((t) => ({ ...t, title: normalizeText(t.title), body: normalizeText(t.body), newCreatedAt: null, isNew: false }));
    let foundLiteRowIndex = null;
    let foundStatsData = { copies: {}, dailyVisitors: {} };
    let foundStatsRowIndex = null;
    let foundTourResetAt = 0;
    let foundTourResetRowIndex = null;
    let foundSuggestions = [];
    let foundSuggestionsRowIndex = null;

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (!r || !Array.isArray(r.row) || typeof r.row[0] !== 'string') continue;
      const cell = r.row[0];
      if (cell.startsWith(META_PREFIX)) {
        foundMetaRowIndex = r.index_;
        try {
          foundMetaMap = JSON.parse(cell.slice(META_PREFIX.length)) || {};
        } catch {
          foundMetaMap = {};
        }
      } else if (cell.startsWith(INFO_PREFIX)) {
        foundInfoRowIndex = r.index_;
        const rawInfo = cell.slice(INFO_PREFIX.length);
        if (rawInfo.trim()) foundHeaderInfo = rawInfo;
      } else if (cell.startsWith(TAG_COLORS_PREFIX)) {
        foundTagColorsRowIndex = r.index_;
        try {
          foundTagColorsMap = JSON.parse(cell.slice(TAG_COLORS_PREFIX.length)) || {};
        } catch {
          foundTagColorsMap = {};
        }
      } else if (cell.startsWith(CANCEL_PREFIX)) {
        foundCancelRowIndex = r.index_;
        try {
          const parsedCancel = JSON.parse(cell.slice(CANCEL_PREFIX.length));
          if (Array.isArray(parsedCancel)) {
            foundCancelReasons = parsedCancel;
          }
        } catch {
          foundCancelReasons = DEFAULT_CANCEL_REASONS;
        }
      } else if (cell.startsWith(SUGGESTIONS_PREFIX)) {
        foundSuggestionsRowIndex = r.index_;
        try { const arr = JSON.parse(cell.slice(SUGGESTIONS_PREFIX.length)); if (Array.isArray(arr)) foundSuggestions = arr; } catch {}
      } else if (cell.startsWith(TOUR_RESET_PREFIX)) {
        foundTourResetRowIndex = r.index_;
        foundTourResetAt = Number(cell.slice(TOUR_RESET_PREFIX.length)) || 0;
      } else if (cell.startsWith(STATS_PREFIX)) {
        foundStatsRowIndex = r.index_;
        try { const p = JSON.parse(cell.slice(STATS_PREFIX.length)); foundStatsData = { copies: p.copies || {}, dailyVisitors: p.dailyVisitors || {} }; } catch {}
      } else if (cell.startsWith(LITE_PREFIX)) {
        foundLiteRowIndex = r.index_;
        try {
          const parsedLite = JSON.parse(cell.slice(LITE_PREFIX.length));
          if (Array.isArray(parsedLite)) {
            foundLiteTemplates = parsedLite.map((t) => {
              const newCreatedAt = typeof t.newCreatedAt === 'number' ? t.newCreatedAt : null;
              const isNew = newCreatedAt !== null && Date.now() - newCreatedAt < NEW_BADGE_DURATION_MS;
              return { ...t, title: normalizeText(t.title || ''), body: normalizeText(t.body || ''), tag: typeof t.tag === 'string' ? t.tag : '', color: typeof t.color === 'string' ? t.color : '', newCreatedAt, isNew };
            });
          }
        } catch {}
      } else if (cell.startsWith(NONRES_PREFIX)) {
        foundNonresRowIndex = r.index_;
        try {
          const parsedNonres = JSON.parse(cell.slice(NONRES_PREFIX.length));
          if (Array.isArray(parsedNonres)) {
            foundNonresTemplates = parsedNonres.map((t) => {
              const newCreatedAt = typeof t.newCreatedAt === 'number' ? t.newCreatedAt : null;
              const isNew = newCreatedAt !== null && Date.now() - newCreatedAt < NEW_BADGE_DURATION_MS;
              return {
                ...t,
                title: normalizeText(t.title || ''),
                body: normalizeText(t.body || ''),
                tag: typeof t.tag === 'string' ? t.tag : '',
                color: typeof t.color === 'string' ? t.color : '',
                newCreatedAt,
                isNew,
              };
            });
          }
        } catch {
          // keep default
        }
      }
    }

    const countNonEmptyCells = (rowArr) =>
      rowArr.filter((cell) => typeof cell === 'string' && cell.trim().length > 0).length;

    for (let i = 0; i < rows.length - 1; i++) {
      const headerRowObj = rows[i];
      const bodyRowObj = rows[i + 1];
      if (!headerRowObj || !bodyRowObj) continue;

      const hRow = Array.isArray(headerRowObj.row) ? headerRowObj.row : [];
      const bRow = Array.isArray(bodyRowObj.row) ? bodyRowObj.row : [];

      const isSysCell = (v) => typeof v === 'string' && (
        v.startsWith(META_PREFIX) || v.startsWith(INFO_PREFIX) || v.startsWith(TAG_COLORS_PREFIX) ||
        v.startsWith(CANCEL_PREFIX) || v.startsWith(NONRES_PREFIX) || v.startsWith(LITE_PREFIX) ||
        v.startsWith(STATS_PREFIX) || v.startsWith(TOUR_RESET_PREFIX) || v.startsWith(SUGGESTIONS_PREFIX)
      );
      if (isSysCell(hRow[0]) || isSysCell(bRow[0])) {
        continue;
      }

      const headerCount = countNonEmptyCells(hRow);
      const bodyCount = countNonEmptyCells(bRow);

      // Пропуск строк-подзаголовков разделов и одиночных технических ссылок
      if (headerCount >= 1 && headerCount <= 2 && bodyCount > headerCount) {
        continue;
      }
      if (headerCount === 1 && typeof hRow[0] === 'string' && /^https?:\/\//i.test(hRow[0].trim())) {
        continue;
      }

      if (headerCount > 0 && bodyCount > 0) {
        const blockId = `block-${headerRowObj.index_}`;
        const blockLabel = `Блок ${blockList.length + 1}`;
        let blockCount = 0;

        for (let col = 0; col < hRow.length; col++) {
          const rawTitle = hRow[col];
          const rawBody = bRow[col];
          if (typeof rawTitle === 'string' && rawTitle.trim() && typeof rawBody === 'string' && rawBody.trim()) {
            const cleanTitle = rawTitle.trim();
            const isPinned = cleanTitle.includes('📌');
            const itemId = `${headerRowObj.index_}-${col}`;
            const itemMeta = foundMetaMap[itemId] || {};
            const newCreatedAt = typeof itemMeta.newCreatedAt === 'number' ? itemMeta.newCreatedAt : null;
            const isNew = newCreatedAt !== null && Date.now() - newCreatedAt < NEW_BADGE_DURATION_MS;

            parsed.push({
              id: itemId,
              headerRowIndex: headerRowObj.index_,
              bodyRowIndex: bodyRowObj.index_,
              colIndex: col,
              blockId,
              blockLabel,
              title: normalizeText(cleanTitle),
              body: normalizeText(rawBody.trim()),
              isPinned,
              tag: typeof itemMeta.tag === 'string' ? itemMeta.tag : '',
              color: typeof itemMeta.color === 'string' ? itemMeta.color : '',
              newCreatedAt,
              isNew,
            });
            blockCount++;
          }
        }

        if (blockCount > 0) {
          blockList.push({ id: blockId, label: blockLabel, count: blockCount });
          i++;
        }
      }
    }

    return {
      items: parsed,
      blocks: blockList,
      metaMap: foundMetaMap,
      metaRowIndex: foundMetaRowIndex,
      headerInfoText: foundHeaderInfo,
      infoRowIndex: foundInfoRowIndex,
      tagColorsMap: foundTagColorsMap,
      tagColorsRowIndex: foundTagColorsRowIndex,
      cancelReasons: foundCancelReasons,
      cancelRowIndex: foundCancelRowIndex,
      nonresTemplates: foundNonresTemplates,
      nonresRowIndex: foundNonresRowIndex,
      liteTemplates: foundLiteTemplates,
      liteRowIndex: foundLiteRowIndex,
      statsData: foundStatsData,
      statsRowIndex: foundStatsRowIndex,
      tourResetAt: foundTourResetAt,
      tourResetRowIndex: foundTourResetRowIndex,
      suggestionsList: foundSuggestions,
      suggestionsRowIndex: foundSuggestionsRowIndex,
    };
  }, [rows]);

  const { onboardingItems, onboardingResetAt } = useMemo(() => {
    try {
      if (headerInfoText && headerInfoText.startsWith("{")) {
        const parsed = JSON.parse(headerInfoText);
        if (Array.isArray(parsed.items)) {
          return { onboardingItems: parsed.items, onboardingResetAt: Number(parsed.resetAt) || 0 };
        }
        const migrated = DEFAULT_ONBOARDING_ITEMS.map((it) => ({
          ...it,
          text: typeof parsed[it.id] === "string" ? parsed[it.id] : it.text
        }));
        return { onboardingItems: migrated, onboardingResetAt: Number(parsed.resetAt) || 0 };
      }
    } catch {}
    return { onboardingItems: DEFAULT_ONBOARDING_ITEMS, onboardingResetAt: 0 };
  }, [headerInfoText]);

  const finishTabsTour = () => {
    setShowTabsTour(false);
    try { localStorage.setItem(P + "tabs_tour_seen_v1", String(Date.now())); } catch {}
  };

  useEffect(() => {
    if (showTabsTour && activeTab !== "templates") {
      finishTabsTour();
    }
  }, [activeTab, showTabsTour]);

  const persistSuggestions = (nextList) => {
    if (!sheetRange) return;
    const payload = SUGGESTIONS_PREFIX + JSON.stringify(nextList);
    if (suggestionsRowIndex !== null && updateItem) updateItem(sheetRange.index_, suggestionsRowIndex, [payload]);
    else if (insertItem) insertItem(sheetRange.index_, undefined, [payload]);
  };
  const handleSubmitSuggestion = (e) => {
    e.preventDefault();
    const cleanText = suggestText.trim();
    if (!cleanText) return;
    const entry = { id: "sug-" + Date.now(), subject: suggestSubject.trim(), author: suggestAuthor.trim(), text: cleanText, createdAt: Date.now(), read: false };
    persistSuggestions([entry, ...suggestionsList]);
    setSuggestSubject(''); setSuggestText(''); setSuggestAuthor('');
    setIsSuggestOpen(false);
    setSuggestSentToast(true);
    setTimeout(() => setSuggestSentToast(false), 3500);
  };
  const unreadSuggestionsCount = suggestionsList.filter((s) => !s.read).length;

  const handleResetTabsTourAll = () => {
    try { localStorage.setItem(P + "tabs_tour_seen_v1", String(Date.now())); } catch {}
    if (sheetRange) {
      const now = Date.now();
      const payload = TOUR_RESET_PREFIX + String(now);
      if (tourResetRowIndex !== null && updateItem) updateItem(sheetRange.index_, tourResetRowIndex, [payload]);
      else if (insertItem) insertItem(sheetRange.index_, undefined, [payload]);
    }
    setTourResetNotice(true);
    setTimeout(() => setTourResetNotice(false), 3000);
  };

  useEffect(() => {
    if (!rows || rows.length === 0) {
      try {
        if (!localStorage.getItem(P + "tabs_tour_seen_v1")) {
          setShowTabsTour(true);
          return;
        }
        if (!localStorage.getItem(P + "onboarding_seen_v1")) {
          setOnboardingSecondsLeft(15);
          setShowOnboarding(true);
        }
      } catch {}
      return;
    }
    try {
      const tourSeenAt = Number(localStorage.getItem(P + "tabs_tour_seen_v1")) || 0;
      if (!tourBootCheckedRef.current) {
        tourBootCheckedRef.current = true;
        if (!isAdminUnlocked && (!tourSeenAt || tourResetAt > tourSeenAt)) {
          setShowTabsTour(true);
          return;
        }
      }
      if (showTabsTour) return;
      const seenAt = Number(localStorage.getItem(P + "onboarding_seen_v1")) || 0;
      const isExpired = !seenAt || (Date.now() - seenAt >= 604800000);
      const isResetByAdmin = onboardingResetAt > seenAt;
      if (isExpired || isResetByAdmin) {
        setOnboardingSecondsLeft(15);
        setShowOnboarding(true);
      }
    } catch {}
  }, [rows, tourResetAt, onboardingResetAt, showTabsTour]);

  const flushStatsToSheet = () => {
    if (!sheetRange) return;
    const pending = pendingStatsRef.current;
    const hasCopies = Object.keys(pending.copies).length > 0;
    if (!hasCopies && pending.visitLogged) return;
    const nextCopies = { ...(statsData.copies || {}) };
    Object.entries(pending.copies).forEach(([id, cnt]) => { nextCopies[id] = (Number(nextCopies[id]) || 0) + cnt; });
    const nextDaily = { ...(statsData.dailyVisitors || {}) };
    if (!pending.visitLogged) {
      let vid = "";
      try {
        vid = localStorage.getItem(P + "visitor_id") || ("u_" + Math.random().toString(36).slice(2, 10));
        localStorage.setItem(P + "visitor_id", vid);
      } catch { vid = "anon"; }
      const today = new Date().toISOString().slice(0, 10);
      const list = Array.isArray(nextDaily[today]) ? [...nextDaily[today]] : [];
      if (!list.includes(vid)) list.push(vid);
      nextDaily[today] = list;
    }
    const cutoff = new Date(Date.now() - 45 * 86400000).toISOString().slice(0, 10);
    Object.keys(nextDaily).forEach((d) => { if (d < cutoff) delete nextDaily[d]; });
    pendingStatsRef.current = { copies: {}, visitLogged: true };
    const payload = STATS_PREFIX + JSON.stringify({ copies: nextCopies, dailyVisitors: nextDaily });
    if (statsRowIndex !== null && updateItem) updateItem(sheetRange.index_, statsRowIndex, [payload]);
    else if (insertItem) insertItem(sheetRange.index_, undefined, [payload]);
  };

  useEffect(() => {
    if (!rows || rows.length === 0) return;
    const t1 = setTimeout(flushStatsToSheet, 4000);
    const iv = setInterval(flushStatsToSheet, 180 * 60 * 1000);
    const onVis = () => { if (document.hidden) flushStatsToSheet(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { clearTimeout(t1); clearInterval(iv); document.removeEventListener("visibilitychange", onVis); };
  }, [rows, statsRowIndex]);

  const handleSaveOnboardingItems = (e) => {
    e.preventDefault(); if (!sheetRange) return;
    const cleanItems = onboardingDraftList.filter((it) => it.title.trim() || it.text.trim());
    const effectiveReset = Math.max(onboardingResetAt, pendingResetAt);
    const payload = INFO_PREFIX + JSON.stringify({ items: cleanItems, resetAt: effectiveReset });
    if (infoRowIndex !== null && updateItem) updateItem(sheetRange.index_, infoRowIndex, [payload]);
    else if (insertItem) insertItem(sheetRange.index_, undefined, [payload]);
    setIsEditingOnboarding(false);
  };

  const handleResetOnboardingCacheAll = () => {
    if (!sheetRange) return;
    const current = isEditingOnboarding ? onboardingDraftList : onboardingItems;
    const now = Date.now();
    setPendingResetAt(now);
    const payload = INFO_PREFIX + JSON.stringify({ items: current, resetAt: now });
    if (infoRowIndex !== null && updateItem) updateItem(sheetRange.index_, infoRowIndex, [payload]);
    else if (insertItem) insertItem(sheetRange.index_, undefined, [payload]);
    setOnboardingCacheNotice(true);
    setTimeout(() => setOnboardingCacheNotice(false), 3000);
  };


  const availableTags = useMemo(() => {
    const counts = new Map();
    items.forEach((item) => {
      if (!item.tag) return;
      const tags = item.tag
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      tags.forEach((t) => {
        counts.set(t, (counts.get(t) || 0) + 1);
      });
    });
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [items]);

  const favoriteTemplateCount = useMemo(() => {
    const favSet = new Set(favoriteIds);
    return items.filter((item) => favSet.has(item.id)).length;
  }, [items, favoriteIds]);

  useEffect(() => {
    if (selectedTag === '__FAVORITES__' && favoriteTemplateCount === 0) {
      setSelectedTag('ALL');
    }
  }, [selectedTag, favoriteTemplateCount]);

  const frequentTemplateIds = useMemo(() => {
    const favSet = new Set(favoriteIds);
    return items
      .filter((item) => !item.isNew && !favSet.has(item.id) && (usageCounts[item.id] || 0) >= 2)
      .sort((a, b) => (usageCounts[b.id] || 0) - (usageCounts[a.id] || 0))
      .slice(0, 7)
      .map((item) => item.id);
  }, [items, favoriteIds, usageCounts]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const favSet = new Set(favoriteIds);
    const freqSet = new Set(frequentTemplateIds);

    const matched = items.filter((item) => {
      if (selectedTag === '__FAVORITES__') {
        if (!favSet.has(item.id)) return false;
      } else if (selectedTag !== 'ALL') {
        const itemTags = item.tag ? item.tag.split(',').map((t) => t.trim()).filter(Boolean) : [];
        if (!itemTags.includes(selectedTag)) return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        (item.tag && item.tag.toLowerCase().includes(q))
      );
    });

    const savedOrder = Array.isArray(metaMap.__order) ? metaMap.__order : null;
    const orderIndexMap = savedOrder
      ? new Map(savedOrder.map((id, idx) => [id, idx]))
      : null;

    const usePrioritySort = selectedTag === 'ALL' && !q;

    return matched.sort((a, b) => {
      if (a.isNew && b.isNew) {
        return (b.newCreatedAt || 0) - (a.newCreatedAt || 0);
      }
      if (a.isNew) return -1;
      if (b.isNew) return 1;

      if (usePrioritySort) {
        const aFav = favSet.has(a.id);
        const bFav = favSet.has(b.id);
        if (aFav !== bFav) return aFav ? -1 : 1;

        const aFreq = freqSet.has(a.id);
        const bFreq = freqSet.has(b.id);
        if (aFreq !== bFreq) return aFreq ? -1 : 1;
        if (aFreq && bFreq) {
          const diff = (usageCounts[b.id] || 0) - (usageCounts[a.id] || 0);
          if (diff !== 0) return diff;
        }
      }

      if (orderIndexMap) {
        const idxA = orderIndexMap.has(a.id) ? orderIndexMap.get(a.id) : Number.MAX_SAFE_INTEGER;
        const idxB = orderIndexMap.has(b.id) ? orderIndexMap.get(b.id) : Number.MAX_SAFE_INTEGER;
        if (idxA !== idxB) return idxA - idxB;
      }
      return 0;
    });
  }, [items, searchQuery, selectedTag, metaMap, favoriteIds, frequentTemplateIds, usageCounts]);


  const handleDropTemplate = (targetId) => {
    if (!draggedItemId || draggedItemId === targetId || !sheetRange) return;
    const savedOrder = Array.isArray(metaMap.__order) ? metaMap.__order : items.map((it) => it.id);
    const currentOrder = [...savedOrder];
    items.forEach((it) => {
      if (!currentOrder.includes(it.id)) currentOrder.push(it.id);
    });
    const fromIdx = currentOrder.indexOf(draggedItemId);
    const toIdx = currentOrder.indexOf(targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    const nextOrder = [...currentOrder];
    const temp = nextOrder[fromIdx];
    nextOrder[fromIdx] = nextOrder[toIdx];
    nextOrder[toIdx] = temp;

    const nextMetaMap = { ...metaMap, __order: nextOrder };
    const serializedMeta = META_PREFIX + JSON.stringify(nextMetaMap);
    if (metaRowIndex !== null && updateItem) {
      updateItem(sheetRange.index_, metaRowIndex, [serializedMeta]);
    } else if (insertItem) {
      insertItem(sheetRange.index_, undefined, [serializedMeta]);
    }
    setDraggedItemId(null);
    setDragOverItemId(null);
  };

  const handleDropNonres = (targetId) => {
    if (!draggedItemId || draggedItemId === targetId) return;
    const fromIdx = nonresTemplates.findIndex((t) => t.id === draggedItemId);
    const toIdx = nonresTemplates.findIndex((t) => t.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    const nextList = [...nonresTemplates];
    const temp = nextList[fromIdx];
    nextList[fromIdx] = nextList[toIdx];
    nextList[toIdx] = temp;
    persistNonresTemplates(nextList);
    setDraggedItemId(null);
    setDragOverItemId(null);
  };

  const handleDropCancel = (targetId, category) => {
    if (!draggedItemId || draggedItemId === targetId) return;
    const fromIdx = cancelReasons.findIndex((r) => r.id === draggedItemId);
    const toIdx = cancelReasons.findIndex((r) => r.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    if (cancelReasons[fromIdx].category !== category || cancelReasons[toIdx].category !== category) return;
    const nextList = [...cancelReasons];
    const temp = nextList[fromIdx];
    nextList[fromIdx] = nextList[toIdx];
    nextList[toIdx] = temp;
    persistCancelReasons(nextList);
    setDraggedItemId(null);
    setDragOverItemId(null);
  };

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const formatTextForCopy = (text) => {
    return text;
  };

  const handleCopy = (item) => {
    const textToCopy = formatTextForCopy(item.body);
    let copied = false;
    try {
      const textarea = document.createElement('textarea');
      textarea.value = textToCopy;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand('copy');
      document.body.removeChild(textarea);
    } catch {
      copied = false;
    }

    if (copied) {
      setUsageCounts((prev) => ({
        ...prev,
        [item.id]: (prev[item.id] || 0) + 1,
      }));
      pendingStatsRef.current.copies[item.id] = (pendingStatsRef.current.copies[item.id] || 0) + 1;
      setCopiedId(item.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1800);
    } else {
      setCopyFallbackText(textToCopy);
      setTimeout(() => {
        if (fallbackRef.current) {
          fallbackRef.current.focus();
          fallbackRef.current.select();
        }
      }, 50);
    }
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setEditTitle(item.title);
    setEditBody(item.body);
    setEditTag(item.tag || '');
    setEditColor(item.color || '');
    setEditIsNew(Boolean(item.isNew));
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingItem || !updateItem || !sheetRange) return;

    const origH = rows.find((r) => r && r.index_ === editingItem.headerRowIndex);
    const headerUpdate = origH && Array.isArray(origH.row) ? [...origH.row] : [];
    headerUpdate[editingItem.colIndex] = editTitle.trim();
    updateItem(sheetRange.index_, editingItem.headerRowIndex, headerUpdate);

    const origB = rows.find((r) => r && r.index_ === editingItem.bodyRowIndex);
    const bodyUpdate = origB && Array.isArray(origB.row) ? [...origB.row] : [];
    bodyUpdate[editingItem.colIndex] = editBody.trim();
    setTimeout(() => updateItem(sheetRange.index_, editingItem.bodyRowIndex, bodyUpdate), 1100);

    const nextMetaMap = { ...metaMap };
    const cleanTag = editTag.trim();
    const existingNewCreatedAt = editIsNew ? (editingItem.isNew && editingItem.newCreatedAt ? editingItem.newCreatedAt : Date.now()) : null;

    if (cleanTag || editColor || existingNewCreatedAt) {
      const updatedMeta = { tag: cleanTag, color: editColor };
      if (existingNewCreatedAt) {
        updatedMeta.newCreatedAt = existingNewCreatedAt;
      }
      nextMetaMap[editingItem.id] = updatedMeta;
    } else {
      delete nextMetaMap[editingItem.id];
    }

    const serializedMeta = META_PREFIX + JSON.stringify(nextMetaMap);
    setTimeout(() => {
      if (metaRowIndex !== null) {
        updateItem(sheetRange.index_, metaRowIndex, [serializedMeta]);
      } else if (insertItem) {
        insertItem(sheetRange.index_, undefined, [serializedMeta]);
      }
    }, 2200);

    setEditingItem(null);
  };

  const handleCreateTemplate = (e) => {
    e.preventDefault();
    if (!insertItem || !sheetRange || isCreatingTemplate) return;
    const titleVal = addTitle.trim();
    const bodyVal = addBody.trim();
    if (!titleVal || !bodyVal) return;

    setIsCreatingTemplate(true);
    const nextHeaderIndex = rows.length > 0 ? rows[rows.length - 1].index_ + 1 : 0;
    const newItemId = nextHeaderIndex + "-0";
    const cleanTag = addTag.trim();
    const savedColor = addColor;
    const savedIsNew = addIsNew;

    insertItem(sheetRange.index_, undefined, [titleVal]);

    setTimeout(() => {
      insertItem(sheetRange.index_, undefined, [bodyVal]);
    }, 1200);

    setTimeout(() => {
      const nextMetaMap = { ...metaMap };
      if (cleanTag || savedColor || savedIsNew) {
        const newMeta = { tag: cleanTag, color: savedColor };
        if (savedIsNew) newMeta.newCreatedAt = Date.now();
        nextMetaMap[newItemId] = newMeta;
      } else {
        delete nextMetaMap[newItemId];
      }
      const serializedMeta = META_PREFIX + JSON.stringify(nextMetaMap);
      if (metaRowIndex !== null && updateItem) {
        updateItem(sheetRange.index_, metaRowIndex, [serializedMeta]);
      } else {
        insertItem(sheetRange.index_, undefined, [serializedMeta]);
      }
      setAddTitle('');
      setAddBody('');
      setAddTag('');
      setAddColor('');
      setAddIsNew(true);
      setIsCreatingTemplate(false);
      setIsAddOpen(false);
    }, 2400);
  };

  const handleConfirmDelete = () => {
    if (!deletingItem || !sheetRange) return;

    const siblingsInBlock = items.filter((it) => it.blockId === deletingItem.blockId);

    if (siblingsInBlock.length <= 1 && deleteItem) {
      deleteItem(sheetRange.index_, deletingItem.bodyRowIndex);
      deleteItem(sheetRange.index_, deletingItem.headerRowIndex);
    } else if (updateItem) {
      const origH = rows.find((r) => r && r.index_ === deletingItem.headerRowIndex);
      const headerClear = origH && Array.isArray(origH.row) ? [...origH.row] : [];
      headerClear[deletingItem.colIndex] = '';
      updateItem(sheetRange.index_, deletingItem.headerRowIndex, headerClear);

      const origB = rows.find((r) => r && r.index_ === deletingItem.bodyRowIndex);
      const bodyClear = origB && Array.isArray(origB.row) ? [...origB.row] : [];
      bodyClear[deletingItem.colIndex] = '';
      setTimeout(() => updateItem(sheetRange.index_, deletingItem.bodyRowIndex, bodyClear), 1100);
    }

    if (editingItem && editingItem.id === deletingItem.id) {
      setEditingItem(null);
    }
    setDeletingItem(null);
  };

  const handleSetTagColor = (tagName, colorId) => {
    if (!sheetRange || !tagName) return;
    const nextMap = { ...tagColorsMap };
    if (colorId) {
      nextMap[tagName] = colorId;
    } else {
      delete nextMap[tagName];
    }
    const payload = TAG_COLORS_PREFIX + JSON.stringify(nextMap);
    if (tagColorsRowIndex !== null && updateItem) {
      updateItem(sheetRange.index_, tagColorsRowIndex, [payload]);
    } else if (insertItem) {
      insertItem(sheetRange.index_, undefined, [payload]);
    }
  };

  const cancelAvailableTags = useMemo(() => {
    const counts = new Map();
    cancelReasons.forEach((item) => {
      if (!item.tag) return;
      item.tag
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [cancelReasons]);

  const filteredCancelReasons = useMemo(() => {
    const q = cancelSearchQuery.trim().toLowerCase();
    return cancelReasons.filter((item) => {
      if (cancelSelectedTag !== 'ALL') {
        const tags = item.tag ? item.tag.split(',').map((t) => t.trim()).filter(Boolean) : [];
        if (!tags.includes(cancelSelectedTag)) return false;
      }
      if (!q) return true;
      return item.text.toLowerCase().includes(q) || (item.tag && item.tag.toLowerCase().includes(q));
    });
  }, [cancelReasons, cancelSearchQuery, cancelSelectedTag]);

  const passportCancelReasons = useMemo(
    () => filteredCancelReasons.filter((r) => r.category === 'passport'),
    [filteredCancelReasons]
  );

  const additionalCancelReasons = useMemo(
    () => filteredCancelReasons.filter((r) => r.category === 'additional'),
    [filteredCancelReasons]
  );

  const handleCopyCancel = (item) => {
    let copied = false;
    try {
      const textarea = document.createElement('textarea');
      textarea.value = item.text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand('copy');
      document.body.removeChild(textarea);
    } catch {
      copied = false;
    }
    if (copied) {
      setCancelCopiedId(item.id);
      setTimeout(() => {
        setCancelCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1800);
    } else {
      setCopyFallbackText(item.text);
      setTimeout(() => {
        if (fallbackRef.current) {
          fallbackRef.current.focus();
          fallbackRef.current.select();
        }
      }, 50);
    }
  };

  const persistCancelReasons = (nextList) => {
    if (!sheetRange) return;
    const payload = CANCEL_PREFIX + JSON.stringify(nextList);
    if (cancelRowIndex !== null && updateItem) {
      updateItem(sheetRange.index_, cancelRowIndex, [payload]);
    } else if (insertItem) {
      insertItem(sheetRange.index_, undefined, [payload]);
    }
  };

  const handleSaveCancelModal = (e) => {
    e.preventDefault();
    const cleanText = cancelModalText.trim();
    if (!cleanText) return;
    const cleanTag = cancelModalTag.trim();

    if (isCancelAddMode) {
      const newItem = {
        id: `c-${Date.now()}`,
        category: cancelModalCategory,
        text: cleanText,
        tag: cleanTag,
      };
      persistCancelReasons([...cancelReasons, newItem]);
    } else if (cancelModalItem) {
      const nextList = cancelReasons.map((r) =>
        r.id === cancelModalItem.id
          ? { ...r, category: cancelModalCategory, text: cleanText, tag: cleanTag }
          : r
      );
      persistCancelReasons(nextList);
    }
    setCancelModalItem(null);
    setIsCancelAddMode(false);
  };

  const handleConfirmDeleteCancel = () => {
    if (!cancelDeletingItem) return;
    const nextList = cancelReasons.filter((r) => r.id !== cancelDeletingItem.id);
    persistCancelReasons(nextList);
    setCancelDeletingItem(null);
    setCancelModalItem(null);
  };

  const nonresAvailableTags = useMemo(() => {
    const counts = new Map();
    nonresTemplates.forEach((item) => {
      if (!item.tag) return;
      item.tag
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [nonresTemplates]);

  const favoriteNonresCount = useMemo(() => {
    const favSet = new Set(favoriteIds);
    return nonresTemplates.filter((item) => favSet.has(item.id)).length;
  }, [nonresTemplates, favoriteIds]);

  useEffect(() => {
    if (nonresSelectedTag === '__FAVORITES__' && favoriteNonresCount === 0) {
      setNonresSelectedTag('ALL');
    }
  }, [nonresSelectedTag, favoriteNonresCount]);

  const frequentNonresIds = useMemo(() => {
    const favSet = new Set(favoriteIds);
    return nonresTemplates
      .filter((item) => !item.isNew && !favSet.has(item.id) && (usageCounts[item.id] || 0) >= 2)
      .sort((a, b) => (usageCounts[b.id] || 0) - (usageCounts[a.id] || 0))
      .slice(0, 7)
      .map((item) => item.id);
  }, [nonresTemplates, favoriteIds, usageCounts]);

  const filteredNonresTemplates = useMemo(() => {
    const q = nonresSearchQuery.trim().toLowerCase();
    const favSet = new Set(favoriteIds);
    const freqSet = new Set(frequentNonresIds);

    const matched = nonresTemplates.filter((item) => {
      if (nonresSelectedTag === '__FAVORITES__') {
        if (!favSet.has(item.id)) return false;
      } else if (nonresSelectedTag !== 'ALL') {
        const itemTags = item.tag ? item.tag.split(',').map((t) => t.trim()).filter(Boolean) : [];
        if (!itemTags.includes(nonresSelectedTag)) return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        (item.tag && item.tag.toLowerCase().includes(q))
      );
    });

    const usePrioritySort = nonresSelectedTag === 'ALL' && !q;

    return matched.sort((a, b) => {
      if (a.isNew && b.isNew) return (b.newCreatedAt || 0) - (a.newCreatedAt || 0);
      if (a.isNew) return -1;
      if (b.isNew) return 1;

      if (usePrioritySort) {
        const aFav = favSet.has(a.id);
        const bFav = favSet.has(b.id);
        if (aFav !== bFav) return aFav ? -1 : 1;

        const aFreq = freqSet.has(a.id);
        const bFreq = freqSet.has(b.id);
        if (aFreq !== bFreq) return aFreq ? -1 : 1;
        if (aFreq && bFreq) {
          const diff = (usageCounts[b.id] || 0) - (usageCounts[a.id] || 0);
          if (diff !== 0) return diff;
        }
      }

      return 0;
    });
  }, [nonresTemplates, nonresSearchQuery, nonresSelectedTag, favoriteIds, frequentNonresIds, usageCounts]);

  const persistNonresTemplates = (nextList) => {
    if (!sheetRange) return;
    const sanitized = nextList.map(({ isNew, ...rest }) => rest);
    const payload = NONRES_PREFIX + JSON.stringify(sanitized);
    if (nonresRowIndex !== null && updateItem) {
      updateItem(sheetRange.index_, nonresRowIndex, [payload]);
    } else if (insertItem) {
      insertItem(sheetRange.index_, undefined, [payload]);
    }
  };

  const openNonresEdit = (item) => {
    setNonresEditingItem(item);
    setNonresEditTitle(item.title);
    setNonresEditBody(item.body);
    setNonresEditTag(item.tag || '');
    setNonresEditColor(item.color || '');
    setNonresEditIsNew(Boolean(item.isNew));
  };

  const handleSaveNonresEdit = (e) => {
    e.preventDefault();
    if (!nonresEditingItem) return;
    const nextList = nonresTemplates.map((t) =>
      t.id === nonresEditingItem.id
        ? {
            ...t,
            title: nonresEditTitle.trim(),
            body: nonresEditBody.trim(),
            tag: nonresEditTag.trim(),
            color: nonresEditColor,
            newCreatedAt: nonresEditIsNew ? (t.isNew && t.newCreatedAt ? t.newCreatedAt : Date.now()) : null,
          }
        : t
    );
    persistNonresTemplates(nextList);
    setNonresEditingItem(null);
  };

  const handleCreateNonresTemplate = (e) => {
    e.preventDefault();
    const titleVal = nonresAddTitle.trim();
    const bodyVal = nonresAddBody.trim();
    if (!titleVal || !bodyVal) return;
    const newItem = {
      id: `nr-${Date.now()}`,
      title: titleVal,
      body: bodyVal,
      tag: nonresAddTag.trim(),
      color: nonresAddColor,
      ...(nonresAddIsNew ? { newCreatedAt: Date.now() } : {}),
    };
    persistNonresTemplates([...nonresTemplates, newItem]);
    setNonresAddTitle('');
    setNonresAddBody('');
    setNonresAddTag('');
    setNonresAddColor('');
    setNonresAddIsNew(true);
    setIsNonresAddOpen(false);
  };

  const handleConfirmDeleteNonres = () => {
    if (!nonresDeletingItem) return;
    const nextList = nonresTemplates.filter((t) => t.id !== nonresDeletingItem.id);
    persistNonresTemplates(nextList);
    if (nonresEditingItem && nonresEditingItem.id === nonresDeletingItem.id) {
      setNonresEditingItem(null);
    }
    setNonresDeletingItem(null);
  };

    const persistLiteTemplates = (nextList) => {
    if (!sheetRange) return;
    const sanitized = nextList.map(({ isNew, ...rest }) => rest);
    const payload = LITE_PREFIX + JSON.stringify(sanitized);
    if (liteRowIndex !== null && updateItem) updateItem(sheetRange.index_, liteRowIndex, [payload]);
    else if (insertItem) insertItem(sheetRange.index_, undefined, [payload]);
  };
  const handleDropLite = (targetId) => {
    if (!draggedItemId || draggedItemId === targetId) return;
    const fromIdx = liteTemplates.findIndex((t) => t.id === draggedItemId);
    const toIdx = liteTemplates.findIndex((t) => t.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    const nextList = [...liteTemplates];
    [nextList[fromIdx], nextList[toIdx]] = [nextList[toIdx], nextList[fromIdx]];
    persistLiteTemplates(nextList);
    setDraggedItemId(null);
    setDragOverItemId(null);
  };
  const liteAvailableTags = useMemo(() => {
    const counts = new Map();
    liteTemplates.forEach((item) => {
      if (!item.tag) return;
      item.tag.split(',').map((t) => t.trim()).filter(Boolean).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [liteTemplates]);
  const favoriteLiteCount = useMemo(() => {
    const favSet = new Set(favoriteIds);
    return liteTemplates.filter((item) => favSet.has(item.id)).length;
  }, [liteTemplates, favoriteIds]);
  useEffect(() => {
    if (liteSelectedTag === '__FAVORITES__' && favoriteLiteCount === 0) setLiteSelectedTag('ALL');
  }, [liteSelectedTag, favoriteLiteCount]);
  const frequentLiteIds = useMemo(() => {
    const favSet = new Set(favoriteIds);
    return liteTemplates.filter((item) => !item.isNew && !favSet.has(item.id) && (usageCounts[item.id] || 0) >= 2).sort((a, b) => (usageCounts[b.id] || 0) - (usageCounts[a.id] || 0)).slice(0, 7).map((item) => item.id);
  }, [liteTemplates, favoriteIds, usageCounts]);
  const filteredLiteTemplates = useMemo(() => {
    const q = liteSearchQuery.trim().toLowerCase();
    const favSet = new Set(favoriteIds);
    const freqSet = new Set(frequentLiteIds);
    const matched = liteTemplates.filter((item) => {
      if (liteSelectedTag === '__FAVORITES__') {
        if (!favSet.has(item.id)) return false;
      } else if (liteSelectedTag !== 'ALL') {
        const itemTags = item.tag ? item.tag.split(',').map((t) => t.trim()).filter(Boolean) : [];
        if (!itemTags.includes(liteSelectedTag)) return false;
      }
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.body.toLowerCase().includes(q) || (item.tag && item.tag.toLowerCase().includes(q));
    });
    const usePrioritySort = liteSelectedTag === 'ALL' && !q;
    return matched.sort((a, b) => {
      if (a.isNew && b.isNew) return (b.newCreatedAt || 0) - (a.newCreatedAt || 0);
      if (a.isNew) return -1;
      if (b.isNew) return 1;
      if (usePrioritySort) {
        const aFav = favSet.has(a.id), bFav = favSet.has(b.id);
        if (aFav !== bFav) return aFav ? -1 : 1;
        const aFreq = freqSet.has(a.id), bFreq = freqSet.has(b.id);
        if (aFreq !== bFreq) return aFreq ? -1 : 1;
        if (aFreq && bFreq) {
          const diff = (usageCounts[b.id] || 0) - (usageCounts[a.id] || 0);
          if (diff !== 0) return diff;
        }
      }
      return 0;
    });
  }, [liteTemplates, liteSearchQuery, liteSelectedTag, favoriteIds, frequentLiteIds, usageCounts]);
  const openLiteEdit = (item) => {
    setLiteEditingItem(item); setLiteEditTitle(item.title); setLiteEditBody(item.body);
    setLiteEditTag(item.tag || ''); setLiteEditColor(item.color || ''); setLiteEditIsNew(Boolean(item.isNew));
  };
  const handleSaveLiteEdit = (e) => {
    e.preventDefault();
    if (!liteEditingItem) return;
    const nextList = liteTemplates.map((t) => t.id === liteEditingItem.id ? { ...t, title: liteEditTitle.trim(), body: liteEditBody.trim(), tag: liteEditTag.trim(), color: liteEditColor, newCreatedAt: liteEditIsNew ? (t.isNew && t.newCreatedAt ? t.newCreatedAt : Date.now()) : null } : t);
    persistLiteTemplates(nextList);
    setLiteEditingItem(null);
  };
  const handleCreateLiteTemplate = (e) => {
    e.preventDefault();
    const titleVal = liteAddTitle.trim(), bodyVal = liteAddBody.trim();
    if (!titleVal || !bodyVal) return;
    const newItem = { id: `lite-${Date.now()}`, title: titleVal, body: bodyVal, tag: liteAddTag.trim(), color: liteAddColor, ...(liteAddIsNew ? { newCreatedAt: Date.now() } : {}) };
    persistLiteTemplates([...liteTemplates, newItem]);
    setLiteAddTitle(''); setLiteAddBody(''); setLiteAddTag(''); setLiteAddColor(''); setLiteAddIsNew(true); setIsLiteAddOpen(false);
  };
  const handleConfirmDeleteLite = () => {
    if (!liteDeletingItem) return;
    persistLiteTemplates(liteTemplates.filter((t) => t.id !== liteDeletingItem.id));
    if (liteEditingItem && liteEditingItem.id === liteDeletingItem.id) setLiteEditingItem(null);
    setLiteDeletingItem(null);
  };

  const toggleBulkSelect = (id) => {
    setSelectedBulkIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkSelectAll = () => {
    if (activeTab === 'templates') {
      setSelectedBulkIds(filteredItems.map((it) => it.id));
    } else if (activeTab === 'nonresidents') {
      setSelectedBulkIds(filteredNonresTemplates.map((it) => it.id));
    } else if (activeTab === 'lite') {
      setSelectedBulkIds(filteredLiteTemplates.map((it) => it.id));
    }
  };

  const handleApplyBulkEdit = (e) => {
    e.preventDefault();
    if (selectedBulkIds.length === 0) return;

    const parsedInputTags = bulkTagValue
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    if (activeTab === 'templates' && sheetRange) {
      const nextMetaMap = { ...metaMap };
      selectedBulkIds.forEach((id) => {
        const existingMeta = nextMetaMap[id] || {};
        const nextMeta = { ...existingMeta };

        if (bulkColorAction === 'none') {
          nextMeta.color = '';
        } else if (bulkColorAction !== 'keep') {
          nextMeta.color = bulkColorAction;
        }

        if (bulkTagAction === 'clear') {
          nextMeta.tag = '';
        } else if (bulkTagAction === 'replace') {
          nextMeta.tag = parsedInputTags.join(', ');
        } else if (bulkTagAction === 'add') {
          const currentTags = typeof existingMeta.tag === 'string'
            ? existingMeta.tag.split(',').map((t) => t.trim()).filter(Boolean)
            : [];
          const merged = Array.from(new Set([...currentTags, ...parsedInputTags]));
          nextMeta.tag = merged.join(', ');
        }

        nextMetaMap[id] = nextMeta;
      });

      const serializedMeta = META_PREFIX + JSON.stringify(nextMetaMap);
      if (metaRowIndex !== null && updateItem) {
        updateItem(sheetRange.index_, metaRowIndex, [serializedMeta]);
      } else if (insertItem) {
        insertItem(sheetRange.index_, undefined, [serializedMeta]);
      }
    } else if (activeTab === 'nonresidents') {
      const selectedSet = new Set(selectedBulkIds);
      const nextList = nonresTemplates.map((t) => {
        if (!selectedSet.has(t.id)) return t;
        let nextColor = t.color || '';
        if (bulkColorAction === 'none') {
          nextColor = '';
        } else if (bulkColorAction !== 'keep') {
          nextColor = bulkColorAction;
        }

        let nextTag = t.tag || '';
        if (bulkTagAction === 'clear') {
          nextTag = '';
        } else if (bulkTagAction === 'replace') {
          nextTag = parsedInputTags.join(', ');
        } else if (bulkTagAction === 'add') {
          const currentTags = nextTag.split(',').map((item) => item.trim()).filter(Boolean);
          const merged = Array.from(new Set([...currentTags, ...parsedInputTags]));
          nextTag = merged.join(', ');
        }

        return {
          ...t,
          color: nextColor,
          tag: nextTag,
        };
      });
      persistNonresTemplates(nextList);
    } else if (activeTab === 'lite') {
      const selectedSet = new Set(selectedBulkIds);
      const nextList = liteTemplates.map((t) => {
        if (!selectedSet.has(t.id)) return t;
        let nextColor = t.color || '';
        if (bulkColorAction === 'none') nextColor = '';
        else if (bulkColorAction !== 'keep') nextColor = bulkColorAction;
        let nextTag = t.tag || '';
        if (bulkTagAction === 'clear') nextTag = '';
        else if (bulkTagAction === 'replace') nextTag = parsedInputTags.join(', ');
        else if (bulkTagAction === 'add') {
          const currentTags = nextTag.split(',').map((item) => item.trim()).filter(Boolean);
          nextTag = Array.from(new Set([...currentTags, ...parsedInputTags])).join(', ');
        }
        return { ...t, color: nextColor, tag: nextTag };
      });
      persistLiteTemplates(nextList);
    }

    setIsBulkModalOpen(false);
    setSelectedBulkIds([]);
  };

  const renderHighlighted = (text, query) => {
    if (query.trim().length < 2) return text;
    const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, idx) =>
      regex.test(part) ? (
        <mark
          key={idx}
          data-canvas-id={`highlight-${idx}`}
          className="rounded px-0.5 font-semibold"
          style={{ backgroundColor: '#FEF08A', color: '#0F172A' }}
        >
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div
      data-canvas-id="app-root"
      className="min-h-screen w-full px-3 pb-3 pt-0 sm:px-6"
      style={{
        backgroundColor: THEME.bg,
        color: THEME.fg,
        fontFamily: THEME.fontBody,
      }}
    >
<div data-canvas-id="main-container" className="mx-auto w-full max-w-[2480px]">
        <div
          data-canvas-id="sticky-top-wrapper"
          className={showTabsTour ? "relative pt-3 pb-1" : "sticky top-0 z-30 pt-3 pb-1"}
          style={{ backgroundColor: THEME.bg }}
        >
        <header
          data-canvas-id="header-bar"
          className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
        >
          <div data-canvas-id="header-title-group" className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div data-canvas-id="header-tabs-spotlight" className={showTabsTour ? "relative z-[70] inline-flex flex-wrap items-center gap-2 rounded-2xl border-2 p-1.5 -m-1.5" : "inline-flex flex-wrap items-center gap-2"} style={showTabsTour ? { backgroundColor: THEME.bg, borderColor: THEME.primary } : undefined}>
            <div
              data-canvas-id="templates-tab-toggle"
              className="inline-flex h-[46px] items-center gap-1 rounded-xl border p-1"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
              }}
            >
              <button
                type="button"
                data-canvas-id="tab-templates-btn"
                onClick={() => setActiveTab('templates')}
                className="inline-flex h-9 items-center justify-center rounded-lg px-3.5 text-sm font-bold transition-colors"
                style={{
                  backgroundColor: activeTab === 'templates' ? THEME.primary : 'transparent',
                  color: activeTab === 'templates' ? THEME.primaryFg : THEME.fg,
                }}
              >
                <span data-canvas-id="tab-templates-text">Шаблоны ответов</span>
              </button>

              <button
                type="button"
                data-canvas-id="tab-nonresidents-btn"
                onClick={() => setActiveTab('nonresidents')}
                title="Шаблоны для нерезидентов"
                className="relative inline-flex h-9 items-center justify-center gap-1 rounded-lg border px-2.5 transition-colors"
                style={{
                  backgroundColor: activeTab === 'nonresidents' ? THEME.primary : 'transparent',
                  borderColor: activeTab === 'nonresidents' ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)'),
                }}
              >
                {renderFlagSvg('kg')}
                {renderFlagSvg('uz')}
                {renderFlagSvg('tj')}
                {renderFlagSvg('kz')}
                {renderFlagSvg('az')}
              </button>

              {BRAND.hasLiteTab && (<button type="button" data-canvas-id="tab-lite-btn" onClick={() => setActiveTab('lite')} className="inline-flex h-9 items-center justify-center rounded-lg border px-3 text-sm font-bold transition-colors" style={{ backgroundColor: activeTab === 'lite' ? THEME.primary : 'transparent', borderColor: activeTab === 'lite' ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)'), color: activeTab === 'lite' ? THEME.primaryFg : THEME.fg }}><span data-canvas-id="tab-lite-text">Ykky-Lite</span></button>)}
            </div>

            <button
              type="button"
              data-canvas-id="tab-cancellations-btn"
              onClick={() => setActiveTab('cancellations')}
              className="inline-flex h-[46px] items-center justify-center rounded-xl border px-3.5 text-sm font-bold transition-colors"
              style={{
                backgroundColor: activeTab === 'cancellations' ? THEME.primary : THEME.card,
                borderColor: activeTab === 'cancellations' ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)'),
                color: activeTab === 'cancellations' ? THEME.primaryFg : THEME.fg,
              }}
            >
              <span data-canvas-id="tab-cancellations-text">Расшифровка отмен</span>
            </button>
            </div>
            <div className={showTabsTour ? "inline-flex items-center gap-2 pointer-events-none" : "inline-flex items-center gap-2"}>

            <span
              data-canvas-id="header-title-brand"
              className="text-xl font-bold tracking-[-0.02em] sm:text-2xl"
              style={{ fontFamily: THEME.fontHeading, color: THEME.primary }}
            >{BRAND.name}</span>

            <button type="button" onClick={openOnboardingManual} title="Справка"
              className="relative inline-flex items-center justify-center rounded-full p-1 transition-all duration-500 hover:scale-110"
              style={{
                color: THEME.primary,
                boxShadow: highlightInfoIcon ? "0 0 16px 4px " + THEME.primary : "none",
                backgroundColor: highlightInfoIcon ? "rgba(244,72,94,0.20)" : "transparent"
              }}>
              {highlightInfoIcon && (
                <span className="pointer-events-none absolute inset-0 rounded-full opacity-75"
                  style={{ backgroundColor: THEME.primary }} />
              )}
              <Info className="relative h-5 w-5" />
            </button>
            </div>
          </div>

          {updateBannerVisible ? (
            <div
              data-canvas-id="header-update-hint"
              className={"flex items-center justify-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs shadow-sm transition-all duration-500 " + (updateBannerFading ? "opacity-0 -translate-y-1 pointer-events-none" : "opacity-100 translate-y-0")}
              style={{
                backgroundColor: isDark ? "#1E293B" : THEME.lane,
                borderColor: THEME.primary,
                color: isDark ? "#FFFFFF" : THEME.fg,
              }}
            >
              <RefreshCw className="h-4 w-4 shrink-0" style={{ color: THEME.primary }} />
              <span data-canvas-id="header-update-hint-text">
                <strong className="font-bold">Обновления и правки.</strong> Страница была обновлена в фоне
              </span>
            </div>
          ) : cancelToastVisible && (
            <div
              data-canvas-id="header-copy-hint"
              className={"flex items-center justify-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold shadow-sm transition-all duration-500 " + (cancelToastFading ? "opacity-0 -translate-y-1 pointer-events-none" : "opacity-100 translate-y-0")}
              style={{
                backgroundColor: isDark ? "#1E293B" : THEME.lane,
                borderColor: THEME.primary,
                color: isDark ? "#FFFFFF" : THEME.fg,
              }}
            >
              <Copy className="h-4 w-4 shrink-0" style={{ color: THEME.primary }} />
              <span data-canvas-id="header-copy-hint-text">
                Скопировать текст можно с помощью нажатия на ячейку
              </span>
            </div>
          )}

          <div
            data-canvas-id="header-controls"
            className={showTabsTour ? "flex flex-wrap items-center gap-1.5 pointer-events-none" : "flex flex-wrap items-center gap-1.5"}
          >
            {canEdit && isAdminUnlocked && (
              <>
                <button type="button" data-canvas-id="admin-exit-badge" onClick={() => { setIsAdminUnlocked(false); setIsSortMode(false); setIsBulkMode(false); }} title="Выйти из режима администратора" className="inline-flex items-center gap-1 px-1 py-1 text-[11px] font-extrabold tracking-wider transition-opacity hover:opacity-75" style={{ color: THEME.primary }}><span>ADMIN</span><span className="inline-flex h-4 w-4 items-center justify-center rounded-full border" style={{ borderColor: isDark ? "rgba(148, 163, 184, 0.5)" : "#94A3B8", color: isDark ? "#CBD5E1" : "#64748B" }}><X className="h-2.5 w-2.5" /></span></button><button type="button" data-canvas-id="admin-stats-btn" onClick={() => { flushStatsToSheet(); setIsStatsModalOpen(true); }} className="inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors hover:opacity-85" style={{ backgroundColor: THEME.card, borderColor: isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(15, 23, 42, 0.12)", color: THEME.fg }}><BarChart3 className="h-3 w-3" style={{ color: THEME.primary }} /><span>Статистика</span></button>{confirmResetTour ? (<div className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold" style={{ backgroundColor: THEME.card, borderColor: THEME.primary, color: THEME.fg }}><span>Всем заново?</span><button type="button" onClick={() => { setConfirmResetTour(false); handleResetTabsTourAll(); }} className="rounded px-1.5 py-0.5 font-extrabold" style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}>Да</button><button type="button" onClick={() => setConfirmResetTour(false)} className="rounded px-1 py-0.5 opacity-70 hover:opacity-100">×</button></div>) : (<button type="button" data-canvas-id="admin-reset-tour-btn" onClick={() => setConfirmResetTour(true)} title="Запустить интерактивное обучение по вкладкам заново для всех" className="inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors hover:opacity-85" style={{ backgroundColor: tourResetNotice ? THEME.primary : THEME.card, borderColor: tourResetNotice ? THEME.primary : (isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(15, 23, 42, 0.12)"), color: tourResetNotice ? THEME.primaryFg : THEME.fg }}><Sparkles className="h-3 w-3" style={{ color: tourResetNotice ? THEME.primaryFg : THEME.primary }} /><span>{tourResetNotice ? "Сброшено!" : "Сброс обучения"}</span></button>)}<button type="button" data-canvas-id="admin-suggestions-btn" onClick={() => setIsAdminSuggestOpen(true)} className="inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors hover:opacity-85" style={{ backgroundColor: THEME.card, borderColor: unreadSuggestionsCount > 0 ? THEME.primary : (isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(15, 23, 42, 0.12)"), color: THEME.fg }}><MessageSquarePlus className="h-3 w-3" style={{ color: THEME.primary }} /><span>Идеи</span>{unreadSuggestionsCount > 0 && (<span className="rounded-full px-1 py-0.2 text-[10px] font-extrabold" style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}>{unreadSuggestionsCount}</span>)}</button><button type="button" data-canvas-id="admin-bulk-mode-btn" onClick={() => { setIsBulkMode((prev) => { const next = !prev; if (next) setIsSortMode(false); return next; }); }} className="inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors" style={{ backgroundColor: isBulkMode ? THEME.primary : THEME.card, borderColor: isBulkMode ? THEME.primary : (isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(15, 23, 42, 0.12)"), color: isBulkMode ? "#FFFFFF" : THEME.fg }}><Check className="h-3 w-3" /><span data-canvas-id="admin-bulk-mode-text">Выбрать</span></button><button type="button" data-canvas-id="sort-mode-toggle-btn" onClick={() => { setIsSortMode((prev) => { const next = !prev; if (next) setIsBulkMode(false); return next; }); }} className="inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors" style={{ backgroundColor: isSortMode ? THEME.primary : THEME.card, borderColor: isSortMode ? THEME.primary : (isDark ? "rgba(255, 255, 255, 0.16)" : "rgba(15, 23, 42, 0.12)"), color: isSortMode ? "#FFFFFF" : THEME.fg }}><GripVertical className="h-3 w-3" /><span data-canvas-id="sort-mode-toggle-text">{isSortMode ? "Готово" : "Сортировка"}</span></button></>)}{(<button type="button" data-canvas-id="header-suggest-btn" onClick={() => setIsSuggestOpen(true)} className="inline-flex h-[42px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors hover:opacity-85" style={{ backgroundColor: suggestSentToast ? THEME.primary : THEME.card, borderColor: suggestSentToast ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)'), color: suggestSentToast ? THEME.primaryFg : THEME.fg }}><MessageSquarePlus className="h-4 w-4 shrink-0" style={{ color: suggestSentToast ? THEME.primaryFg : THEME.primary }} /><span>{suggestSentToast ? '✓ Отправлено!' : 'Предложения'}</span></button>)}

            <div
              data-canvas-id="grid-cols-switcher"
              aria-disabled={activeTab === 'cancellations'}
              className={"inline-flex h-[42px] items-center gap-1 rounded-xl border p-1 transition-opacity " + (activeTab === 'cancellations' ? "opacity-40 pointer-events-none select-none grayscale" : "")}
              style={{
                backgroundColor: THEME.lane,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
              }}
            >
              <span
                data-canvas-id="grid-cols-label"
                className="px-1.5 text-xs font-semibold"
                style={{ color: THEME.mutedText }}
              >
                Сетка:
              </span>
              {[7, 8, 9].map((cols) => {
                const active = gridCols === cols && activeTab !== 'cancellations';
                return (
                  <button
                    key={cols}
                    type="button"
                    disabled={activeTab === 'cancellations'}
                    data-canvas-id={"grid-cols-btn-" + cols}
                    onClick={() => handleChangeGridCols(cols)}
                    className="inline-flex h-full items-center justify-center rounded-lg px-2.5 text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: active ? THEME.primary : 'transparent',
                      color: active ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id={"grid-cols-btn-text-" + cols}>{cols}</span>
                  </button>
                );
              })}
            </div>

            <div
              data-canvas-id="theme-switcher"
              className="inline-flex h-[42px] items-center rounded-xl border p-1"
              style={{
                backgroundColor: THEME.lane,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
              }}
            >
              <button
                type="button"
                data-canvas-id="theme-light-btn"
                onClick={() => handleThemeChange(false)}
                title="Светлая тема"
                className="inline-flex items-center justify-center rounded-lg p-2 transition-colors"
                style={{
                  backgroundColor: !isDark ? THEME.card : 'transparent',
                  color: !isDark ? '#EAB308' : THEME.mutedText,
                }}
              >
                <Sun className="h-4 w-4" />
              </button>
              <button
                type="button"
                data-canvas-id="theme-dark-btn"
                onClick={() => handleThemeChange(true)}
                title="Тёмная тема"
                className="inline-flex items-center justify-center rounded-lg p-2 transition-colors"
                style={{
                  backgroundColor: isDark ? THEME.card : 'transparent',
                  color: isDark ? '#FDE68A' : THEME.mutedText,
                }}
              >
                <Moon className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              data-canvas-id="compact-mode-toggle-btn"
              onClick={() => setIsCompactMode((prev) => !prev)}
              className="inline-flex h-[42px] items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: isCompactMode ? THEME.primary : THEME.card,
                borderColor: isCompactMode ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)'),
                color: isCompactMode ? THEME.primaryFg : THEME.fg,
              }}
            >
              {isCompactMode ? <LayoutGrid className="h-4 w-4 shrink-0" /> : <Rows3 className="h-4 w-4 shrink-0" />}
              <span data-canvas-id="compact-mode-toggle-text">
                {isCompactMode ? 'Полный вид' : 'Компактно'}
              </span>
            </button>
          </div>
        </header>

        {activeTab === 'templates' && (
        <div
          data-canvas-id="filter-toolbar"
          className={showTabsTour ? 'pointer-events-none mb-3 flex w-full flex-col gap-3 rounded-xl border px-3.5 py-2.5 sm:min-h-[64px] sm:flex-row sm:items-center sm:justify-between' : 'mb-3 flex w-full flex-col gap-3 rounded-xl border px-3.5 py-2.5 sm:min-h-[64px] sm:flex-row sm:items-center sm:justify-between'}
          style={{
            backgroundColor: THEME.lane,
            borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)',
          }}
        >
          <div data-canvas-id="search-wrapper" className="relative w-full sm:w-[245px] sm:shrink-0">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: THEME.mutedText }}
            />
            <input
              type="text"
              data-canvas-id="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по названию или тексту…"
              className="w-full rounded-lg border py-2 pl-8 pr-7 text-xs outline-none transition-colors"
              style={{
                backgroundColor: isDark ? THEME.card : '#FFFFFF',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.12)',
                color: THEME.fg,
              }}
            />
            {searchQuery && (
              <button
                type="button"
                data-canvas-id="search-clear-btn"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 hover:bg-black/5"
                style={{ color: THEME.mutedText }}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div
            data-canvas-id="tag-filter-group"
            className="flex flex-1 flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              data-canvas-id="tag-filter-all"
              onClick={() => setSelectedTag('ALL')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                !isDark && selectedTag !== 'ALL' ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]' : 'shadow-sm'
              }`}
              style={{
                backgroundColor: selectedTag === 'ALL' ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                borderColor: selectedTag === 'ALL' ? THEME.primary : isDark ? 'rgba(255, 255, 255, 0.18)' : '#CBD5E1',
                color: selectedTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
              }}
            >
              <Tag className="h-3.5 w-3.5" />
              <span data-canvas-id="tag-filter-all-text">Все</span>
              <span
                data-canvas-id="tag-filter-all-count"
                className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                style={{
                  backgroundColor: selectedTag === 'ALL' ? 'rgba(255, 255, 255, 0.2)' : isDark ? 'rgba(255, 255, 255, 0.1)' : '#F1F5F9',
                  color: selectedTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.mutedText : '#475569'),
                }}
              >
                {items.length}
              </span>
            </button>

            {favoriteTemplateCount > 0 && (
              <button
                type="button"
                data-canvas-id="tag-filter-favorites"
                onClick={() => setSelectedTag('__FAVORITES__')}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors"
                style={{
                  backgroundColor: selectedTag === '__FAVORITES__' ? '#F59E0B' : (isDark ? '#382D14' : '#FEF3C7'),
                  borderColor: selectedTag === '__FAVORITES__' ? '#D97706' : (isDark ? 'rgba(245, 158, 11, 0.5)' : '#FCD34D'),
                  color: selectedTag === '__FAVORITES__' ? '#FFFFFF' : (isDark ? '#FDE68A' : '#92400E'),
                }}
              >
                <Star
                  className="h-3.5 w-3.5"
                  fill={selectedTag === '__FAVORITES__' ? '#FFFFFF' : '#F59E0B'}
                  style={{ color: selectedTag === '__FAVORITES__' ? '#FFFFFF' : '#F59E0B' }}
                />
                <span data-canvas-id="tag-filter-favorites-text">Избранное</span>
                <span
                  data-canvas-id="tag-filter-favorites-count"
                  className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                  style={{
                    backgroundColor: selectedTag === '__FAVORITES__' ? 'rgba(255, 255, 255, 0.25)' : (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(217, 119, 6, 0.14)'),
                    color: selectedTag === '__FAVORITES__' ? '#FFFFFF' : (isDark ? '#FDE68A' : '#92400E'),
                  }}
                >
                  {favoriteTemplateCount}
                </span>
              </button>
            )}

            {availableTags.map((t) => {
              const active = selectedTag === t.name;
              const slug = encodeURIComponent(t.name);
              const tagColorId = tagColorsMap[t.name];
              const colorObj = tagColorId ? TEMPLATE_COLORS.find((c) => c.id === tagColorId) : null;

              let btnBg = active ? THEME.primary : (isDark ? THEME.card : '#FFFFFF');
              let btnBorder = active ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.18)' : '#CBD5E1');
              let btnColor = active ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B');
              let btnBorderWidth = '1px';

              if (active && colorObj) {
                btnBg = colorObj.dot;
                btnColor = '#FFFFFF';
                btnBorderWidth = '2px';
                btnBorder = isDark ? '#FFFFFF' : '#0F172A';
              } else if (!active && colorObj) {
                if (isDark) {
                  const darkStyle = getDarkTagFilterStyle(tagColorId, colorObj);
                  btnBg = darkStyle.bg;
                  btnBorder = darkStyle.border;
                  btnColor = darkStyle.color;
                } else {
                  btnBg = colorObj.bg;
                  btnBorder = colorObj.border;
                  btnColor = '#0F172A';
                }
              }

              return (
                <button
                  key={t.name}
                  type="button"
                  data-canvas-id={`tag-filter-${slug}`}
                  onClick={() => setSelectedTag(t.name)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    !isDark && !active && !colorObj ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]' : 'shadow-sm'
                  }`}
                  style={{
                    background: btnBg,
                    borderColor: btnBorder,
                    borderWidth: btnBorderWidth,
                    color: btnColor,
                  }}
                >
                  <span data-canvas-id={`tag-filter-${slug}-label`}>{renderTagWithFlag(t.name)}</span>
                  <span
                    data-canvas-id={`tag-filter-${slug}-count`}
                    className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                    style={{
                      backgroundColor: active
                        ? colorObj
                          ? 'rgba(255, 255, 255, 0.25)'
                          : 'rgba(255, 255, 255, 0.2)'
                        : isDark
                        ? 'rgba(255, 255, 255, 0.12)'
                        : 'rgba(15, 23, 42, 0.08)',
                      color: active ? (colorObj ? '#FFFFFF' : THEME.primaryFg) : btnColor,
                    }}
                  >
                    {t.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        )}
        {activeTab === 'nonresidents' && (
          <div
            data-canvas-id="nonres-filter-toolbar"
            className="mb-3 flex w-full flex-col gap-3 rounded-xl border px-3.5 py-2.5 sm:min-h-[64px] sm:flex-row sm:items-center sm:justify-between"
            style={{
              backgroundColor: THEME.lane,
              borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)',
            }}
          >
            <div data-canvas-id="nonres-search-wrapper" className="relative w-full sm:w-[245px] sm:shrink-0">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                style={{ color: THEME.mutedText }}
              />
              <input
                type="text"
                data-canvas-id="nonres-search-input"
                value={nonresSearchQuery}
                onChange={(e) => setNonresSearchQuery(e.target.value)}
                placeholder="Поиск по названию или тексту…"
                className="w-full rounded-lg border py-2 pl-8 pr-7 text-xs outline-none transition-colors"
                style={{
                  backgroundColor: isDark ? THEME.card : '#FFFFFF',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.12)',
                  color: THEME.fg,
                }}
              />
              {nonresSearchQuery && (
                <button
                  type="button"
                  data-canvas-id="nonres-search-clear-btn"
                  onClick={() => setNonresSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 hover:bg-black/5"
                  style={{ color: THEME.mutedText }}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              data-canvas-id="nonres-tag-filter-group"
              className="flex flex-1 flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                data-canvas-id="nonres-tag-filter-all"
                onClick={() => setNonresSelectedTag('ALL')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  !isDark && nonresSelectedTag !== 'ALL' ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]' : 'shadow-sm'
                }`}
                style={{
                  backgroundColor: nonresSelectedTag === 'ALL' ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                  borderColor: nonresSelectedTag === 'ALL' ? THEME.primary : isDark ? 'rgba(255, 255, 255, 0.18)' : '#CBD5E1',
                  color: nonresSelectedTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
                }}
              >
                <Tag className="h-3.5 w-3.5" />
                <span data-canvas-id="nonres-tag-filter-all-text">Все</span>
                <span
                  data-canvas-id="nonres-tag-filter-all-count"
                  className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                  style={{
                    backgroundColor: nonresSelectedTag === 'ALL' ? 'rgba(255, 255, 255, 0.2)' : isDark ? 'rgba(255, 255, 255, 0.1)' : '#F1F5F9',
                    color: nonresSelectedTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.mutedText : '#475569'),
                  }}
                >
                  {nonresTemplates.length}
                </span>
              </button>

              {favoriteNonresCount > 0 && (
                <button
                  type="button"
                  data-canvas-id="nonres-tag-filter-favorites"
                  onClick={() => setNonresSelectedTag('__FAVORITES__')}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors"
                  style={{
                    backgroundColor: nonresSelectedTag === '__FAVORITES__' ? '#F59E0B' : (isDark ? '#382D14' : '#FEF3C7'),
                    borderColor: nonresSelectedTag === '__FAVORITES__' ? '#D97706' : (isDark ? 'rgba(245, 158, 11, 0.5)' : '#FCD34D'),
                    color: nonresSelectedTag === '__FAVORITES__' ? '#FFFFFF' : (isDark ? '#FDE68A' : '#92400E'),
                  }}
                >
                  <Star
                    className="h-3.5 w-3.5"
                    fill={nonresSelectedTag === '__FAVORITES__' ? '#FFFFFF' : '#F59E0B'}
                    style={{ color: nonresSelectedTag === '__FAVORITES__' ? '#FFFFFF' : '#F59E0B' }}
                  />
                  <span data-canvas-id="nonres-tag-filter-favorites-text">Избранное</span>
                  <span
                    data-canvas-id="nonres-tag-filter-favorites-count"
                    className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                    style={{
                      backgroundColor: nonresSelectedTag === '__FAVORITES__' ? 'rgba(255, 255, 255, 0.25)' : (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(217, 119, 6, 0.14)'),
                      color: nonresSelectedTag === '__FAVORITES__' ? '#FFFFFF' : (isDark ? '#FDE68A' : '#92400E'),
                    }}
                  >
                    {favoriteNonresCount}
                  </span>
                </button>
              )}

              {nonresAvailableTags.map((t) => {
                const active = nonresSelectedTag === t.name;
                const slug = encodeURIComponent(t.name);
                const tagColorId = tagColorsMap[t.name];
                const colorObj = tagColorId ? TEMPLATE_COLORS.find((c) => c.id === tagColorId) : null;

                let btnBg = active ? THEME.primary : (isDark ? THEME.card : '#FFFFFF');
                let btnBorder = active ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.18)' : '#CBD5E1');
                let btnColor = active ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B');
                let btnBorderWidth = '1px';

                if (active && colorObj) {
                  btnBg = colorObj.dot;
                  btnColor = '#FFFFFF';
                  btnBorderWidth = '2px';
                  btnBorder = isDark ? '#FFFFFF' : '#0F172A';
                } else if (!active && colorObj) {
                  if (isDark) {
                    const darkStyle = getDarkTagFilterStyle(tagColorId, colorObj);
                    btnBg = darkStyle.bg;
                    btnBorder = darkStyle.border;
                    btnColor = darkStyle.color;
                  } else {
                    btnBg = colorObj.bg;
                    btnBorder = colorObj.border;
                    btnColor = '#0F172A';
                  }
                }

                return (
                  <button
                    key={t.name}
                    type="button"
                    data-canvas-id={`nonres-tag-filter-${slug}`}
                    onClick={() => setNonresSelectedTag(t.name)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      !isDark && !active && !colorObj ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]' : 'shadow-sm'
                    }`}
                    style={{
                      background: btnBg,
                      borderColor: btnBorder,
                      borderWidth: btnBorderWidth,
                      color: btnColor,
                    }}
                  >
                    <span data-canvas-id={`nonres-tag-filter-${slug}-label`}>{renderTagWithFlag(t.name)}</span>
                    <span
                      data-canvas-id={`nonres-tag-filter-${slug}-count`}
                      className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                      style={{
                        backgroundColor: active
                          ? colorObj
                            ? 'rgba(255, 255, 255, 0.25)'
                            : 'rgba(255, 255, 255, 0.2)'
                          : isDark
                          ? 'rgba(255, 255, 255, 0.12)'
                          : 'rgba(15, 23, 42, 0.08)',
                        color: active ? (colorObj ? '#FFFFFF' : THEME.primaryFg) : btnColor,
                      }}
                    >
                      {t.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {BRAND.hasLiteTab && activeTab === 'lite' && (
          <div
            data-canvas-id="lite-filter-toolbar"
            className="mb-3 flex w-full flex-col gap-3 rounded-xl border px-3.5 py-2.5 sm:min-h-[64px] sm:flex-row sm:items-center sm:justify-between"
            style={{
              backgroundColor: THEME.lane,
              borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)',
            }}
          >
            <div data-canvas-id="lite-search-wrapper" className="relative w-full sm:w-[245px] sm:shrink-0">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                style={{ color: THEME.mutedText }}
              />
              <input
                type="text"
                data-canvas-id="lite-search-input"
                value={liteSearchQuery}
                onChange={(e) => setLiteSearchQuery(e.target.value)}
                placeholder="Поиск по названию или тексту…"
                className="w-full rounded-lg border py-2 pl-8 pr-7 text-xs outline-none transition-colors"
                style={{
                  backgroundColor: isDark ? THEME.card : '#FFFFFF',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.12)',
                  color: THEME.fg,
                }}
              />
              {liteSearchQuery && (
                <button
                  type="button"
                  data-canvas-id="lite-search-clear-btn"
                  onClick={() => setLiteSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 hover:bg-black/5"
                  style={{ color: THEME.mutedText }}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              data-canvas-id="lite-tag-filter-group"
              className="flex flex-1 flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                data-canvas-id="lite-tag-filter-all"
                onClick={() => setLiteSelectedTag('ALL')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  !isDark && liteSelectedTag !== 'ALL' ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]' : 'shadow-sm'
                }`}
                style={{
                  backgroundColor: liteSelectedTag === 'ALL' ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                  borderColor: liteSelectedTag === 'ALL' ? THEME.primary : isDark ? 'rgba(255, 255, 255, 0.18)' : '#CBD5E1',
                  color: liteSelectedTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
                }}
              >
                <Tag className="h-3.5 w-3.5" />
                <span data-canvas-id="lite-tag-filter-all-text">Все</span>
                <span
                  data-canvas-id="lite-tag-filter-all-count"
                  className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                  style={{
                    backgroundColor: liteSelectedTag === 'ALL' ? 'rgba(255, 255, 255, 0.2)' : isDark ? 'rgba(255, 255, 255, 0.1)' : '#F1F5F9',
                    color: liteSelectedTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.mutedText : '#475569'),
                  }}
                >
                  {liteTemplates.length}
                </span>
              </button>

              {favoriteLiteCount > 0 && (
                <button
                  type="button"
                  data-canvas-id="lite-tag-filter-favorites"
                  onClick={() => setLiteSelectedTag('__FAVORITES__')}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors"
                  style={{
                    backgroundColor: liteSelectedTag === '__FAVORITES__' ? '#F59E0B' : (isDark ? '#382D14' : '#FEF3C7'),
                    borderColor: liteSelectedTag === '__FAVORITES__' ? '#D97706' : (isDark ? 'rgba(245, 158, 11, 0.5)' : '#FCD34D'),
                    color: liteSelectedTag === '__FAVORITES__' ? '#FFFFFF' : (isDark ? '#FDE68A' : '#92400E'),
                  }}
                >
                  <Star
                    className="h-3.5 w-3.5"
                    fill={liteSelectedTag === '__FAVORITES__' ? '#FFFFFF' : '#F59E0B'}
                    style={{ color: liteSelectedTag === '__FAVORITES__' ? '#FFFFFF' : '#F59E0B' }}
                  />
                  <span data-canvas-id="lite-tag-filter-favorites-text">Избранное</span>
                  <span
                    data-canvas-id="lite-tag-filter-favorites-count"
                    className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                    style={{
                      backgroundColor: liteSelectedTag === '__FAVORITES__' ? 'rgba(255, 255, 255, 0.25)' : (isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(217, 119, 6, 0.14)'),
                      color: liteSelectedTag === '__FAVORITES__' ? '#FFFFFF' : (isDark ? '#FDE68A' : '#92400E'),
                    }}
                  >
                    {favoriteLiteCount}
                  </span>
                </button>
              )}

              {liteAvailableTags.map((t) => {
                const active = liteSelectedTag === t.name;
                const slug = encodeURIComponent(t.name);
                const tagColorId = tagColorsMap[t.name];
                const colorObj = tagColorId ? TEMPLATE_COLORS.find((c) => c.id === tagColorId) : null;

                let btnBg = active ? THEME.primary : (isDark ? THEME.card : '#FFFFFF');
                let btnBorder = active ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.18)' : '#CBD5E1');
                let btnColor = active ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B');
                let btnBorderWidth = '1px';

                if (active && colorObj) {
                  btnBg = colorObj.dot;
                  btnColor = '#FFFFFF';
                  btnBorderWidth = '2px';
                  btnBorder = isDark ? '#FFFFFF' : '#0F172A';
                } else if (!active && colorObj) {
                  if (isDark) {
                    const darkStyle = getDarkTagFilterStyle(tagColorId, colorObj);
                    btnBg = darkStyle.bg;
                    btnBorder = darkStyle.border;
                    btnColor = darkStyle.color;
                  } else {
                    btnBg = colorObj.bg;
                    btnBorder = colorObj.border;
                    btnColor = '#0F172A';
                  }
                }

                return (
                  <button
                    key={t.name}
                    type="button"
                    data-canvas-id={`lite-tag-filter-${slug}`}
                    onClick={() => setLiteSelectedTag(t.name)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      !isDark && !active && !colorObj ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]' : 'shadow-sm'
                    }`}
                    style={{
                      background: btnBg,
                      borderColor: btnBorder,
                      borderWidth: btnBorderWidth,
                      color: btnColor,
                    }}
                  >
                    <span data-canvas-id={`lite-tag-filter-${slug}-label`}>{renderTagWithFlag(t.name)}</span>
                    <span
                      data-canvas-id={`lite-tag-filter-${slug}-count`}
                      className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                      style={{
                        backgroundColor: active
                          ? colorObj
                            ? 'rgba(255, 255, 255, 0.25)'
                            : 'rgba(255, 255, 255, 0.2)'
                          : isDark
                          ? 'rgba(255, 255, 255, 0.12)'
                          : 'rgba(15, 23, 42, 0.08)',
                        color: active ? (colorObj ? '#FFFFFF' : THEME.primaryFg) : btnColor,
                      }}
                    >
                      {t.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {activeTab === 'cancellations' && (
          <div
            data-canvas-id="cancellations-top-bar"
            className="mb-3 flex w-full flex-col gap-3 rounded-xl border px-3.5 py-2.5 sm:min-h-[64px] sm:flex-row sm:items-center sm:justify-between"
            style={{
              backgroundColor: THEME.lane,
              borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)',
            }}
          >
            <div data-canvas-id="cancellations-info-hint" className="flex items-center gap-2">
              <Info className="h-4 w-4 shrink-0" style={{ color: THEME.primary }} />
              <span
                data-canvas-id="cancellations-info-hint-text"
                className={`text-xs sm:text-[15px] ${cancelAvailableTags.length === 0 ? 'lg:whitespace-nowrap' : ''} font-medium leading-snug`}
                style={{ color: THEME.fg }}
              >
                При отмене заявки по андеррайтингу укажите причину в ПО: нажмите на нужную ячейку, чтобы скопировать текст, и вставьте его в карточку клиента.
              </span>
            </div>

            {cancelAvailableTags.length > 0 && (
              <div
                data-canvas-id="cancellations-tag-filter-group"
                className="flex flex-wrap items-center justify-center gap-1.5"
              >
                <button
                  type="button"
                  data-canvas-id="cancel-tag-filter-all"
                  onClick={() => setCancelSelectedTag('ALL')}
                  className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    backgroundColor: cancelSelectedTag === 'ALL' ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                    borderColor: cancelSelectedTag === 'ALL' ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.18)' : '#CBD5E1'),
                    color: cancelSelectedTag === 'ALL' ? THEME.primaryFg : THEME.fg,
                  }}
                >
                  <span data-canvas-id="cancel-tag-filter-all-text">Все</span>
                  <span
                    data-canvas-id="cancel-tag-filter-all-count"
                    className="rounded px-1 font-mono text-[11px]"
                    style={{
                      backgroundColor: cancelSelectedTag === 'ALL' ? 'rgba(255,255,255,0.2)' : (isDark ? 'rgba(255,255,255,0.1)' : '#F1F5F9'),
                    }}
                  >
                    {cancelReasons.length}
                  </span>
                </button>
                {cancelAvailableTags.map((t) => {
                  const active = cancelSelectedTag === t.name;
                  const slug = encodeURIComponent(t.name);
                  return (
                    <button
                      key={t.name}
                      type="button"
                      data-canvas-id={`cancel-tag-filter-${slug}`}
                      onClick={() => setCancelSelectedTag(t.name)}
                      className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: active ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                        borderColor: active ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.18)' : '#CBD5E1'),
                        color: active ? THEME.primaryFg : THEME.fg,
                      }}
                    >
                      <span data-canvas-id={`cancel-tag-filter-${slug}-label`}>{renderTagWithFlag(t.name)}</span>
                      <span
                        data-canvas-id={`cancel-tag-filter-${slug}-count`}
                        className="rounded px-1 font-mono text-[11px]"
                        style={{
                          backgroundColor: active ? 'rgba(255,255,255,0.2)' : (isDark ? 'rgba(255,255,255,0.1)' : '#F1F5F9'),
                        }}
                      >
                        {t.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div data-canvas-id="cancellations-search-wrapper" className="relative w-full sm:w-64 sm:shrink-0">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                style={{ color: THEME.mutedText }}
              />
              <input
                type="text"
                data-canvas-id="cancellations-search-input"
                value={cancelSearchQuery}
                onChange={(e) => setCancelSearchQuery(e.target.value)}
                placeholder="Поиск по расшифровкам…"
                className="w-full rounded-lg border py-2 pl-8 pr-7 text-xs outline-none transition-colors"
                style={{
                  backgroundColor: isDark ? THEME.card : '#FFFFFF',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.12)',
                  color: THEME.fg,
                }}
              />
              {cancelSearchQuery && (
                <button
                  type="button"
                  data-canvas-id="cancellations-search-clear-btn"
                  onClick={() => setCancelSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 hover:bg-black/5"
                  style={{ color: THEME.mutedText }}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
        </div>

        {activeTab === 'templates' && (
          <>
        {filteredItems.length === 0 ? (
          <div
            data-canvas-id="empty-state"
            className="flex flex-col items-center justify-center rounded-2xl border py-16 text-center"
            style={{
              backgroundColor: THEME.card,
              borderColor: 'rgba(15, 23, 42, 0.08)',
            }}
          >
            <p data-canvas-id="empty-state-title" className="text-base font-semibold">
              Ничего не найдено
            </p>
            <p data-canvas-id="empty-state-desc" className="mt-1 text-sm" style={{ color: THEME.mutedText }}>
              Попробуйте изменить поисковый запрос или сбросить фильтры.
            </p>
            <button
              type="button"
              data-canvas-id="empty-state-reset-btn"
              onClick={() => {
                setSearchQuery('');
                setSelectedTag('ALL');
              }}
              className="mt-4 rounded-xl px-4 py-2 text-xs font-semibold"
              style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
            >
              <span data-canvas-id="empty-state-reset-text">Сбросить фильтры</span>
            </button>
          </div>
        ) : (
          <div
            data-canvas-id="cards-grid"
            className={GRID_COLS_CLASSES[gridCols]}
          >
            {filteredItems.map((item) => {
              const isCopied = copiedId === item.id;
              const isBulkSelected = isBulkMode && selectedBulkIds.includes(item.id);
              const isExpanded = Boolean(expandedIds[item.id]);
              const displayBody = formatTextForCopy(item.body).replace(/^\s*\[\~robot1c\]\s*/i, '');
         const isUltraWide = typeof window !== 'undefined' && window.innerWidth >= 2000;
const maxChars = isUltraWide ? (gridCols >= 9 ? 100 : gridCols === 8 ? 115 : 135) : (gridCols >= 9 ? 44 : gridCols === 8 ? 52 : 64);
const maxLines = isUltraWide ? 3 : 2;
const needsCollapse = displayBody.length > maxChars || displayBody.split('\n').length > maxLines;
              const colorObj = item.color ? TEMPLATE_COLORS.find((c) => c.id === item.color) : null;
              const cardTitleColor = isDark ? '#F1F5F9' : colorObj ? '#0F172A' : THEME.fg;
              const cardBodyColor = isDark ? '#CBD5E1' : colorObj ? '#334155' : THEME.mutedText;
              const cardExpandColor = isDark ? '#FDA4AF' : colorObj ? '#0369A1' : THEME.primary;
              const cardInnerBorder = isDark ? 'rgba(255, 255, 255, 0.1)' : colorObj ? 'rgba(15, 23, 42, 0.1)' : 'rgba(15, 23, 42, 0.08)';

              return (
                <div
                  key={item.id}
                  data-canvas-id={`macro-card-${item.id}`}
                  draggable={isSortMode}
                  onDragStart={() => isSortMode && setDraggedItemId(item.id)}
                  onDragOver={(e) => {
                    if (!isSortMode) return;
                    e.preventDefault();
                    if (dragOverItemId !== item.id) setDragOverItemId(item.id);
                  }}
                  onDragLeave={() => {
                    if (isSortMode && dragOverItemId === item.id) setDragOverItemId(null);
                  }}
                  onDrop={(e) => {
                    if (!isSortMode) return;
                    e.preventDefault();
                    handleDropTemplate(item.id);
                  }}
                  onDragEnd={() => {
                    setDraggedItemId(null);
                    setDragOverItemId(null);
                  }}
                  onClick={() => {
                    if (isSortMode) return;
                    if (isBulkMode) {
                      toggleBulkSelect(item.id);
                      return;
                    }
                    handleCopy(item);
                  }}
                  className={`group flex flex-col justify-between rounded-xl border ${
                    gridCols >= 7 ? 'p-1.5 min-[2000px]:p-2.5' : 'p-2 min-[2000px]:p-3'
                  } shadow-xs transition-all hover:shadow-md ${
                    isSortMode ? 'cursor-grab active:cursor-grabbing border-dashed' : 'cursor-pointer'
                  }`}
                  style={{
                    background: colorObj ? (isDark ? colorObj.darkBg : colorObj.bg) : THEME.card,
                    borderColor: isBulkSelected
                      ? THEME.primary
                      : isSortMode && dragOverItemId === item.id
                      ? THEME.primary
                      : isCopied
                      ? THEME.accent
                      : item.isNew
                      ? '#22C55E'
                      : colorObj
                      ? isDark ? colorObj.darkBorder : colorObj.border
                      : isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.09)',
                    ...(isBulkSelected
                      ? {
                          boxShadow: `0 0 0 2px ${THEME.primary}, inset 0 0 0 9999px rgba(244, 72, 94, 0.08)`,
                        }
                      : isSortMode && dragOverItemId === item.id
                      ? { boxShadow: `0 0 0 2px ${THEME.primary}` }
                      : item.isNew
                      ? {
                          borderWidth: '1.5px',
                          boxShadow: isDark
                            ? '0 0 12px rgba(34, 197, 94, 0.35), inset 0 0 6px rgba(34, 197, 94, 0.12)'
                            : '0 0 10px rgba(34, 197, 94, 0.25)',
                        }
                      : {}),
                    ...(isDark && colorObj && !item.isNew && !isBulkSelected
                      ? {
                          borderTopWidth: '3px',
                          borderTopColor: colorObj.dot.startsWith('linear-gradient') ? '#A855F7' : colorObj.dot,
                        }
                      : {}),
                  }}
                >
                  <div data-canvas-id={`macro-card-${item.id}-top`}>
                    <div
                      data-canvas-id={`macro-card-${item.id}-header`}
                      className="relative mb-1.5 flex min-h-[26px] items-center justify-between gap-0.5 border-b pb-1.5"
                      style={{ borderColor: cardInnerBorder }}
                    >
                      <div data-canvas-id={`macro-card-${item.id}-title-wrap`} className="flex min-w-0 flex-1 items-center gap-1.5">
                        {isSortMode && (
                          <GripVertical className="h-4 w-4 shrink-0 opacity-60" style={{ color: cardBodyColor }} />
                        )}
                        <AutoFitTitle canvasId={"macro-card-"+item.id+"-title"} text={item.title} query={searchQuery} renderHighlighted={renderHighlighted} gridCols={gridCols} extraDep={isAdminUnlocked+"-"+favoriteIds.includes(item.id)} className={(gridCols >= 9 ? "text-[13px] min-[2000px]:text-[15px]" : "text-[13.5px] min-[2000px]:text-[15.5px]") + " font-bold leading-snug"} style={{ color: cardTitleColor }} />
                      </div>

                      {isBulkMode ? (
                        <div
                          data-canvas-id={`macro-card-${item.id}-bulk-checkbox`}
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors"
                          style={{
                            backgroundColor: isBulkSelected ? THEME.primary : (isDark ? 'rgba(15, 23, 42, 0.45)' : '#FFFFFF'),
                            borderColor: isBulkSelected ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.35)' : 'rgba(15, 23, 42, 0.28)'),
                            color: '#FFFFFF',
                          }}
                        >
                          {isBulkSelected && <Check className="h-3.5 w-3.5" />}
                        </div>
                      ) : (
                        <div data-canvas-id={`macro-card-${item.id}-actions`} className={isAdminUnlocked || favoriteIds.includes(item.id) ? "flex shrink-0 items-center gap-0.5" : "hidden group-hover:flex group-hover:absolute group-hover:right-0 group-hover:top-0 items-center gap-0.5 rounded-md pl-1"} style={!isAdminUnlocked && !favoriteIds.includes(item.id) ? { background: colorObj ? (isDark ? colorObj.darkBg : colorObj.bg) : THEME.card } : undefined}>
                          <button
                            type="button"
                            data-canvas-id={`macro-card-${item.id}-fav-btn`}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(item.id);
                            }}
                            title={favoriteIds.includes(item.id) ? 'Убрать из моих избранных' : 'Добавить в мои избранные'}
                            className={`rounded-lg p-1 transition-opacity hover:bg-black/5 ${
                              favoriteIds.includes(item.id)
                                ? 'opacity-100'
                                : 'opacity-0 group-hover:opacity-70 hover:!opacity-100 focus:opacity-100'
                            }`}
                            style={{ color: favoriteIds.includes(item.id) ? '#F59E0B' : cardBodyColor }}
                          >
                            <Star
                              className="h-3.5 w-3.5"
                              fill={favoriteIds.includes(item.id) ? '#F59E0B' : 'none'}
                            />
                          </button>
                          {canEdit && isAdminUnlocked && (
                            <button
                              type="button"
                              data-canvas-id={`macro-card-${item.id}-edit-btn`}
                              onClick={(e) => {
                                e.stopPropagation();
                                openEdit(item);
                              }}
                              title="Редактировать шаблон"
                              className="rounded-lg p-1.5 opacity-0 transition-opacity hover:bg-black/5 group-hover:opacity-70 hover:!opacity-100 focus:opacity-100"
                              style={{ color: cardBodyColor }}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {!isCompactMode && (
                      <p
                        data-canvas-id={`macro-card-${item.id}-body`}
                     className={`whitespace-pre-line text-xs min-[2000px]:text-[13.5px] leading-snug ${
  needsCollapse && !isExpanded ? 'line-clamp-2 min-[2000px]:line-clamp-3' : ''
}`}
                        style={{ color: cardBodyColor }}
                      >
                        {renderHighlighted(displayBody, searchQuery)}
                      </p>
                    )}
                  </div>

                  <div
                    data-canvas-id={`macro-card-${item.id}-footer`}
                    className="mt-1.5 flex min-h-[20px] items-center justify-between gap-2"
                  >
                    <div data-canvas-id={`macro-card-${item.id}-expand-wrap`}>
                      {!isCompactMode && needsCollapse && (
                        <button
                          type="button"
                          data-canvas-id={`macro-card-${item.id}-expand-btn`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExpand(item.id);
                          }}
                          className="text-[11px] font-semibold hover:underline"
                          style={{ color: cardExpandColor }}
                        >
                          <span data-canvas-id={`macro-card-${item.id}-expand-text`}>
                            {isExpanded ? 'Свернуть' : 'Раскрыть'}
                          </span>
                        </button>
                      )}
                    </div>

                    <div data-canvas-id={`macro-card-${item.id}-badge-wrap`} className="flex items-center gap-1">
                      {isCopied ? (
                        <span
                          data-canvas-id={`macro-card-${item.id}-copied-badge`}
                          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                          style={{ backgroundColor: '#DCFCE7', color: '#166534' }}
                        >
                          ✓ Скопировано
                        </span>
                      ) : item.isNew ? (
                        <span
                          data-canvas-id={`macro-card-${item.id}-new-badge`}
                          className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-xs"
                          style={{ backgroundColor: '#22C55E', color: '#3E4041' }}
                        >
                          НОВЫЙ ШАБЛОН
                        </span>
                      ) : null}
                      {frequentTemplateIds.includes(item.id) && (
                        <span
                          data-canvas-id={`macro-card-${item.id}-flame-badge`}
                          title="Ваш частый шаблон"
                          className="inline-flex items-center"
                        >
                          <Flame className="h-3.5 w-3.5 shrink-0" style={{ color: '#F97316' }} />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div
          data-canvas-id="bottom-add-section"
          className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
          style={{
            borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)',
          }}
        >
          {canInsert && isAdminUnlocked && (
            <button
              type="button"
              data-canvas-id="add-template-btn"
              onClick={() => setIsAddOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: THEME.primary,
                color: THEME.primaryFg,
              }}
            >
              <Plus className="h-3.5 w-3.5" />
              <span data-canvas-id="add-template-text">Добавить шаблон</span>
            </button>
          )}
          {Object.keys(usageCounts).length > 0 && (
              <button
                type="button"
                data-canvas-id="reset-frequent-btn"
                onClick={() => setUsageCounts({})}
                title="Сбросить мои часто используемые шаблоны"
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium opacity-70 transition-opacity hover:opacity-100"
                style={{
                  backgroundColor: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(255, 255, 255, 0.5)",
                  borderColor: isDark ? "rgba(255, 255, 255, 0.14)" : "rgba(15, 23, 42, 0.14)",
                  color: THEME.mutedText,
                }}
              >
                <span>Сбросить 🔥</span>
              </button>
            )}
          <p
            data-canvas-id="footer-contact-note"
            className="ml-auto text-xs"
            style={{ color: THEME.mutedText }}
          >
            <span data-canvas-id="footer-contact-label">
              По всем вопросам и предложениям новых шаблонов:{' '}
            </span>
            <button
              type="button"
              data-canvas-id="footer-contact-link"
              onClick={() =>
                followLink &&
                followLink('https://mail.google.com/chat/u/0/#chat/dm?email=sugrigoryev@web-zaim.ru')
              }
              className="font-medium underline hover:opacity-80"
              style={{ color: THEME.primary }}
            >
              Григорьев Сергей Юрьевич
            </button>
          </p>
        </div>
          </>
        )}

        {activeTab === 'nonresidents' && (
          <div data-canvas-id="nonresidents-tab-content">
            {filteredNonresTemplates.length === 0 ? (
              <div
                data-canvas-id="nonres-empty-state"
                className="flex flex-col items-center justify-center rounded-2xl border py-16 text-center"
                style={{
                  backgroundColor: THEME.card,
                  borderColor: 'rgba(15, 23, 42, 0.08)',
                }}
              >
                <p data-canvas-id="nonres-empty-state-title" className="text-base font-semibold">
                  Ничего не найдено
                </p>
                <p data-canvas-id="nonres-empty-state-desc" className="mt-1 text-sm" style={{ color: THEME.mutedText }}>
                  Попробуйте изменить поисковый запрос или сбросить фильтры.
                </p>
                <button
                  type="button"
                  data-canvas-id="nonres-empty-state-reset-btn"
                  onClick={() => {
                    setNonresSearchQuery('');
                    setNonresSelectedTag('ALL');
                  }}
                  className="mt-4 rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                >
                  <span data-canvas-id="nonres-empty-state-reset-text">Сбросить фильтры</span>
                </button>
              </div>
            ) : (
              <div
                data-canvas-id="nonres-cards-grid"
                className={GRID_COLS_CLASSES[gridCols]}
              >
                {filteredNonresTemplates.map((item) => {
                  const isCopied = copiedId === item.id;
                  const isBulkSelected = isBulkMode && selectedBulkIds.includes(item.id);
                  const isExpanded = Boolean(expandedIds[item.id]);
                  const displayBody = formatTextForCopy(item.body).replace(/^\s*\[\~robot1c\]\s*/i, '');
         const isUltraWide = typeof window !== 'undefined' && window.innerWidth >= 2000;
const maxChars = isUltraWide ? (gridCols >= 9 ? 100 : gridCols === 8 ? 115 : 135) : (gridCols >= 9 ? 44 : gridCols === 8 ? 52 : 64);
const maxLines = isUltraWide ? 3 : 2;
const needsCollapse = displayBody.length > maxChars || displayBody.split('\n').length > maxLines;
                  const colorObj = item.color ? TEMPLATE_COLORS.find((c) => c.id === item.color) : null;
                  const cardTitleColor = isDark ? '#F1F5F9' : colorObj ? '#0F172A' : THEME.fg;
                  const cardBodyColor = isDark ? '#CBD5E1' : colorObj ? '#334155' : THEME.mutedText;
                  const cardExpandColor = isDark ? '#FDA4AF' : colorObj ? '#0369A1' : THEME.primary;
                  const cardInnerBorder = isDark ? 'rgba(255, 255, 255, 0.1)' : colorObj ? 'rgba(15, 23, 42, 0.1)' : 'rgba(15, 23, 42, 0.08)';

                  return (
                    <div
                      key={item.id}
                      data-canvas-id={`nonres-card-${item.id}`}
                      draggable={isSortMode}
                      onDragStart={() => isSortMode && setDraggedItemId(item.id)}
                      onDragOver={(e) => {
                        if (!isSortMode) return;
                        e.preventDefault();
                        if (dragOverItemId !== item.id) setDragOverItemId(item.id);
                      }}
                      onDragLeave={() => {
                        if (isSortMode && dragOverItemId === item.id) setDragOverItemId(null);
                      }}
                      onDrop={(e) => {
                        if (!isSortMode) return;
                        e.preventDefault();
                        handleDropNonres(item.id);
                      }}
                      onDragEnd={() => {
                        setDraggedItemId(null);
                        setDragOverItemId(null);
                      }}
                      onClick={() => {
                        if (isSortMode) return;
                        if (isBulkMode) {
                          toggleBulkSelect(item.id);
                          return;
                        }
                        handleCopy(item);
                      }}
                      className={`group flex flex-col justify-between rounded-xl border ${
                        gridCols >= 7 ? 'p-1.5 min-[2000px]:p-2.5' : 'p-2 min-[2000px]:p-3'
                      } shadow-xs transition-all hover:shadow-md ${
                        isSortMode ? 'cursor-grab active:cursor-grabbing border-dashed' : 'cursor-pointer'
                      }`}
                      style={{
                        background: colorObj ? (isDark ? colorObj.darkBg : colorObj.bg) : THEME.card,
                        borderColor: isBulkSelected
                          ? THEME.primary
                          : isSortMode && dragOverItemId === item.id
                          ? THEME.primary
                          : isCopied
                          ? THEME.accent
                          : item.isNew
                          ? '#22C55E'
                          : colorObj
                          ? isDark ? colorObj.darkBorder : colorObj.border
                          : isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.09)',
                        ...(isBulkSelected
                          ? {
                              boxShadow: `0 0 0 2px ${THEME.primary}, inset 0 0 0 9999px rgba(244, 72, 94, 0.08)`,
                            }
                          : isSortMode && dragOverItemId === item.id
                          ? { boxShadow: `0 0 0 2px ${THEME.primary}` }
                          : item.isNew
                          ? {
                              borderWidth: '1.5px',
                              boxShadow: isDark
                                ? '0 0 12px rgba(34, 197, 94, 0.35), inset 0 0 6px rgba(34, 197, 94, 0.12)'
                                : '0 0 10px rgba(34, 197, 94, 0.25)',
                            }
                          : {}),
                        ...(isDark && colorObj && !item.isNew && !isBulkSelected
                          ? {
                              borderTopWidth: '3px',
                              borderTopColor: colorObj.dot.startsWith('linear-gradient') ? '#A855F7' : colorObj.dot,
                            }
                          : {}),
                      }}
                    >
                      <div data-canvas-id={`nonres-card-${item.id}-top`}>
                        <div
                          data-canvas-id={`nonres-card-${item.id}-header`}
                          className="relative mb-1.5 flex min-h-[26px] items-center justify-between gap-0.5 border-b pb-1.5"
                          style={{ borderColor: cardInnerBorder }}
                        >
                          <div data-canvas-id={`nonres-card-${item.id}-title-wrap`} className="flex min-w-0 flex-1 items-center gap-1.5">
                            {isSortMode && (
                              <GripVertical className="h-4 w-4 shrink-0 opacity-60" style={{ color: cardBodyColor }} />
                            )}
                            <AutoFitTitle canvasId={"nonres-card-"+item.id+"-title"} text={item.title} query={nonresSearchQuery} renderHighlighted={renderHighlighted} gridCols={gridCols} extraDep={isAdminUnlocked+"-"+favoriteIds.includes(item.id)} className={(gridCols >= 9 ? "text-[13px] min-[2000px]:text-[15px]" : "text-[13.5px] min-[2000px]:text-[15.5px]") + " font-bold leading-snug"} style={{ color: cardTitleColor }} />
                          </div>

                          {isBulkMode ? (
                            <div
                              data-canvas-id={`nonres-card-${item.id}-bulk-checkbox`}
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors"
                              style={{
                                backgroundColor: isBulkSelected ? THEME.primary : (isDark ? 'rgba(15, 23, 42, 0.45)' : '#FFFFFF'),
                                borderColor: isBulkSelected ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.35)' : 'rgba(15, 23, 42, 0.28)'),
                                color: '#FFFFFF',
                              }}
                            >
                              {isBulkSelected && <Check className="h-3.5 w-3.5" />}
                            </div>
                          ) : (
                            <div data-canvas-id={`nonres-card-${item.id}-actions`} className={isAdminUnlocked || favoriteIds.includes(item.id) ? "flex shrink-0 items-center gap-0.5" : "hidden group-hover:flex group-hover:absolute group-hover:right-0 group-hover:top-0 items-center gap-0.5 rounded-md pl-1"} style={!isAdminUnlocked && !favoriteIds.includes(item.id) ? { background: colorObj ? (isDark ? colorObj.darkBg : colorObj.bg) : THEME.card } : undefined}>
                              <button
                                type="button"
                                data-canvas-id={`nonres-card-${item.id}-fav-btn`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavorite(item.id);
                                }}
                                title={favoriteIds.includes(item.id) ? 'Убрать из моих избранных' : 'Добавить в мои избранные'}
                                className={`rounded-lg p-1.5 transition-opacity hover:bg-black/5 ${
                                  favoriteIds.includes(item.id)
                                    ? 'opacity-100'
                                    : 'opacity-0 group-hover:opacity-70 hover:!opacity-100 focus:opacity-100'
                                }`}
                                style={{ color: favoriteIds.includes(item.id) ? '#F59E0B' : cardBodyColor }}
                              >
                                <Star
                                  className="h-3.5 w-3.5"
                                  fill={favoriteIds.includes(item.id) ? '#F59E0B' : 'none'}
                                />
                              </button>
                              {canEdit && isAdminUnlocked && (
                                <button
                                  type="button"
                                  data-canvas-id={`nonres-card-${item.id}-edit-btn`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openNonresEdit(item);
                                  }}
                                  title="Редактировать шаблон"
                                  className="rounded-lg p-1.5 opacity-0 transition-opacity hover:bg-black/5 group-hover:opacity-70 hover:!opacity-100 focus:opacity-100"
                                  style={{ color: cardBodyColor }}
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          )}
                        </div>

                        {!isCompactMode && (
                          <p
                            data-canvas-id={`nonres-card-${item.id}-body`}
className={`whitespace-pre-line text-xs min-[2000px]:text-[13.5px] leading-snug ${
  needsCollapse && !isExpanded ? 'line-clamp-2 min-[2000px]:line-clamp-3' : ''
}`}
                            style={{ color: cardBodyColor }}
                          >
                            {renderHighlighted(displayBody, nonresSearchQuery)}
                          </p>
                        )}
                      </div>

                      <div
                        data-canvas-id={`nonres-card-${item.id}-footer`}
                        className="mt-1.5 flex min-h-[20px] items-center justify-between gap-2"
                      >
                        <div data-canvas-id={`nonres-card-${item.id}-expand-wrap`}>
                          {!isCompactMode && needsCollapse && (
                            <button
                              type="button"
                              data-canvas-id={`nonres-card-${item.id}-expand-btn`}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(item.id);
                              }}
                              className="text-[11px] font-semibold hover:underline"
                              style={{ color: cardExpandColor }}
                            >
                              <span data-canvas-id={`nonres-card-${item.id}-expand-text`}>
                                {isExpanded ? 'Свернуть' : 'Раскрыть'}
                              </span>
                            </button>
                          )}
                        </div>

                        <div data-canvas-id={`nonres-card-${item.id}-badge-wrap`} className="flex items-center gap-1">
                      {isCopied ? (
                            <span
                              data-canvas-id={`nonres-card-${item.id}-copied-badge`}
                              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                              style={{ backgroundColor: '#DCFCE7', color: '#166534' }}
                            >
                              ✓ Скопировано
                            </span>
                          ) : item.isNew ? (
                            <span
                              data-canvas-id={`nonres-card-${item.id}-new-badge`}
                              className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-xs"
                              style={{ backgroundColor: '#22C55E', color: '#3E4041' }}
                            >
                              НОВЫЙ ШАБЛОН
                            </span>
                          ) : null}
                      {frequentNonresIds.includes(item.id) && (
                        <span
                          data-canvas-id={`nonres-card-${item.id}-flame-badge`}
                          title="Ваш частый шаблон"
                          className="inline-flex items-center"
                        >
                          <Flame className="h-3.5 w-3.5 shrink-0" style={{ color: '#F97316' }} />
                        </span>
                      )}
                    </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div
              data-canvas-id="nonres-bottom-add-section"
              className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              style={{
                borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)',
              }}
            >
              {canInsert && isAdminUnlocked && (
                <button
                  type="button"
                  data-canvas-id="nonres-add-template-btn"
                  onClick={() => setIsNonresAddOpen(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: THEME.primary,
                    color: THEME.primaryFg,
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span data-canvas-id="nonres-add-template-text">Добавить шаблон</span>
                </button>
              )}
              {Object.keys(usageCounts).length > 0 && (
              <button
                type="button"
                data-canvas-id="reset-frequent-btn"
                onClick={() => setUsageCounts({})}
                title="Сбросить мои часто используемые шаблоны"
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium opacity-70 transition-opacity hover:opacity-100"
                style={{
                  backgroundColor: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(255, 255, 255, 0.5)",
                  borderColor: isDark ? "rgba(255, 255, 255, 0.14)" : "rgba(15, 23, 42, 0.14)",
                  color: THEME.mutedText,
                }}
              >
                <span>Сбросить 🔥</span>
              </button>
            )}
              <p
                data-canvas-id="nonres-footer-contact-note"
                className="ml-auto text-xs"
                style={{ color: THEME.mutedText }}
              >
                <span data-canvas-id="nonres-footer-contact-label">
                  По всем вопросам и предложениям новых шаблонов:{' '}
                </span>
                <button
                  type="button"
                  data-canvas-id="nonres-footer-contact-link"
                  onClick={() =>
                    followLink &&
                    followLink('https://mail.google.com/chat/u/0/#chat/dm?email=sugrigoryev@web-zaim.ru')
                  }
                  className="font-medium underline hover:opacity-80"
                  style={{ color: THEME.primary }}
                >
                  Григорьев Сергей Юрьевич
                </button>
              </p>
            </div>
          </div>
        )}

        {BRAND.hasLiteTab && activeTab === 'lite' && (
          <div data-canvas-id="lite-tab-content">
            {filteredLiteTemplates.length === 0 ? (
              <div
                data-canvas-id="lite-empty-state"
                className="flex flex-col items-center justify-center rounded-2xl border py-16 text-center"
                style={{
                  backgroundColor: THEME.card,
                  borderColor: 'rgba(15, 23, 42, 0.08)',
                }}
              >
                <p data-canvas-id="lite-empty-state-title" className="text-base font-semibold">
                  Ничего не найдено
                </p>
                <p data-canvas-id="lite-empty-state-desc" className="mt-1 text-sm" style={{ color: THEME.mutedText }}>
                  Попробуйте изменить поисковый запрос или сбросить фильтры.
                </p>
                <button
                  type="button"
                  data-canvas-id="lite-empty-state-reset-btn"
                  onClick={() => {
                    setLiteSearchQuery('');
                    setLiteSelectedTag('ALL');
                  }}
                  className="mt-4 rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                >
                  <span data-canvas-id="lite-empty-state-reset-text">Сбросить фильтры</span>
                </button>
              </div>
            ) : (
              <div
                data-canvas-id="lite-cards-grid"
                className={GRID_COLS_CLASSES[gridCols]}
              >
                {filteredLiteTemplates.map((item) => {
                  const isCopied = copiedId === item.id;
                  const isBulkSelected = isBulkMode && selectedBulkIds.includes(item.id);
                  const isExpanded = Boolean(expandedIds[item.id]);
                  const displayBody = formatTextForCopy(item.body).replace(/^\s*\[\~robot1c\]\s*/i, '');
         const isUltraWide = typeof window !== 'undefined' && window.innerWidth >= 2000;
const maxChars = isUltraWide ? (gridCols >= 9 ? 100 : gridCols === 8 ? 115 : 135) : (gridCols >= 9 ? 44 : gridCols === 8 ? 52 : 64);
const maxLines = isUltraWide ? 3 : 2;
const needsCollapse = displayBody.length > maxChars || displayBody.split('\n').length > maxLines;
                  const colorObj = item.color ? TEMPLATE_COLORS.find((c) => c.id === item.color) : null;
                  const cardTitleColor = isDark ? '#F1F5F9' : colorObj ? '#0F172A' : THEME.fg;
                  const cardBodyColor = isDark ? '#CBD5E1' : colorObj ? '#334155' : THEME.mutedText;
                  const cardExpandColor = isDark ? '#FDA4AF' : colorObj ? '#0369A1' : THEME.primary;
                  const cardInnerBorder = isDark ? 'rgba(255, 255, 255, 0.1)' : colorObj ? 'rgba(15, 23, 42, 0.1)' : 'rgba(15, 23, 42, 0.08)';

                  return (
                    <div
                      key={item.id}
                      data-canvas-id={`lite-card-${item.id}`}
                      draggable={isSortMode}
                      onDragStart={() => isSortMode && setDraggedItemId(item.id)}
                      onDragOver={(e) => {
                        if (!isSortMode) return;
                        e.preventDefault();
                        if (dragOverItemId !== item.id) setDragOverItemId(item.id);
                      }}
                      onDragLeave={() => {
                        if (isSortMode && dragOverItemId === item.id) setDragOverItemId(null);
                      }}
                      onDrop={(e) => {
                        if (!isSortMode) return;
                        e.preventDefault();
                        handleDropLite(item.id);
                      }}
                      onDragEnd={() => {
                        setDraggedItemId(null);
                        setDragOverItemId(null);
                      }}
                      onClick={() => {
                        if (isSortMode) return;
                        if (isBulkMode) {
                          toggleBulkSelect(item.id);
                          return;
                        }
                        handleCopy(item);
                      }}
                      className={`group flex flex-col justify-between rounded-xl border ${
                        gridCols >= 7 ? 'p-1.5 min-[2000px]:p-2.5' : 'p-2 min-[2000px]:p-3'
                      } shadow-xs transition-all hover:shadow-md ${
                        isSortMode ? 'cursor-grab active:cursor-grabbing border-dashed' : 'cursor-pointer'
                      }`}
                      style={{
                        background: colorObj ? (isDark ? colorObj.darkBg : colorObj.bg) : THEME.card,
                        borderColor: isBulkSelected
                          ? THEME.primary
                          : isSortMode && dragOverItemId === item.id
                          ? THEME.primary
                          : isCopied
                          ? THEME.accent
                          : item.isNew
                          ? '#22C55E'
                          : colorObj
                          ? isDark ? colorObj.darkBorder : colorObj.border
                          : isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.09)',
                        ...(isBulkSelected
                          ? {
                              boxShadow: `0 0 0 2px ${THEME.primary}, inset 0 0 0 9999px rgba(244, 72, 94, 0.08)`,
                            }
                          : isSortMode && dragOverItemId === item.id
                          ? { boxShadow: `0 0 0 2px ${THEME.primary}` }
                          : item.isNew
                          ? {
                              borderWidth: '1.5px',
                              boxShadow: isDark
                                ? '0 0 12px rgba(34, 197, 94, 0.35), inset 0 0 6px rgba(34, 197, 94, 0.12)'
                                : '0 0 10px rgba(34, 197, 94, 0.25)',
                            }
                          : {}),
                        ...(isDark && colorObj && !item.isNew && !isBulkSelected
                          ? {
                              borderTopWidth: '3px',
                              borderTopColor: colorObj.dot.startsWith('linear-gradient') ? '#A855F7' : colorObj.dot,
                            }
                          : {}),
                      }}
                    >
                      <div data-canvas-id={`lite-card-${item.id}-top`}>
                        <div
                          data-canvas-id={`lite-card-${item.id}-header`}
                          className="relative mb-1.5 flex min-h-[26px] items-center justify-between gap-0.5 border-b pb-1.5"
                          style={{ borderColor: cardInnerBorder }}
                        >
                          <div data-canvas-id={`lite-card-${item.id}-title-wrap`} className="flex min-w-0 flex-1 items-center gap-1.5">
                            {isSortMode && (
                              <GripVertical className="h-4 w-4 shrink-0 opacity-60" style={{ color: cardBodyColor }} />
                            )}
                            <AutoFitTitle canvasId={"lite-card-"+item.id+"-title"} text={item.title} query={liteSearchQuery} renderHighlighted={renderHighlighted} gridCols={gridCols} extraDep={isAdminUnlocked+"-"+favoriteIds.includes(item.id)} className={(gridCols >= 9 ? "text-[13px] min-[2000px]:text-[15px]" : "text-[13.5px] min-[2000px]:text-[15.5px]") + " font-bold leading-snug"} style={{ color: cardTitleColor }} />
                          </div>

                          {isBulkMode ? (
                            <div
                              data-canvas-id={`lite-card-${item.id}-bulk-checkbox`}
                              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors"
                              style={{
                                backgroundColor: isBulkSelected ? THEME.primary : (isDark ? 'rgba(15, 23, 42, 0.45)' : '#FFFFFF'),
                                borderColor: isBulkSelected ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.35)' : 'rgba(15, 23, 42, 0.28)'),
                                color: '#FFFFFF',
                              }}
                            >
                              {isBulkSelected && <Check className="h-3.5 w-3.5" />}
                            </div>
                          ) : (
                            <div data-canvas-id={`lite-card-${item.id}-actions`} className={isAdminUnlocked || favoriteIds.includes(item.id) ? "flex shrink-0 items-center gap-0.5" : "hidden group-hover:flex group-hover:absolute group-hover:right-0 group-hover:top-0 items-center gap-0.5 rounded-md pl-1"} style={!isAdminUnlocked && !favoriteIds.includes(item.id) ? { background: colorObj ? (isDark ? colorObj.darkBg : colorObj.bg) : THEME.card } : undefined}>
                              <button
                                type="button"
                                data-canvas-id={`lite-card-${item.id}-fav-btn`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavorite(item.id);
                                }}
                                title={favoriteIds.includes(item.id) ? 'Убрать из моих избранных' : 'Добавить в мои избранные'}
                                className={`rounded-lg p-1.5 transition-opacity hover:bg-black/5 ${
                                  favoriteIds.includes(item.id)
                                    ? 'opacity-100'
                                    : 'opacity-0 group-hover:opacity-70 hover:!opacity-100 focus:opacity-100'
                                }`}
                                style={{ color: favoriteIds.includes(item.id) ? '#F59E0B' : cardBodyColor }}
                              >
                                <Star
                                  className="h-3.5 w-3.5"
                                  fill={favoriteIds.includes(item.id) ? '#F59E0B' : 'none'}
                                />
                              </button>
                              {canEdit && isAdminUnlocked && (
                                <button
                                  type="button"
                                  data-canvas-id={`lite-card-${item.id}-edit-btn`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openLiteEdit(item);
                                  }}
                                  title="Редактировать шаблон"
                                  className="rounded-lg p-1.5 opacity-0 transition-opacity hover:bg-black/5 group-hover:opacity-70 hover:!opacity-100 focus:opacity-100"
                                  style={{ color: cardBodyColor }}
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          )}
                        </div>

                        {!isCompactMode && (
                          <p
                            data-canvas-id={`lite-card-${item.id}-body`}
className={`whitespace-pre-line text-xs min-[2000px]:text-[13.5px] leading-snug ${
  needsCollapse && !isExpanded ? 'line-clamp-2 min-[2000px]:line-clamp-3' : ''
}`}
                            style={{ color: cardBodyColor }}
                          >
                            {renderHighlighted(displayBody, liteSearchQuery)}
                          </p>
                        )}
                      </div>

                      <div
                        data-canvas-id={`lite-card-${item.id}-footer`}
                        className="mt-1.5 flex min-h-[20px] items-center justify-between gap-2"
                      >
                        <div data-canvas-id={`lite-card-${item.id}-expand-wrap`}>
                          {!isCompactMode && needsCollapse && (
                            <button
                              type="button"
                              data-canvas-id={`lite-card-${item.id}-expand-btn`}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(item.id);
                              }}
                              className="text-[11px] font-semibold hover:underline"
                              style={{ color: cardExpandColor }}
                            >
                              <span data-canvas-id={`lite-card-${item.id}-expand-text`}>
                                {isExpanded ? 'Свернуть' : 'Раскрыть'}
                              </span>
                            </button>
                          )}
                        </div>

                        <div data-canvas-id={`lite-card-${item.id}-badge-wrap`} className="flex items-center gap-1">
                      {isCopied ? (
                            <span
                              data-canvas-id={`lite-card-${item.id}-copied-badge`}
                              className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                              style={{ backgroundColor: '#DCFCE7', color: '#166534' }}
                            >
                              ✓ Скопировано
                            </span>
                          ) : item.isNew ? (
                            <span
                              data-canvas-id={`lite-card-${item.id}-new-badge`}
                              className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-xs"
                              style={{ backgroundColor: '#22C55E', color: '#3E4041' }}
                            >
                              НОВЫЙ ШАБЛОН
                            </span>
                          ) : null}
                      {frequentLiteIds.includes(item.id) && (
                        <span
                          data-canvas-id={`lite-card-${item.id}-flame-badge`}
                          title="Ваш частый шаблон"
                          className="inline-flex items-center"
                        >
                          <Flame className="h-3.5 w-3.5 shrink-0" style={{ color: '#F97316' }} />
                        </span>
                      )}
                    </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div
              data-canvas-id="lite-bottom-add-section"
              className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              style={{
                borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)',
              }}
            >
              {canInsert && isAdminUnlocked && (
                <button
                  type="button"
                  data-canvas-id="lite-add-template-btn"
                  onClick={() => setIsLiteAddOpen(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: THEME.primary,
                    color: THEME.primaryFg,
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span data-canvas-id="lite-add-template-text">Добавить шаблон</span>
                </button>
              )}
              {Object.keys(usageCounts).length > 0 && (
              <button
                type="button"
                data-canvas-id="reset-frequent-btn"
                onClick={() => setUsageCounts({})}
                title="Сбросить мои часто используемые шаблоны"
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium opacity-70 transition-opacity hover:opacity-100"
                style={{
                  backgroundColor: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(255, 255, 255, 0.5)",
                  borderColor: isDark ? "rgba(255, 255, 255, 0.14)" : "rgba(15, 23, 42, 0.14)",
                  color: THEME.mutedText,
                }}
              >
                <span>Сбросить 🔥</span>
              </button>
            )}
              <p
                data-canvas-id="lite-footer-contact-note"
                className="ml-auto text-xs"
                style={{ color: THEME.mutedText }}
              >
                <span data-canvas-id="lite-footer-contact-label">
                  По всем вопросам и предложениям новых шаблонов:{' '}
                </span>
                <button
                  type="button"
                  data-canvas-id="lite-footer-contact-link"
                  onClick={() =>
                    followLink &&
                    followLink('https://mail.google.com/chat/u/0/#chat/dm?email=sugrigoryev@web-zaim.ru')
                  }
                  className="font-medium underline hover:opacity-80"
                  style={{ color: THEME.primary }}
                >
                  Григорьев Сергей Юрьевич
                </button>
              </p>
            </div>
          </div>
        )}

        {activeTab === 'cancellations' && (
          <div data-canvas-id="cancellations-tab-content">
            <div data-canvas-id="cancellations-columns" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div
                data-canvas-id="cancellations-col-passport"
                className="flex flex-col rounded-2xl border p-2.5"
                style={{
                  backgroundColor: THEME.lane,
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.08)',
                }}
              >
                <div
                  data-canvas-id="cancellations-col-passport-header"
                  className="mb-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide"
                  style={{
                    backgroundColor: isDark ? '#144332' : '#D8F3EA',
                    color: isDark ? '#6EE7B7' : '#0F5132',
                  }}
                >
                  ПАСПОРТНЫЕ ДАННЫЕ (паспорт/ID-карта) / ФИО / РАЗМЫТОЕ ФОТО
                </div>
                <div data-canvas-id="cancellations-col-passport-list" className="flex flex-col gap-1.5">
                  {passportCancelReasons.map((item) => {
                    const isCopied = cancelCopiedId === item.id;
                    return (
                      <div
                        key={item.id}
                        data-canvas-id={`cancel-row-${item.id}`}
                        draggable={isSortMode}
                        onDragStart={() => isSortMode && setDraggedItemId(item.id)}
                        onDragOver={(e) => {
                          if (!isSortMode) return;
                          e.preventDefault();
                          if (dragOverItemId !== item.id) setDragOverItemId(item.id);
                        }}
                        onDragLeave={() => {
                          if (isSortMode && dragOverItemId === item.id) setDragOverItemId(null);
                        }}
                        onDrop={(e) => {
                          if (!isSortMode) return;
                          e.preventDefault();
                          handleDropCancel(item.id, 'passport');
                        }}
                        onDragEnd={() => {
                          setDraggedItemId(null);
                          setDragOverItemId(null);
                        }}
                        onClick={() => {
                          if (isSortMode) return;
                          handleCopyCancel(item);
                        }}
                        className={`group flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition-all hover:shadow-sm ${
                          isSortMode ? 'cursor-grab active:cursor-grabbing border-dashed' : 'cursor-pointer'
                        }`}
                        style={{
                          backgroundColor: THEME.card,
                          borderColor: isSortMode && dragOverItemId === item.id
                            ? THEME.primary
                            : isCopied
                            ? '#22C55E'
                            : (isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)'),
                          ...(isSortMode && dragOverItemId === item.id
                            ? { boxShadow: `0 0 0 2px ${THEME.primary}` }
                            : {}),
                        }}
                      >
                        <div data-canvas-id={`cancel-row-${item.id}-content`} className="flex items-center gap-2">
                          {isSortMode && (
                            <GripVertical className="h-3.5 w-3.5 shrink-0 opacity-60" style={{ color: THEME.mutedText }} />
                          )}
                          <span
                            data-canvas-id={`cancel-row-${item.id}-text`}
                            className="leading-snug"
                            style={{ color: THEME.fg }}
                          >
                            {renderHighlighted(item.text, cancelSearchQuery)}
                          </span>
                        </div>
                        <div data-canvas-id={`cancel-row-${item.id}-actions`} className="flex shrink-0 items-center gap-1.5">
                          {isCopied && (
                            <span
                              data-canvas-id={`cancel-row-${item.id}-copied-badge`}
                              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold"
                              style={{ backgroundColor: '#DCFCE7', color: '#166534' }}
                            >
                              <Check className="h-3 w-3" />
                              Скопировано
                            </span>
                          )}
                          {canEdit && isAdminUnlocked && (
                            <button
                              type="button"
                              data-canvas-id={`cancel-row-${item.id}-edit-btn`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsCancelAddMode(false);
                                setCancelModalItem(item);
                                setCancelModalCategory(item.category);
                                setCancelModalText(item.text);
                                setCancelModalTag(item.tag || '');
                              }}
                              title="Редактировать"
                              className="rounded-lg p-1 opacity-0 transition-opacity hover:bg-black/5 group-hover:opacity-100 focus:opacity-100"
                              style={{ color: THEME.mutedText }}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                data-canvas-id="cancellations-col-additional"
                className="flex flex-col rounded-2xl border p-2.5"
                style={{
                  backgroundColor: THEME.lane,
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.08)',
                }}
              >
                <div
                  data-canvas-id="cancellations-col-additional-header"
                  className="mb-2.5 rounded-xl px-3.5 py-2.5 text-xs font-bold uppercase tracking-wide"
                  style={{
                    backgroundColor: isDark ? '#1B2D4A' : '#BAE6FD',
                    color: isDark ? '#93C5FD' : '#0369A1',
                    border: isDark ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid rgba(2, 132, 199, 0.25)',
                  }}
                >
                  ДОПОЛНИТЕЛЬНЫЙ ДОКУМЕНТ (МК / ВНЖ / РВП)
                </div>
                <div data-canvas-id="cancellations-col-additional-list" className="flex flex-col gap-1.5">
                  {additionalCancelReasons.map((item) => {
                    const isCopied = cancelCopiedId === item.id;
                    return (
                      <div
                        key={item.id}
                        data-canvas-id={`cancel-row-${item.id}`}
                        draggable={isSortMode}
                        onDragStart={() => isSortMode && setDraggedItemId(item.id)}
                        onDragOver={(e) => {
                          if (!isSortMode) return;
                          e.preventDefault();
                          if (dragOverItemId !== item.id) setDragOverItemId(item.id);
                        }}
                        onDragLeave={() => {
                          if (isSortMode && dragOverItemId === item.id) setDragOverItemId(null);
                        }}
                        onDrop={(e) => {
                          if (!isSortMode) return;
                          e.preventDefault();
                          handleDropCancel(item.id, 'additional');
                        }}
                        onDragEnd={() => {
                          setDraggedItemId(null);
                          setDragOverItemId(null);
                        }}
                        onClick={() => {
                          if (isSortMode) return;
                          handleCopyCancel(item);
                        }}
                        className={`group flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition-all hover:shadow-sm ${
                          isSortMode ? 'cursor-grab active:cursor-grabbing border-dashed' : 'cursor-pointer'
                        }`}
                        style={{
                          backgroundColor: THEME.card,
                          borderColor: isSortMode && dragOverItemId === item.id
                            ? THEME.primary
                            : isCopied
                            ? '#22C55E'
                            : (isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)'),
                          ...(isSortMode && dragOverItemId === item.id
                            ? { boxShadow: `0 0 0 2px ${THEME.primary}` }
                            : {}),
                        }}
                      >
                        <div data-canvas-id={`cancel-row-${item.id}-content`} className="flex items-center gap-2">
                          {isSortMode && (
                            <GripVertical className="h-3.5 w-3.5 shrink-0 opacity-60" style={{ color: THEME.mutedText }} />
                          )}
                          <span
                            data-canvas-id={`cancel-row-${item.id}-text`}
                            className="leading-snug"
                            style={{ color: THEME.fg }}
                          >
                            {renderHighlighted(item.text, cancelSearchQuery)}
                          </span>
                        </div>
                        <div data-canvas-id={`cancel-row-${item.id}-actions`} className="flex shrink-0 items-center gap-1.5">
                          {isCopied && (
                            <span
                              data-canvas-id={`cancel-row-${item.id}-copied-badge`}
                              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold"
                              style={{ backgroundColor: '#DCFCE7', color: '#166534' }}
                            >
                              <Check className="h-3 w-3" />
                              Скопировано
                            </span>
                          )}
                          {canEdit && isAdminUnlocked && (
                            <button
                              type="button"
                              data-canvas-id={`cancel-row-${item.id}-edit-btn`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsCancelAddMode(false);
                                setCancelModalItem(item);
                                setCancelModalCategory(item.category);
                                setCancelModalText(item.text);
                                setCancelModalTag(item.tag || '');
                              }}
                              title="Редактировать"
                              className="rounded-lg p-1 opacity-0 transition-opacity hover:bg-black/5 group-hover:opacity-100 focus:opacity-100"
                              style={{ color: THEME.mutedText }}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              data-canvas-id="cancellations-bottom-section"
              className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              style={{
                borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)',
              }}
            >
              {canInsert && isAdminUnlocked && (
                <button
                  type="button"
                  data-canvas-id="add-cancel-reason-btn"
                  onClick={() => {
                    setIsCancelAddMode(true);
                    setCancelModalItem(null);
                    setCancelModalCategory('passport');
                    setCancelModalText('');
                    setCancelModalTag('');
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: THEME.primary,
                    color: THEME.primaryFg,
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span data-canvas-id="add-cancel-reason-text">Добавить шаблон</span>
                </button>
              )}
              <p
                data-canvas-id="cancel-footer-contact-note"
                className="ml-auto text-xs"
                style={{ color: THEME.mutedText }}
              >
                <span data-canvas-id="cancel-footer-contact-label">
                  По всем вопросам и предложениям новых шаблонов:{' '}
                </span>
                <button
                  type="button"
                  data-canvas-id="cancel-footer-contact-link"
                  onClick={() =>
                    followLink &&
                    followLink('https://mail.google.com/chat/u/0/#chat/dm?email=sugrigoryev@web-zaim.ru')
                  }
                  className="font-medium underline hover:opacity-80"
                  style={{ color: THEME.primary }}
                >
                  Григорьев Сергей Юрьевич
                </button>
              </p>
            </div>

          </div>
        )}

        {isBulkMode && (
          <div
            data-canvas-id="bulk-action-bar"
            className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 flex-wrap items-center gap-2 rounded-2xl border px-4 py-2.5 shadow-2xl"
            style={{
              backgroundColor: THEME.card,
              borderColor: THEME.primary,
              color: THEME.fg,
            }}
          >
            <span data-canvas-id="bulk-action-count" className="text-xs font-bold">
              Выбрано: {selectedBulkIds.length}
            </span>

            <button
              type="button"
              data-canvas-id="bulk-select-all-btn"
              onClick={handleBulkSelectAll}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors hover:opacity-80"
              style={{
                backgroundColor: THEME.lane,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
                color: THEME.fg,
              }}
            >
              <span data-canvas-id="bulk-select-all-text">Выбрать все</span>
            </button>

            <button
              type="button"
              data-canvas-id="bulk-clear-selection-btn"
              onClick={() => setSelectedBulkIds([])}
              disabled={selectedBulkIds.length === 0}
              className="rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors disabled:opacity-40"
              style={{
                backgroundColor: THEME.lane,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
                color: THEME.fg,
              }}
            >
              <span data-canvas-id="bulk-clear-selection-text">Снять выделение</span>
            </button>

            <button
              type="button"
              data-canvas-id="bulk-open-modal-btn"
              disabled={selectedBulkIds.length === 0}
              onClick={() => {
                setBulkColorAction('keep');
                setBulkTagAction('keep');
                setBulkTagValue('');
                setIsBulkModalOpen(true);
              }}
              className="rounded-lg px-3 py-1.5 text-xs font-bold transition-colors disabled:opacity-40"
              style={{
                backgroundColor: THEME.primary,
                color: THEME.primaryFg,
              }}
            >
              <span data-canvas-id="bulk-open-modal-text">Изменить цвет / тег</span>
            </button>

            <button
              type="button"
              data-canvas-id="bulk-done-btn"
              onClick={() => setIsBulkMode(false)}
              className="rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
                color: THEME.fg,
              }}
            >
              <span data-canvas-id="bulk-done-text">Готово</span>
            </button>
          </div>
        )}

        {isBulkModalOpen && (
          <div
            data-canvas-id="bulk-edit-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="bulk-edit-modal"
              onSubmit={handleApplyBulkEdit}
              className="w-full max-w-xl rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="bulk-edit-modal-header" className="mb-4 flex items-center justify-between gap-2">
                <h3 data-canvas-id="bulk-edit-modal-title" className="text-base font-bold">
                  Массовое редактирование ({selectedBulkIds.length})
                </h3>
                <button
                  type="button"
                  data-canvas-id="bulk-edit-modal-close-btn"
                  onClick={() => setIsBulkModalOpen(false)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="bulk-edit-field-color" className="mb-4">
                <label
                  data-canvas-id="bulk-edit-label-color"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Цвет карточек
                </label>
                <div data-canvas-id="bulk-edit-color-grid" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    data-canvas-id="bulk-edit-color-keep"
                    onClick={() => setBulkColorAction('keep')}
                    className="rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all"
                    style={{
                      backgroundColor: bulkColorAction === 'keep' ? THEME.primary : THEME.lane,
                      borderColor: bulkColorAction === 'keep' ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: bulkColorAction === 'keep' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id="bulk-edit-color-keep-text">Не менять цвет</span>
                  </button>
                  <button
                    type="button"
                    data-canvas-id="bulk-edit-color-none"
                    onClick={() => setBulkColorAction('none')}
                    className="rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all"
                    style={{
                      backgroundColor: bulkColorAction === 'none' ? THEME.primary : THEME.card,
                      borderColor: bulkColorAction === 'none' ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: bulkColorAction === 'none' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id="bulk-edit-color-none-text">Сбросить цвет (Без цвета)</span>
                  </button>
                  {TEMPLATE_COLORS.map((c) => {
                    const selected = bulkColorAction === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        data-canvas-id={`bulk-edit-color-${c.id}`}
                        onClick={() => setBulkColorAction(c.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium transition-all"
                        style={{
                          background: c.bg,
                          borderColor: selected ? THEME.fg : c.border,
                          boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                          color: '#0F172A',
                        }}
                      >
                        <span
                          data-canvas-id={`bulk-edit-color-${c.id}-dot`}
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: c.dot }}
                        />
                        <span data-canvas-id={`bulk-edit-color-${c.id}-label`}>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div data-canvas-id="bulk-edit-field-tag-action" className="mb-4">
                <label
                  data-canvas-id="bulk-edit-label-tag-action"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Действие с тегами
                </label>
                <div data-canvas-id="bulk-edit-tag-actions-grid" className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'keep', label: 'Не менять теги' },
                    { id: 'add', label: 'Добавить к существующим' },
                    { id: 'replace', label: 'Заменить на новые' },
                    { id: 'clear', label: 'Очистить все теги' },
                  ].map((opt) => {
                    const active = bulkTagAction === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        data-canvas-id={`bulk-edit-tag-action-${opt.id}`}
                        onClick={() => setBulkTagAction(opt.id)}
                        className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors"
                        style={{
                          backgroundColor: active ? THEME.primary : THEME.lane,
                          borderColor: active ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)'),
                          color: active ? THEME.primaryFg : THEME.fg,
                        }}
                      >
                        <span data-canvas-id={`bulk-edit-tag-action-${opt.id}-text`}>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {(bulkTagAction === 'add' || bulkTagAction === 'replace') && (
                <div data-canvas-id="bulk-edit-field-tag-value" className="mb-5">
                  <label
                    data-canvas-id="bulk-edit-label-tag-value"
                    className="mb-1.5 block text-xs font-semibold"
                    style={{ color: THEME.mutedText }}
                  >
                    Теги (через запятую)
                  </label>
                  <input
                    type="text"
                    data-canvas-id="bulk-edit-input-tag-value"
                    value={bulkTagValue}
                    onChange={(e) => setBulkTagValue(e.target.value)}
                    placeholder="Например: паспорт, блокировка, отказ…"
                    className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                    style={{
                      backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                      borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                      color: THEME.fg,
                    }}
                  />
                  {(activeTab === 'templates' ? availableTags : activeTab === 'nonresidents' ? nonresAvailableTags : liteAvailableTags).length > 0 && (
                    <div
                      data-canvas-id="bulk-edit-tag-suggestions"
                      className="mt-2 flex flex-wrap items-center gap-1.5"
                    >
                      {(activeTab === 'templates' ? availableTags : activeTab === 'nonresidents' ? nonresAvailableTags : liteAvailableTags).map((t) => {
                        const currentTags = bulkTagValue
                          .split(',')
                          .map((item) => item.trim())
                          .filter(Boolean);
                        const isSelected = currentTags.includes(t.name);
                        const slug = encodeURIComponent(t.name);
                        return (
                          <button
                            key={t.name}
                            type="button"
                            data-canvas-id={`bulk-edit-tag-suggestion-${slug}`}
                            onClick={() => {
                              const nextTags = isSelected
                                ? currentTags.filter((item) => item !== t.name)
                                : [...currentTags, t.name];
                              setBulkTagValue(nextTags.join(', '));
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                            style={{
                              backgroundColor: isSelected ? THEME.primary : THEME.lane,
                              borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                              color: isSelected ? THEME.primaryFg : THEME.fg,
                            }}
                          >
                            <Tag className="h-3 w-3" />
                            <span data-canvas-id={`bulk-edit-tag-suggestion-${slug}-label`}>
                              {renderTagWithFlag(t.name)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              <div data-canvas-id="bulk-edit-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="bulk-edit-modal-cancel-btn"
                  onClick={() => setIsBulkModalOpen(false)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  <span data-canvas-id="bulk-edit-modal-cancel-text">Отмена</span>
                </button>
                <button
                  type="submit"
                  data-canvas-id="bulk-edit-modal-apply-btn"
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                >
                  <span data-canvas-id="bulk-edit-modal-apply-text">Применить</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {copyFallbackText !== null && (
          <div
            data-canvas-id="copy-fallback-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <div
              data-canvas-id="copy-fallback-modal"
              className="w-full max-w-lg rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="copy-fallback-header" className="mb-3 flex items-center justify-between">
                <h3 data-canvas-id="copy-fallback-title" className="text-sm font-bold">
                  Нажмите Ctrl+C (или Cmd+C) для копирования
                </h3>
                <button
                  type="button"
                  data-canvas-id="copy-fallback-close-btn"
                  onClick={() => setCopyFallbackText(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <textarea
                ref={fallbackRef}
                data-canvas-id="copy-fallback-textarea"
                readOnly
                value={copyFallbackText}
                rows={6}
                className="w-full rounded-xl border p-3 text-sm outline-none"
                style={{
                  backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                  color: THEME.fg,
                }}
              />
            </div>
          </div>
        )}

        {isAddOpen && (
          <div
            data-canvas-id="add-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="add-modal-form"
              onSubmit={handleCreateTemplate}
              className="w-full max-w-xl rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="add-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="add-modal-title-group">
                  <h3 data-canvas-id="add-modal-title" className="text-base font-bold">
                    Новый шаблон ответа
                  </h3>
                  <p
                    data-canvas-id="add-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование и создание доступно только владельцу/редактору
                  </p>
                  
                </div>
                <button
                  type="button"
                  data-canvas-id="add-modal-close-btn"
                  onClick={() => setIsAddOpen(false)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="add-modal-field-title" className="mb-4">
                <label
                  data-canvas-id="add-modal-label-title"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Название шаблона
                </label>
                <input
                  type="text"
                  data-canvas-id="add-modal-input-title"
                  value={addTitle}
                  onChange={(e) => setAddTitle(e.target.value)}
                  required
                  placeholder="Например: СЕЛФИ И 2-3"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="add-modal-field-body" className="mb-4">
                <label
                  data-canvas-id="add-modal-label-body"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст ответа
                </label>
                <textarea
                  data-canvas-id="add-modal-input-body"
                  value={addBody}
                  onChange={(e) => setAddBody(e.target.value)}
                  required
                  rows={6}
                  placeholder="Введите текст шаблона…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="add-modal-field-tag" className="mb-4">
                <label
                  data-canvas-id="add-modal-label-tag"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Скрытый тег для поиска
                </label>
                <input
                  type="text"
                  data-canvas-id="add-modal-input-tag"
                  value={addTag}
                  onChange={(e) => setAddTag(e.target.value)}
                  placeholder="Например: паспорт, блокировка, отказ…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
                {availableTags.length > 0 && (
                  <div
                    data-canvas-id="add-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {availableTags.map((t) => {
                      const currentTags = addTag
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isSelected = currentTags.includes(t.name);
                      const slug = encodeURIComponent(t.name);
                      return (
                        <button
                          key={t.name}
                          type="button"
                          data-canvas-id={`add-modal-tag-suggestion-${slug}`}
                          onClick={() => {
                            const nextTags = isSelected
                              ? currentTags.filter((item) => item !== t.name)
                              : [...currentTags, t.name];
                            setAddTag(nextTags.join(', '));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? THEME.primary : THEME.lane,
                            borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                            color: isSelected ? THEME.primaryFg : THEME.fg,
                          }}
                        >
                          <Tag className="h-3 w-3" />
                          <span data-canvas-id={`add-modal-tag-suggestion-${slug}-label`}>
                            {renderTagWithFlag(t.name)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div data-canvas-id="add-modal-field-color" className="mb-5">
                <label
                  data-canvas-id="add-modal-label-color"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Цвет шаблона
                </label>
                <div data-canvas-id="add-modal-color-grid" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    data-canvas-id="add-modal-color-none"
                    onClick={() => setAddColor('')}
                    className="rounded-lg border px-2 py-1 text-[11px] font-medium transition-all"
                    style={{
                      backgroundColor: !addColor ? THEME.lane : THEME.card,
                      borderColor: !addColor ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: THEME.fg,
                    }}
                  >
                    <span data-canvas-id="add-modal-color-none-text">Без цвета</span>
                  </button>
                  {TEMPLATE_COLORS.map((c) => {
                    const selected = addColor === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        data-canvas-id={`add-modal-color-${c.id}`}
                        onClick={() => setAddColor(c.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium transition-all"
                        style={{
                          background: c.bg,
                          borderColor: selected ? THEME.fg : c.border,
                          boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                          color: '#0F172A',
                        }}
                      >
                        <span
                          data-canvas-id={`add-modal-color-${c.id}-dot`}
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: c.dot }}
                        />
                        <span data-canvas-id={`add-modal-color-${c.id}-label`}>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div data-canvas-id="add-modal-field-new" className="mb-5">
                <label
                  data-canvas-id="add-modal-new-label"
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: addIsNew ? 'rgba(34, 197, 94, 0.12)' : (isDark ? '#0F172A' : '#FFFFFF'),
                    borderColor: addIsNew ? '#22C55E' : (isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)'),
                    color: THEME.fg,
                  }}
                >
                  <input
                    type="checkbox"
                    data-canvas-id="add-modal-new-checkbox"
                    checked={addIsNew}
                    onChange={(e) => setAddIsNew(e.target.checked)}
                    className="h-4 w-4 accent-green-500"
                  />
                  <span data-canvas-id="add-modal-new-text">Новый шаблон</span>
                </label>
              </div>

              <div data-canvas-id="add-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="add-modal-cancel-btn"
                  onClick={() => setIsAddOpen(false)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  <span data-canvas-id="add-modal-cancel-text">Отмена</span>
                </button>
                <button
                  type="submit"
                  data-canvas-id="add-modal-save-btn"
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                >
                  <span data-canvas-id="add-modal-save-text">{isCreatingTemplate ? 'Сохранение…' : 'Создать'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {editingItem && (
          <div
            data-canvas-id="edit-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="edit-modal-form"
              onSubmit={handleSaveEdit}
              className="w-full max-w-xl rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="edit-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="edit-modal-title-group">
                  <h3 data-canvas-id="edit-modal-title" className="text-base font-bold">
                    Редактировать шаблон
                  </h3>
                  <p
                    data-canvas-id="edit-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование и создание доступно только владельцу/редактору
                  </p>
                </div>
                <button
                  type="button"
                  data-canvas-id="edit-modal-close-btn"
                  onClick={() => setEditingItem(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="edit-modal-field-title" className="mb-4">
                <label
                  data-canvas-id="edit-modal-label-title"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Название шаблона
                </label>
                <input
                  type="text"
                  data-canvas-id="edit-modal-input-title"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="edit-modal-field-body" className="mb-4">
                <label
                  data-canvas-id="edit-modal-label-body"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст ответа
                </label>
                <textarea
                  data-canvas-id="edit-modal-input-body"
                  value={editBody}
                  onChange={(e) => setEditBody(e.target.value)}
                  required
                  rows={6}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="edit-modal-field-tag" className="mb-4">
                <label
                  data-canvas-id="edit-modal-label-tag"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Скрытый тег для поиска
                </label>
                <input
                  type="text"
                  data-canvas-id="edit-modal-input-tag"
                  value={editTag}
                  onChange={(e) => setEditTag(e.target.value)}
                  placeholder="Например: паспорт, блокировка, отказ…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
                {availableTags.length > 0 && (
                  <div
                    data-canvas-id="edit-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {availableTags.map((t) => {
                      const currentTags = editTag
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isSelected = currentTags.includes(t.name);
                      const slug = encodeURIComponent(t.name);
                      return (
                        <button
                          key={t.name}
                          type="button"
                          data-canvas-id={`edit-modal-tag-suggestion-${slug}`}
                          onClick={() => {
                            const nextTags = isSelected
                              ? currentTags.filter((item) => item !== t.name)
                              : [...currentTags, t.name];
                            setEditTag(nextTags.join(', '));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? THEME.primary : THEME.lane,
                            borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                            color: isSelected ? THEME.primaryFg : THEME.fg,
                          }}
                        >
                          <Tag className="h-3 w-3" />
                          <span data-canvas-id={`edit-modal-tag-suggestion-${slug}-label`}>
                            {renderTagWithFlag(t.name)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {editTag.trim() && (
                <div data-canvas-id="edit-modal-tag-color-section" className="mb-4">
                  <label
                    data-canvas-id="edit-modal-tag-color-label"
                    className="mb-1.5 block text-xs font-semibold"
                    style={{ color: THEME.mutedText }}
                  >
                    Цвет тега в фильтрах
                  </label>
                  <div data-canvas-id="edit-modal-tag-color-list" className="flex flex-col gap-2">
                    {editTag
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .map((tagName) => {
                        const currentTagColor = tagColorsMap[tagName] || '';
                        const slug = encodeURIComponent(tagName);
                        return (
                          <div
                            key={tagName}
                            data-canvas-id={`edit-modal-tag-color-row-${slug}`}
                            className="flex flex-wrap items-center gap-1.5"
                          >
                            <span
                              data-canvas-id={`edit-modal-tag-color-name-${slug}`}
                              className="mr-1 text-xs font-semibold"
                              style={{ color: THEME.fg }}
                            >
                              {tagName}:
                            </span>
                            <button
                              type="button"
                              data-canvas-id={`edit-modal-tag-color-${slug}-none`}
                              onClick={() => handleSetTagColor(tagName, '')}
                              className="rounded-lg border px-2 py-0.5 text-[11px] font-medium"
                              style={{
                                backgroundColor: !currentTagColor ? THEME.lane : THEME.card,
                                borderColor: !currentTagColor ? THEME.primary : (isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15, 23, 42, 0.15)'),
                                color: THEME.fg,
                              }}
                            >
                              Сброс
                            </button>
                            {TEMPLATE_COLORS.map((c) => {
                              const selected = currentTagColor === c.id;
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  data-canvas-id={`edit-modal-tag-color-${slug}-${c.id}`}
                                  onClick={() => handleSetTagColor(tagName, c.id)}
                                  title={c.label}
                                  className="inline-flex items-center gap-1 rounded-lg border px-1.5 py-0.5 text-[11px]"
                                  style={{
                                    background: c.bg,
                                    borderColor: selected ? THEME.fg : c.border,
                                    boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                                    color: '#0F172A',
                                  }}
                                >
                                  <span
                                    data-canvas-id={`edit-modal-tag-color-${slug}-${c.id}-dot`}
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ background: c.dot }}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}

              <div data-canvas-id="edit-modal-field-color" className="mb-5">
                <label
                  data-canvas-id="edit-modal-label-color"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Цвет шаблона
                </label>
                <div data-canvas-id="edit-modal-color-grid" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    data-canvas-id="edit-modal-color-none"
                    onClick={() => setEditColor('')}
                    className="rounded-lg border px-2 py-1 text-[11px] font-medium transition-all"
                    style={{
                      backgroundColor: !editColor ? THEME.lane : THEME.card,
                      borderColor: !editColor ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: THEME.fg,
                    }}
                  >
                    <span data-canvas-id="edit-modal-color-none-text">Без цвета</span>
                  </button>
                  {TEMPLATE_COLORS.map((c) => {
                    const selected = editColor === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        data-canvas-id={`edit-modal-color-${c.id}`}
                        onClick={() => setEditColor(c.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium transition-all"
                        style={{
                          background: c.bg,
                          borderColor: selected ? THEME.fg : c.border,
                          boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                          color: '#0F172A',
                        }}
                      >
                        <span
                          data-canvas-id={`edit-modal-color-${c.id}-dot`}
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: c.dot }}
                        />
                        <span data-canvas-id={`edit-modal-color-${c.id}-label`}>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div data-canvas-id="edit-modal-field-new" className="mb-5">
                <label
                  data-canvas-id="edit-modal-new-label"
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: editIsNew ? 'rgba(34, 197, 94, 0.12)' : (isDark ? '#0F172A' : '#FFFFFF'),
                    borderColor: editIsNew ? '#22C55E' : (isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)'),
                    color: THEME.fg,
                  }}
                >
                  <input
                    type="checkbox"
                    data-canvas-id="edit-modal-new-checkbox"
                    checked={editIsNew}
                    onChange={(e) => setEditIsNew(e.target.checked)}
                    className="h-4 w-4 accent-green-500"
                  />
                  <span data-canvas-id="edit-modal-new-text">Новый шаблон</span>
                </label>
              </div>

              <div data-canvas-id="edit-modal-footer" className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  data-canvas-id="edit-modal-delete-btn"
                  onClick={() => setDeletingItem(editingItem)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: THEME.status.danger.bg,
                    color: THEME.status.danger.fg,
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span data-canvas-id="edit-modal-delete-text">Удалить</span>
                </button>
                <div data-canvas-id="edit-modal-footer-actions" className="flex items-center gap-2">
                  <button
                    type="button"
                    data-canvas-id="edit-modal-cancel-btn"
                    onClick={() => setEditingItem(null)}
                    className="rounded-xl border px-4 py-2 text-xs font-semibold"
                    style={{ borderColor: 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                  >
                    <span data-canvas-id="edit-modal-cancel-text">Отмена</span>
                  </button>
                  <button
                    type="submit"
                    data-canvas-id="edit-modal-save-btn"
                    className="rounded-xl px-4 py-2 text-xs font-semibold"
                    style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                  >
                    <span data-canvas-id="edit-modal-save-text">Сохранить</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {deletingItem && (
          <div
            data-canvas-id="delete-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <div
              data-canvas-id="delete-modal"
              className="w-full max-w-md rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="delete-modal-header" className="mb-2 flex items-center justify-between">
                <h3 data-canvas-id="delete-modal-title" className="text-base font-bold">
                  Удалить шаблон?
                </h3>
                <button
                  type="button"
                  data-canvas-id="delete-modal-close-btn"
                  onClick={() => setDeletingItem(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p data-canvas-id="delete-modal-desc" className="mb-5 text-sm" style={{ color: THEME.mutedText }}>
                Шаблон «{deletingItem.title}» будет удалён из таблицы.
              </p>
              <div data-canvas-id="delete-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="delete-modal-cancel-btn"
                  onClick={() => setDeletingItem(null)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  <span data-canvas-id="delete-modal-cancel-text">Отмена</span>
                </button>
                <button
                  type="button"
                  data-canvas-id="delete-modal-confirm-btn"
                  onClick={handleConfirmDelete}
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: THEME.status.danger.fg,
                    color: '#FFFFFF',
                  }}
                >
                  <span data-canvas-id="delete-modal-confirm-text">Удалить</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {(cancelModalItem || isCancelAddMode) && (
          <div
            data-canvas-id="cancel-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="cancel-modal-form"
              onSubmit={handleSaveCancelModal}
              className="w-full max-w-xl rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="cancel-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="cancel-modal-title-group">
                  <h3 data-canvas-id="cancel-modal-title" className="text-base font-bold">
                    {isCancelAddMode ? 'Добавить расшифровку отмены' : 'Редактировать расшифровку'}
                  </h3>
                  <p
                    data-canvas-id="cancel-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование и создание доступно только владельцу/редактору
                  </p>
                </div>
                <button
                  type="button"
                  data-canvas-id="cancel-modal-close-btn"
                  onClick={() => {
                    setCancelModalItem(null);
                    setIsCancelAddMode(false);
                  }}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="cancel-modal-field-category" className="mb-4">
                <label
                  data-canvas-id="cancel-modal-label-category"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  В какой колонке оставить?
                </label>
                <div data-canvas-id="cancel-modal-category-grid" className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-canvas-id="cancel-modal-cat-passport"
                    onClick={() => setCancelModalCategory('passport')}
                    className="rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: cancelModalCategory === 'passport' ? THEME.primary : THEME.lane,
                      borderColor: cancelModalCategory === 'passport' ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)'),
                      color: cancelModalCategory === 'passport' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    Паспортные данные
                  </button>
                  <button
                    type="button"
                    data-canvas-id="cancel-modal-cat-additional"
                    onClick={() => setCancelModalCategory('additional')}
                    className="rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: cancelModalCategory === 'additional' ? THEME.primary : THEME.lane,
                      borderColor: cancelModalCategory === 'additional' ? THEME.primary : (isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)'),
                      color: cancelModalCategory === 'additional' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    Дополнительный документ
                  </button>
                </div>
              </div>

              <div data-canvas-id="cancel-modal-field-text" className="mb-4">
                <label
                  data-canvas-id="cancel-modal-label-text"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст расшифровки
                </label>
                <textarea
                  data-canvas-id="cancel-modal-input-text"
                  value={cancelModalText}
                  onChange={(e) => setCancelModalText(e.target.value)}
                  required
                  rows={4}
                  className="w-full rounded-xl border p-3 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="cancel-modal-field-tag" className="mb-5">
                <label
                  data-canvas-id="cancel-modal-label-tag"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Теги (через запятую)
                </label>
                <input
                  type="text"
                  data-canvas-id="cancel-modal-input-tag"
                  value={cancelModalTag}
                  onChange={(e) => setCancelModalTag(e.target.value)}
                  placeholder="Например: паспорт, МК, селфи…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
                {cancelAvailableTags.length > 0 && (
                  <div
                    data-canvas-id="cancel-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {cancelAvailableTags.map((t) => {
                      const currentTags = cancelModalTag
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isSelected = currentTags.includes(t.name);
                      const slug = encodeURIComponent(t.name);
                      return (
                        <button
                          key={t.name}
                          type="button"
                          data-canvas-id={`cancel-modal-tag-suggestion-${slug}`}
                          onClick={() => {
                            const nextTags = isSelected
                              ? currentTags.filter((item) => item !== t.name)
                              : [...currentTags, t.name];
                            setCancelModalTag(nextTags.join(', '));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? THEME.primary : THEME.lane,
                            borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                            color: isSelected ? THEME.primaryFg : THEME.fg,
                          }}
                        >
                          <Tag className="h-3 w-3" />
                          <span>{renderTagWithFlag(t.name)}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div data-canvas-id="cancel-modal-footer" className="flex items-center justify-between gap-2">
                {!isCancelAddMode && cancelModalItem ? (
                  <button
                    type="button"
                    data-canvas-id="cancel-modal-delete-btn"
                    onClick={() => setCancelDeletingItem(cancelModalItem)}
                    className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: THEME.status.danger.bg,
                      color: THEME.status.danger.fg,
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Удалить</span>
                  </button>
                ) : (
                  <span data-canvas-id="cancel-modal-spacer" />
                )}
                <div data-canvas-id="cancel-modal-footer-actions" className="flex items-center gap-2">
                  <button
                    type="button"
                    data-canvas-id="cancel-modal-cancel-btn"
                    onClick={() => {
                      setCancelModalItem(null);
                      setIsCancelAddMode(false);
                    }}
                    className="rounded-xl border px-4 py-2 text-xs font-semibold"
                    style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    data-canvas-id="cancel-modal-save-btn"
                    className="rounded-xl px-4 py-2 text-xs font-semibold"
                    style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                  >
                    {isCancelAddMode ? 'Создать' : 'Сохранить'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {cancelDeletingItem && (
          <div
            data-canvas-id="cancel-delete-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <div
              data-canvas-id="cancel-delete-modal"
              className="w-full max-w-md rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="cancel-delete-modal-header" className="mb-2 flex items-center justify-between">
                <h3 data-canvas-id="cancel-delete-modal-title" className="text-base font-bold">
                  Удалить расшифровку?
                </h3>
                <button
                  type="button"
                  data-canvas-id="cancel-delete-modal-close-btn"
                  onClick={() => setCancelDeletingItem(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p data-canvas-id="cancel-delete-modal-desc" className="mb-5 text-sm" style={{ color: THEME.mutedText }}>
                Эта расшифровка будет удалена из списка.
              </p>
              <div data-canvas-id="cancel-delete-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="cancel-delete-modal-cancel-btn"
                  onClick={() => setCancelDeletingItem(null)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  Отмена
                </button>
                <button
                  type="button"
                  data-canvas-id="cancel-delete-modal-confirm-btn"
                  onClick={handleConfirmDeleteCancel}
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: THEME.status.danger.fg,
                    color: '#FFFFFF',
                  }}
                >
                  Удалить
                </button>
              </div>
            </div>
          </div>
        )}

        {isNonresAddOpen && (
          <div
            data-canvas-id="nonres-add-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="nonres-add-modal-form"
              onSubmit={handleCreateNonresTemplate}
              className="w-full max-w-xl rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="nonres-add-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="nonres-add-modal-title-group">
                  <h3 data-canvas-id="nonres-add-modal-title" className="text-base font-bold">
                    Новый шаблон (нерезиденты)
                  </h3>
                  <p
                    data-canvas-id="nonres-add-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование и создание доступно только владельцу/редактору
                  </p>
                </div>
                <button
                  type="button"
                  data-canvas-id="nonres-add-modal-close-btn"
                  onClick={() => setIsNonresAddOpen(false)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="nonres-add-modal-field-title" className="mb-4">
                <label
                  data-canvas-id="nonres-add-modal-label-title"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Название шаблона
                </label>
                <input
                  type="text"
                  data-canvas-id="nonres-add-modal-input-title"
                  value={nonresAddTitle}
                  onChange={(e) => setNonresAddTitle(e.target.value)}
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="nonres-add-modal-field-body" className="mb-4">
                <label
                  data-canvas-id="nonres-add-modal-label-body"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст ответа
                </label>
                <textarea
                  data-canvas-id="nonres-add-modal-input-body"
                  value={nonresAddBody}
                  onChange={(e) => setNonresAddBody(e.target.value)}
                  required
                  rows={6}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="nonres-add-modal-field-tag" className="mb-4">
                <label
                  data-canvas-id="nonres-add-modal-label-tag"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Скрытый тег для поиска
                </label>
                <input
                  type="text"
                  data-canvas-id="nonres-add-modal-input-tag"
                  value={nonresAddTag}
                  onChange={(e) => setNonresAddTag(e.target.value)}
                  placeholder="Например: Узбекистан, Кыргызстан, ВНЖ…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
                {nonresAvailableTags.length > 0 && (
                  <div
                    data-canvas-id="nonres-add-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {nonresAvailableTags.map((t) => {
                      const currentTags = nonresAddTag
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isSelected = currentTags.includes(t.name);
                      const slug = encodeURIComponent(t.name);
                      return (
                        <button
                          key={t.name}
                          type="button"
                          data-canvas-id={`nonres-add-modal-tag-suggestion-${slug}`}
                          onClick={() => {
                            const nextTags = isSelected
                              ? currentTags.filter((item) => item !== t.name)
                              : [...currentTags, t.name];
                            setNonresAddTag(nextTags.join(', '));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? THEME.primary : THEME.lane,
                            borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                            color: isSelected ? THEME.primaryFg : THEME.fg,
                          }}
                        >
                          <Tag className="h-3 w-3" />
                          <span data-canvas-id={`nonres-add-modal-tag-suggestion-${slug}-label`}>
                            {renderTagWithFlag(t.name)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div data-canvas-id="nonres-add-modal-field-color" className="mb-4">
                <label
                  data-canvas-id="nonres-add-modal-label-color"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Цвет шаблона
                </label>
                <div data-canvas-id="nonres-add-modal-color-grid" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    data-canvas-id="nonres-add-modal-color-none"
                    onClick={() => setNonresAddColor('')}
                    className="rounded-lg border px-2 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: !nonresAddColor ? THEME.lane : THEME.card,
                      borderColor: !nonresAddColor ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: THEME.fg,
                    }}
                  >
                    Без цвета
                  </button>
                  {TEMPLATE_COLORS.map((c) => {
                    const selected = nonresAddColor === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        data-canvas-id={`nonres-add-modal-color-${c.id}`}
                        onClick={() => setNonresAddColor(c.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium"
                        style={{
                          background: c.bg,
                          borderColor: selected ? THEME.fg : c.border,
                          boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                          color: '#0F172A',
                        }}
                      >
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.dot }} />
                        <span>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div data-canvas-id="nonres-add-modal-field-new" className="mb-5">
                <label
                  data-canvas-id="nonres-add-modal-new-label"
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: nonresAddIsNew ? 'rgba(34, 197, 94, 0.12)' : (isDark ? '#0F172A' : '#FFFFFF'),
                    borderColor: nonresAddIsNew ? '#22C55E' : (isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)'),
                    color: THEME.fg,
                  }}
                >
                  <input
                    type="checkbox"
                    data-canvas-id="nonres-add-modal-new-checkbox"
                    checked={nonresAddIsNew}
                    onChange={(e) => setNonresAddIsNew(e.target.checked)}
                    className="h-4 w-4 accent-green-500"
                  />
                  <span>Новый шаблон</span>
                </label>
              </div>

              <div data-canvas-id="nonres-add-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="nonres-add-modal-cancel-btn"
                  onClick={() => setIsNonresAddOpen(false)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  data-canvas-id="nonres-add-modal-save-btn"
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                >
                  Создать
                </button>
              </div>
            </form>
          </div>
        )}

        {nonresEditingItem && (
          <div
            data-canvas-id="nonres-edit-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="nonres-edit-modal-form"
              onSubmit={handleSaveNonresEdit}
              className="w-full max-w-xl rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="nonres-edit-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="nonres-edit-modal-title-group">
                  <h3 data-canvas-id="nonres-edit-modal-title" className="text-base font-bold">
                    Редактировать шаблон (нерезиденты)
                  </h3>
                  <p
                    data-canvas-id="nonres-edit-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование и создание доступно только владельцу/редактору
                  </p>
                </div>
                <button
                  type="button"
                  data-canvas-id="nonres-edit-modal-close-btn"
                  onClick={() => setNonresEditingItem(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="nonres-edit-modal-field-title" className="mb-4">
                <label
                  data-canvas-id="nonres-edit-modal-label-title"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Название шаблона
                </label>
                <input
                  type="text"
                  data-canvas-id="nonres-edit-modal-input-title"
                  value={nonresEditTitle}
                  onChange={(e) => setNonresEditTitle(e.target.value)}
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="nonres-edit-modal-field-body" className="mb-4">
                <label
                  data-canvas-id="nonres-edit-modal-label-body"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст ответа
                </label>
                <textarea
                  data-canvas-id="nonres-edit-modal-input-body"
                  value={nonresEditBody}
                  onChange={(e) => setNonresEditBody(e.target.value)}
                  required
                  rows={6}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="nonres-edit-modal-field-tag" className="mb-4">
                <label
                  data-canvas-id="nonres-edit-modal-label-tag"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Скрытый тег для поиска
                </label>
                <input
                  type="text"
                  data-canvas-id="nonres-edit-modal-input-tag"
                  value={nonresEditTag}
                  onChange={(e) => setNonresEditTag(e.target.value)}
                  placeholder="Например: Узбекистан, Кыргызстан, ВНЖ…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
                {nonresAvailableTags.length > 0 && (
                  <div
                    data-canvas-id="nonres-edit-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {nonresAvailableTags.map((t) => {
                      const currentTags = nonresEditTag
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isSelected = currentTags.includes(t.name);
                      const slug = encodeURIComponent(t.name);
                      return (
                        <button
                          key={t.name}
                          type="button"
                          data-canvas-id={`nonres-edit-modal-tag-suggestion-${slug}`}
                          onClick={() => {
                            const nextTags = isSelected
                              ? currentTags.filter((item) => item !== t.name)
                              : [...currentTags, t.name];
                            setNonresEditTag(nextTags.join(', '));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? THEME.primary : THEME.lane,
                            borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                            color: isSelected ? THEME.primaryFg : THEME.fg,
                          }}
                        >
                          <Tag className="h-3 w-3" />
                          <span data-canvas-id={`nonres-edit-modal-tag-suggestion-${slug}-label`}>
                            {renderTagWithFlag(t.name)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {nonresEditTag.trim() && (
                <div data-canvas-id="nonres-edit-modal-tag-color-section" className="mb-4">
                  <label
                    data-canvas-id="nonres-edit-modal-tag-color-label"
                    className="mb-1.5 block text-xs font-semibold"
                    style={{ color: THEME.mutedText }}
                  >
                    Цвет тега в фильтрах
                  </label>
                  <div data-canvas-id="nonres-edit-modal-tag-color-list" className="flex flex-col gap-2">
                    {nonresEditTag
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .map((tagName) => {
                        const currentTagColor = tagColorsMap[tagName] || '';
                        const slug = encodeURIComponent(tagName);
                        return (
                          <div
                            key={tagName}
                            data-canvas-id={`nonres-edit-modal-tag-color-row-${slug}`}
                            className="flex flex-wrap items-center gap-1.5"
                          >
                            <span
                              data-canvas-id={`nonres-edit-modal-tag-color-name-${slug}`}
                              className="mr-1 text-xs font-semibold"
                              style={{ color: THEME.fg }}
                            >
                              {tagName}:
                            </span>
                            <button
                              type="button"
                              data-canvas-id={`nonres-edit-modal-tag-color-${slug}-none`}
                              onClick={() => handleSetTagColor(tagName, '')}
                              className="rounded-lg border px-2 py-0.5 text-[11px] font-medium"
                              style={{
                                backgroundColor: !currentTagColor ? THEME.lane : THEME.card,
                                borderColor: !currentTagColor ? THEME.primary : (isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15, 23, 42, 0.15)'),
                                color: THEME.fg,
                              }}
                            >
                              Сброс
                            </button>
                            {TEMPLATE_COLORS.map((c) => {
                              const selected = currentTagColor === c.id;
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  data-canvas-id={`nonres-edit-modal-tag-color-${slug}-${c.id}`}
                                  onClick={() => handleSetTagColor(tagName, c.id)}
                                  title={c.label}
                                  className="inline-flex items-center gap-1 rounded-lg border px-1.5 py-0.5 text-[11px]"
                                  style={{
                                    background: c.bg,
                                    borderColor: selected ? THEME.fg : c.border,
                                    boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                                    color: '#0F172A',
                                  }}
                                >
                                  <span
                                    data-canvas-id={`nonres-edit-modal-tag-color-${slug}-${c.id}-dot`}
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ background: c.dot }}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}

              <div data-canvas-id="nonres-edit-modal-field-color" className="mb-5">
                <label
                  data-canvas-id="nonres-edit-modal-label-color"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Цвет шаблона
                </label>
                <div data-canvas-id="nonres-edit-modal-color-grid" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    data-canvas-id="nonres-edit-modal-color-none"
                    onClick={() => setNonresEditColor('')}
                    className="rounded-lg border px-2 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: !nonresEditColor ? THEME.lane : THEME.card,
                      borderColor: !nonresEditColor ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: THEME.fg,
                    }}
                  >
                    Без цвета
                  </button>
                  {TEMPLATE_COLORS.map((c) => {
                    const selected = nonresEditColor === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        data-canvas-id={`nonres-edit-modal-color-${c.id}`}
                        onClick={() => setNonresEditColor(c.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium"
                        style={{
                          background: c.bg,
                          borderColor: selected ? THEME.fg : c.border,
                          boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                          color: '#0F172A',
                        }}
                      >
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.dot }} />
                        <span>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div data-canvas-id="nonres-edit-modal-field-new" className="mb-5">
                <label
                  data-canvas-id="nonres-edit-modal-new-label"
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: nonresEditIsNew ? 'rgba(34, 197, 94, 0.12)' : (isDark ? '#0F172A' : '#FFFFFF'),
                    borderColor: nonresEditIsNew ? '#22C55E' : (isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)'),
                    color: THEME.fg,
                  }}
                >
                  <input
                    type="checkbox"
                    data-canvas-id="nonres-edit-modal-new-checkbox"
                    checked={nonresEditIsNew}
                    onChange={(e) => setNonresEditIsNew(e.target.checked)}
                    className="h-4 w-4 accent-green-500"
                  />
                  <span data-canvas-id="nonres-edit-modal-new-text">Новый шаблон</span>
                </label>
              </div>

              <div data-canvas-id="nonres-edit-modal-footer" className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  data-canvas-id="nonres-edit-modal-delete-btn"
                  onClick={() => setNonresDeletingItem(nonresEditingItem)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: THEME.status.danger.bg,
                    color: THEME.status.danger.fg,
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Удалить</span>
                </button>
                <div data-canvas-id="nonres-edit-modal-footer-actions" className="flex items-center gap-2">
                  <button
                    type="button"
                    data-canvas-id="nonres-edit-modal-cancel-btn"
                    onClick={() => setNonresEditingItem(null)}
                    className="rounded-xl border px-4 py-2 text-xs font-semibold"
                    style={{ borderColor: 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    data-canvas-id="nonres-edit-modal-save-btn"
                    className="rounded-xl px-4 py-2 text-xs font-semibold"
                    style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                  >
                    Сохранить
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {nonresDeletingItem && (
          <div
            data-canvas-id="nonres-delete-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <div
              data-canvas-id="nonres-delete-modal"
              className="w-full max-w-md rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="nonres-delete-modal-header" className="mb-2 flex items-center justify-between">
                <h3 data-canvas-id="nonres-delete-modal-title" className="text-base font-bold">
                  Удалить шаблон?
                </h3>
                <button
                  type="button"
                  data-canvas-id="nonres-delete-modal-close-btn"
                  onClick={() => setNonresDeletingItem(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p data-canvas-id="nonres-delete-modal-desc" className="mb-5 text-sm" style={{ color: THEME.mutedText }}>
                Шаблон «{nonresDeletingItem.title}» будет удалён.
              </p>
              <div data-canvas-id="nonres-delete-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="nonres-delete-modal-cancel-btn"
                  onClick={() => setNonresDeletingItem(null)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  Отмена
                </button>
                <button
                  type="button"
                  data-canvas-id="nonres-delete-modal-confirm-btn"
                  onClick={handleConfirmDeleteNonres}
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: THEME.status.danger.fg,
                    color: '#FFFFFF',
                  }}
                >
                  Удалить
                </button>
              </div>
            </div>
          </div>
        )}

        {BRAND.hasLiteTab && isLiteAddOpen && (
          <div
            data-canvas-id="lite-add-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="lite-add-modal-form"
              onSubmit={handleCreateLiteTemplate}
              className="w-full max-w-xl rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="lite-add-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="lite-add-modal-title-group">
                  <h3 data-canvas-id="lite-add-modal-title" className="text-base font-bold">
                    Новый шаблон (Ykky-Lite)
                  </h3>
                  <p
                    data-canvas-id="lite-add-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование и создание доступно только владельцу/редактору
                  </p>
                </div>
                <button
                  type="button"
                  data-canvas-id="lite-add-modal-close-btn"
                  onClick={() => setIsLiteAddOpen(false)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="lite-add-modal-field-title" className="mb-4">
                <label
                  data-canvas-id="lite-add-modal-label-title"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Название шаблона
                </label>
                <input
                  type="text"
                  data-canvas-id="lite-add-modal-input-title"
                  value={liteAddTitle}
                  onChange={(e) => setLiteAddTitle(e.target.value)}
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="lite-add-modal-field-body" className="mb-4">
                <label
                  data-canvas-id="lite-add-modal-label-body"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст ответа
                </label>
                <textarea
                  data-canvas-id="lite-add-modal-input-body"
                  value={liteAddBody}
                  onChange={(e) => setLiteAddBody(e.target.value)}
                  required
                  rows={6}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="lite-add-modal-field-tag" className="mb-4">
                <label
                  data-canvas-id="lite-add-modal-label-tag"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Скрытый тег для поиска
                </label>
                <input
                  type="text"
                  data-canvas-id="lite-add-modal-input-tag"
                  value={liteAddTag}
                  onChange={(e) => setLiteAddTag(e.target.value)}
                  placeholder="Например: Узбекистан, Кыргызстан, ВНЖ…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
                {liteAvailableTags.length > 0 && (
                  <div
                    data-canvas-id="lite-add-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {liteAvailableTags.map((t) => {
                      const currentTags = liteAddTag
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isSelected = currentTags.includes(t.name);
                      const slug = encodeURIComponent(t.name);
                      return (
                        <button
                          key={t.name}
                          type="button"
                          data-canvas-id={`lite-add-modal-tag-suggestion-${slug}`}
                          onClick={() => {
                            const nextTags = isSelected
                              ? currentTags.filter((item) => item !== t.name)
                              : [...currentTags, t.name];
                            setLiteAddTag(nextTags.join(', '));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? THEME.primary : THEME.lane,
                            borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                            color: isSelected ? THEME.primaryFg : THEME.fg,
                          }}
                        >
                          <Tag className="h-3 w-3" />
                          <span data-canvas-id={`lite-add-modal-tag-suggestion-${slug}-label`}>
                            {renderTagWithFlag(t.name)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div data-canvas-id="lite-add-modal-field-color" className="mb-4">
                <label
                  data-canvas-id="lite-add-modal-label-color"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Цвет шаблона
                </label>
                <div data-canvas-id="lite-add-modal-color-grid" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    data-canvas-id="lite-add-modal-color-none"
                    onClick={() => setLiteAddColor('')}
                    className="rounded-lg border px-2 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: !liteAddColor ? THEME.lane : THEME.card,
                      borderColor: !liteAddColor ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: THEME.fg,
                    }}
                  >
                    Без цвета
                  </button>
                  {TEMPLATE_COLORS.map((c) => {
                    const selected = liteAddColor === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        data-canvas-id={`lite-add-modal-color-${c.id}`}
                        onClick={() => setLiteAddColor(c.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium"
                        style={{
                          background: c.bg,
                          borderColor: selected ? THEME.fg : c.border,
                          boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                          color: '#0F172A',
                        }}
                      >
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.dot }} />
                        <span>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div data-canvas-id="lite-add-modal-field-new" className="mb-5">
                <label
                  data-canvas-id="lite-add-modal-new-label"
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: liteAddIsNew ? 'rgba(34, 197, 94, 0.12)' : (isDark ? '#0F172A' : '#FFFFFF'),
                    borderColor: liteAddIsNew ? '#22C55E' : (isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)'),
                    color: THEME.fg,
                  }}
                >
                  <input
                    type="checkbox"
                    data-canvas-id="lite-add-modal-new-checkbox"
                    checked={liteAddIsNew}
                    onChange={(e) => setLiteAddIsNew(e.target.checked)}
                    className="h-4 w-4 accent-green-500"
                  />
                  <span>Новый шаблон</span>
                </label>
              </div>

              <div data-canvas-id="lite-add-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="lite-add-modal-cancel-btn"
                  onClick={() => setIsLiteAddOpen(false)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  data-canvas-id="lite-add-modal-save-btn"
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                >
                  Создать
                </button>
              </div>
            </form>
          </div>
        )}

        {BRAND.hasLiteTab && liteEditingItem && (
          <div
            data-canvas-id="lite-edit-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="lite-edit-modal-form"
              onSubmit={handleSaveLiteEdit}
              className="w-full max-w-xl rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="lite-edit-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="lite-edit-modal-title-group">
                  <h3 data-canvas-id="lite-edit-modal-title" className="text-base font-bold">
                    Редактировать шаблон (Ykky-Lite)
                  </h3>
                  <p
                    data-canvas-id="lite-edit-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование и создание доступно только владельцу/редактору
                  </p>
                </div>
                <button
                  type="button"
                  data-canvas-id="lite-edit-modal-close-btn"
                  onClick={() => setLiteEditingItem(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="lite-edit-modal-field-title" className="mb-4">
                <label
                  data-canvas-id="lite-edit-modal-label-title"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Название шаблона
                </label>
                <input
                  type="text"
                  data-canvas-id="lite-edit-modal-input-title"
                  value={liteEditTitle}
                  onChange={(e) => setLiteEditTitle(e.target.value)}
                  required
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="lite-edit-modal-field-body" className="mb-4">
                <label
                  data-canvas-id="lite-edit-modal-label-body"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст ответа
                </label>
                <textarea
                  data-canvas-id="lite-edit-modal-input-body"
                  value={liteEditBody}
                  onChange={(e) => setLiteEditBody(e.target.value)}
                  required
                  rows={6}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="lite-edit-modal-field-tag" className="mb-4">
                <label
                  data-canvas-id="lite-edit-modal-label-tag"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Скрытый тег для поиска
                </label>
                <input
                  type="text"
                  data-canvas-id="lite-edit-modal-input-tag"
                  value={liteEditTag}
                  onChange={(e) => setLiteEditTag(e.target.value)}
                  placeholder="Например: Узбекистан, Кыргызстан, ВНЖ…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
                {liteAvailableTags.length > 0 && (
                  <div
                    data-canvas-id="lite-edit-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {liteAvailableTags.map((t) => {
                      const currentTags = liteEditTag
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isSelected = currentTags.includes(t.name);
                      const slug = encodeURIComponent(t.name);
                      return (
                        <button
                          key={t.name}
                          type="button"
                          data-canvas-id={`lite-edit-modal-tag-suggestion-${slug}`}
                          onClick={() => {
                            const nextTags = isSelected
                              ? currentTags.filter((item) => item !== t.name)
                              : [...currentTags, t.name];
                            setLiteEditTag(nextTags.join(', '));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? THEME.primary : THEME.lane,
                            borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                            color: isSelected ? THEME.primaryFg : THEME.fg,
                          }}
                        >
                          <Tag className="h-3 w-3" />
                          <span data-canvas-id={`lite-edit-modal-tag-suggestion-${slug}-label`}>
                            {renderTagWithFlag(t.name)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {liteEditTag.trim() && (
                <div data-canvas-id="lite-edit-modal-tag-color-section" className="mb-4">
                  <label
                    data-canvas-id="lite-edit-modal-tag-color-label"
                    className="mb-1.5 block text-xs font-semibold"
                    style={{ color: THEME.mutedText }}
                  >
                    Цвет тега в фильтрах
                  </label>
                  <div data-canvas-id="lite-edit-modal-tag-color-list" className="flex flex-col gap-2">
                    {liteEditTag
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .map((tagName) => {
                        const currentTagColor = tagColorsMap[tagName] || '';
                        const slug = encodeURIComponent(tagName);
                        return (
                          <div
                            key={tagName}
                            data-canvas-id={`lite-edit-modal-tag-color-row-${slug}`}
                            className="flex flex-wrap items-center gap-1.5"
                          >
                            <span
                              data-canvas-id={`lite-edit-modal-tag-color-name-${slug}`}
                              className="mr-1 text-xs font-semibold"
                              style={{ color: THEME.fg }}
                            >
                              {tagName}:
                            </span>
                            <button
                              type="button"
                              data-canvas-id={`lite-edit-modal-tag-color-${slug}-none`}
                              onClick={() => handleSetTagColor(tagName, '')}
                              className="rounded-lg border px-2 py-0.5 text-[11px] font-medium"
                              style={{
                                backgroundColor: !currentTagColor ? THEME.lane : THEME.card,
                                borderColor: !currentTagColor ? THEME.primary : (isDark ? 'rgba(255,255,255,0.16)' : 'rgba(15, 23, 42, 0.15)'),
                                color: THEME.fg,
                              }}
                            >
                              Сброс
                            </button>
                            {TEMPLATE_COLORS.map((c) => {
                              const selected = currentTagColor === c.id;
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  data-canvas-id={`lite-edit-modal-tag-color-${slug}-${c.id}`}
                                  onClick={() => handleSetTagColor(tagName, c.id)}
                                  title={c.label}
                                  className="inline-flex items-center gap-1 rounded-lg border px-1.5 py-0.5 text-[11px]"
                                  style={{
                                    background: c.bg,
                                    borderColor: selected ? THEME.fg : c.border,
                                    boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                                    color: '#0F172A',
                                  }}
                                >
                                  <span
                                    data-canvas-id={`lite-edit-modal-tag-color-${slug}-${c.id}-dot`}
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{ background: c.dot }}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                  </div>
                </div>
              )}

              <div data-canvas-id="lite-edit-modal-field-color" className="mb-5">
                <label
                  data-canvas-id="lite-edit-modal-label-color"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Цвет шаблона
                </label>
                <div data-canvas-id="lite-edit-modal-color-grid" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    data-canvas-id="lite-edit-modal-color-none"
                    onClick={() => setLiteEditColor('')}
                    className="rounded-lg border px-2 py-1 text-[11px] font-medium"
                    style={{
                      backgroundColor: !liteEditColor ? THEME.lane : THEME.card,
                      borderColor: !liteEditColor ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: THEME.fg,
                    }}
                  >
                    Без цвета
                  </button>
                  {TEMPLATE_COLORS.map((c) => {
                    const selected = liteEditColor === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        data-canvas-id={`lite-edit-modal-color-${c.id}`}
                        onClick={() => setLiteEditColor(c.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium"
                        style={{
                          background: c.bg,
                          borderColor: selected ? THEME.fg : c.border,
                          boxShadow: selected ? `0 0 0 1px ${THEME.fg}` : 'none',
                          color: '#0F172A',
                        }}
                      >
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.dot }} />
                        <span>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div data-canvas-id="lite-edit-modal-field-new" className="mb-5">
                <label
                  data-canvas-id="lite-edit-modal-new-label"
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: liteEditIsNew ? 'rgba(34, 197, 94, 0.12)' : (isDark ? '#0F172A' : '#FFFFFF'),
                    borderColor: liteEditIsNew ? '#22C55E' : (isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)'),
                    color: THEME.fg,
                  }}
                >
                  <input
                    type="checkbox"
                    data-canvas-id="lite-edit-modal-new-checkbox"
                    checked={liteEditIsNew}
                    onChange={(e) => setLiteEditIsNew(e.target.checked)}
                    className="h-4 w-4 accent-green-500"
                  />
                  <span data-canvas-id="lite-edit-modal-new-text">Новый шаблон</span>
                </label>
              </div>

              <div data-canvas-id="lite-edit-modal-footer" className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  data-canvas-id="lite-edit-modal-delete-btn"
                  onClick={() => setLiteDeletingItem(liteEditingItem)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: THEME.status.danger.bg,
                    color: THEME.status.danger.fg,
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Удалить</span>
                </button>
                <div data-canvas-id="lite-edit-modal-footer-actions" className="flex items-center gap-2">
                  <button
                    type="button"
                    data-canvas-id="lite-edit-modal-cancel-btn"
                    onClick={() => setLiteEditingItem(null)}
                    className="rounded-xl border px-4 py-2 text-xs font-semibold"
                    style={{ borderColor: 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    data-canvas-id="lite-edit-modal-save-btn"
                    className="rounded-xl px-4 py-2 text-xs font-semibold"
                    style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                  >
                    Сохранить
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {BRAND.hasLiteTab && liteDeletingItem && (
          <div
            data-canvas-id="lite-delete-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <div
              data-canvas-id="lite-delete-modal"
              className="w-full max-w-md rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="lite-delete-modal-header" className="mb-2 flex items-center justify-between">
                <h3 data-canvas-id="lite-delete-modal-title" className="text-base font-bold">
                  Удалить шаблон?
                </h3>
                <button
                  type="button"
                  data-canvas-id="lite-delete-modal-close-btn"
                  onClick={() => setLiteDeletingItem(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p data-canvas-id="lite-delete-modal-desc" className="mb-5 text-sm" style={{ color: THEME.mutedText }}>
                Шаблон «{liteDeletingItem.title}» будет удалён.
              </p>
              <div data-canvas-id="lite-delete-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="lite-delete-modal-cancel-btn"
                  onClick={() => setLiteDeletingItem(null)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  Отмена
                </button>
                <button
                  type="button"
                  data-canvas-id="lite-delete-modal-confirm-btn"
                  onClick={handleConfirmDeleteLite}
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: THEME.status.danger.fg,
                    color: '#FFFFFF',
                  }}
                >
                  Удалить
                </button>
              </div>
            </div>
          </div>
        )}
        {isStatsModalOpen && (() => {
          const allTemplates = [
            ...items.map((x) => ({ ...x, section: "Шаблоны" })),
            ...nonresTemplates.map((x) => ({ ...x, section: "Нерезиденты" })),
            ...(BRAND.hasLiteTab ? liteTemplates.map((x) => ({ ...x, section: "Ykky-Lite" })) : [])
          ];
          const copiesMap = statsData.copies || {};
          const ranked = allTemplates
            .map((t) => ({ ...t, count: Number(copiesMap[t.id]) || 0 }))
            .sort((a, b) => b.count - a.count);
          const totalCopies = ranked.reduce((acc, it) => acc + it.count, 0);
          const topUsed = ranked.filter((it) => it.count > 0).slice(0, 15);
          const maxCount = topUsed.length > 0 ? topUsed[0].count : 1;
          const zeroCount = ranked.filter((it) => it.count === 0).length;
          const todayKey = new Date().toISOString().slice(0, 10);
          const weekKey = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);
          const daily = statsData.dailyVisitors || {};
          const todayUsers = Array.isArray(daily[todayKey]) ? daily[todayKey].length : 0;
          const weekSet = new Set();
          Object.entries(daily).forEach(([d, arr]) => {
            if (d >= weekKey && Array.isArray(arr)) arr.forEach((v) => weekSet.add(v));
          });
          return (
            <div onClick={() => setIsStatsModalOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 ">
              <div onClick={(e) => e.stopPropagation()}
                className="flex max-h-[88vh] w-full max-w-2xl flex-col rounded-2xl border p-5 shadow-2xl"
                style={{ backgroundColor: THEME.card, borderColor: THEME.primary, color: THEME.fg }}>
                <div className="mb-4 flex items-center justify-between border-b pb-3"
                  style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.1)" }}>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" style={{ color: THEME.primary }} />
                    <h3 className="text-base font-bold">Аналитика использования — {BRAND.name}</h3>
                  </div>
                  <button type="button" onClick={() => setIsStatsModalOpen(false)} className="rounded-lg p-1 hover:bg-black/5">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mb-4 grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl border p-3" style={{ backgroundColor: THEME.lane, borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.08)" }}>
                    <div className="text-xl font-extrabold" style={{ color: THEME.primary }}>{todayUsers}</div>
                    <div className="mt-0.5 text-[11px]" style={{ color: THEME.mutedText }}>Сотрудников сегодня</div>
                  </div>
                  <div className="rounded-xl border p-3" style={{ backgroundColor: THEME.lane, borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.08)" }}>
                    <div className="text-xl font-extrabold" style={{ color: THEME.primary }}>{weekSet.size}</div>
                    <div className="mt-0.5 text-[11px]" style={{ color: THEME.mutedText }}>Уникальных за 7 дней</div>
                  </div>
                  <div className="rounded-xl border p-3" style={{ backgroundColor: THEME.lane, borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.08)" }}>
                    <div className="text-xl font-extrabold" style={{ color: THEME.primary }}>{totalCopies}</div>
                    <div className="mt-0.5 text-[11px]" style={{ color: THEME.mutedText }}>Всего копирований</div>
                  </div>
                </div>
                <div className="overflow-y-auto pr-1">
                  <div className="mb-2 flex items-center justify-between text-xs font-bold">
                    <span>Топ-15 самых популярных шаблонов</span>
                    <span style={{ color: THEME.mutedText }}>Без копирований: {zeroCount} шт.</span>
                  </div>
                  {topUsed.length === 0 ? (
                    <p className="py-8 text-center text-xs" style={{ color: THEME.mutedText }}>
                      Статистика ещё накапливается — данные появятся после первых копирований.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {topUsed.map((it, i) => (
                        <div key={it.id} className="rounded-xl border p-2.5 text-xs"
                          style={{ borderColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)" }}>
                          <div className="mb-1 flex items-center justify-between gap-2">
                            <div className="truncate font-semibold">
                              <span className="mr-1.5 opacity-60">{i + 1}.</span>{it.title}
                              <span className="ml-2 rounded px-1.5 py-0.5 text-[10px] opacity-75" style={{ backgroundColor: THEME.lane }}>{it.section}</span>
                            </div>
                            <span className="shrink-0 font-mono font-bold" style={{ color: THEME.primary }}>{it.count}</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: THEME.lane }}>
                            <div className="h-full rounded-full" style={{ width: Math.max(4, Math.round((it.count / maxCount) * 100)) + "%", backgroundColor: THEME.primary }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs"
                  style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.1)" }}>
                  <button type="button"
                    onClick={() => {
                      if (!sheetRange) return;
                      pendingStatsRef.current = { copies: {}, visitLogged: true };
                      const payload = STATS_PREFIX + JSON.stringify({ copies: {}, dailyVisitors: {} });
                      if (statsRowIndex !== null && updateItem) updateItem(sheetRange.index_, statsRowIndex, [payload]);
                    }}
                    className="rounded-lg border px-3 py-1.5 font-semibold text-red-500 hover:bg-red-500/10"
                    style={{ borderColor: "rgba(239,68,68,0.35)" }}>
                    Сбросить статистику
                  </button>
                  <button type="button" onClick={() => setIsStatsModalOpen(false)}
                    className="rounded-lg px-4 py-1.5 font-semibold"
                    style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}>
                    Закрыть
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {isSuggestOpen && (
          <div onClick={() => setIsSuggestOpen(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
            <form onClick={(e) => e.stopPropagation()} onSubmit={handleSubmitSuggestion} className="w-full max-w-lg rounded-2xl border p-5 shadow-2xl" style={{ backgroundColor: THEME.card, borderColor: THEME.primary, color: THEME.fg }}>
              <div className="mb-4 flex items-center justify-between border-b pb-2.5" style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.1)" }}>
                <div className="flex items-center gap-2 font-bold text-base"><MessageSquarePlus className="h-5 w-5" style={{ color: THEME.primary }} /><span>Предложения и идеи</span></div>
                <button type="button" onClick={() => setIsSuggestOpen(false)} className="rounded-lg p-1 hover:bg-black/5"><X className="h-4 w-4" /></button>
              </div>
              <div className="mb-3"><label className="mb-1 block text-xs font-semibold" style={{ color: THEME.mutedText }}>Тема</label><input type="text" value={suggestSubject} onChange={(e) => setSuggestSubject(e.target.value)} placeholder="Тема" className="w-full rounded-xl border px-3 py-2 text-xs outline-none" style={{ backgroundColor: isDark ? "#0F172A" : "#FFFFFF", borderColor: isDark ? "rgba(255,255,255,0.15)" : "rgba(15,23,42,0.15)", color: THEME.fg }} /></div>
              <div className="mb-3"><label className="mb-1 block text-xs font-semibold" style={{ color: THEME.mutedText }}>Предложение *</label><textarea required rows={5} value={suggestText} onChange={(e) => setSuggestText(e.target.value)} placeholder="Напиши свою идею для сайта, предложи новый шаблон или скорректируй действующий" className="w-full rounded-xl border p-3 text-xs outline-none" style={{ backgroundColor: isDark ? "#0F172A" : "#FFFFFF", borderColor: isDark ? "rgba(255,255,255,0.15)" : "rgba(15,23,42,0.15)", color: THEME.fg }} /></div>
              <div className="mb-4"><label className="mb-1 block text-xs font-semibold" style={{ color: THEME.mutedText }}>От кого</label><input type="text" value={suggestAuthor} onChange={(e) => setSuggestAuthor(e.target.value)} placeholder="От кого (по желанию, для обратной связи или уточнения)" className="w-full rounded-xl border px-3 py-2 text-xs outline-none" style={{ backgroundColor: isDark ? "#0F172A" : "#FFFFFF", borderColor: isDark ? "rgba(255,255,255,0.15)" : "rgba(15,23,42,0.15)", color: THEME.fg }} /></div>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setIsSuggestOpen(false)} className="rounded-xl border px-4 py-2 text-xs font-semibold" style={{ borderColor: isDark ? "rgba(255,255,255,0.16)" : "rgba(15,23,42,0.15)" }}>Отмена</button><button type="submit" className="rounded-xl px-4 py-2 text-xs font-semibold" style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}>Отправить</button></div>
            </form>
          </div>
        )}
        {isAdminSuggestOpen && isAdminUnlocked && (
          <div onClick={() => setIsAdminSuggestOpen(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
            <div onClick={(e) => e.stopPropagation()} className="flex max-h-[86vh] w-full max-w-2xl flex-col rounded-2xl border p-5 shadow-2xl" style={{ backgroundColor: THEME.card, borderColor: THEME.primary, color: THEME.fg }}>
              <div className="mb-3 flex items-center justify-between border-b pb-2.5" style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.1)" }}>
                <div className="flex items-center gap-2 font-bold text-base"><MessageSquarePlus className="h-5 w-5" style={{ color: THEME.primary }} /><span>Предложения сотрудников ({suggestionsList.length})</span></div>
                <button type="button" onClick={() => setIsAdminSuggestOpen(false)} className="rounded-lg p-1 hover:bg-black/5"><X className="h-4 w-4" /></button>
              </div>
              <div className="space-y-2.5 overflow-y-auto pr-1">
                {suggestionsList.length === 0 ? (<p className="py-8 text-center text-xs" style={{ color: THEME.mutedText }}>Пока нет новых предложений от сотрудников.</p>) : suggestionsList.map((s) => (
                  <div key={s.id} className="rounded-xl border p-3 text-xs" style={{ backgroundColor: THEME.lane, borderColor: !s.read ? THEME.primary : (isDark ? "rgba(255,255,255,0.1)" : "rgba(15,23,42,0.1)") }}>
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {s.subject && (<span className="rounded-md px-2 py-0.5 text-[11px] font-bold" style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}>{s.subject}</span>)}
                        <span className="font-semibold">{s.author || "Анонимно"}</span>
                        <span style={{ color: THEME.mutedText }}>• {new Date(s.createdAt).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => { const ta = document.createElement("textarea"); ta.value = s.text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); }} className="rounded-lg border px-2 py-1 text-[11px] font-semibold hover:opacity-80" style={{ backgroundColor: THEME.card, borderColor: isDark ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.14)" }}>Копировать</button>
                        <button type="button" onClick={() => persistSuggestions(suggestionsList.map((x) => x.id === s.id ? { ...x, read: !x.read } : x))} className="rounded-lg border px-2 py-1 text-[11px] font-semibold hover:opacity-80" style={{ backgroundColor: THEME.card, borderColor: isDark ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.14)" }}>{s.read ? "В новые" : "✓ Прочитано"}</button>
                        <button type="button" onClick={() => persistSuggestions(suggestionsList.filter((x) => x.id !== s.id))} className="rounded-lg p-1 text-red-500 hover:bg-red-500/10"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                    <p className="whitespace-pre-line leading-relaxed">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {showTabsTour && (
          <>
            <div
              data-canvas-id="tabs-tour-blocker"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              className="fixed inset-0 z-[60]"
              style={{ backgroundColor: "rgba(0, 0, 0, 0.68)" }}
            />
            <div
              data-canvas-id="tabs-tour-popover"
              className="fixed left-3 right-3 top-[72px] z-[70] max-w-md rounded-2xl border p-4 shadow-2xl sm:left-6 sm:right-auto"
              style={{
                backgroundColor: isDark ? "#1E293B" : "#FFFFFF",
                borderColor: THEME.primary,
                color: THEME.fg,
              }}
            >
              <div
                className="mb-1.5 flex items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-wide"
                style={{ color: THEME.primary }}
              >
                <span>Навигация по разделам</span>
                <button
                  type="button"
                  onClick={finishTabsTour}
                  className="rounded-md px-1.5 py-0.5 text-[11px] font-semibold opacity-70 hover:opacity-100"
                  style={{ color: THEME.mutedText }}
                >
                  Пропустить ×
                </button>
              </div>
              <p className="text-xs leading-relaxed sm:text-[13px]">
                Вы можете переключаться по вкладкам в зависимости от того, какой шаблон вам нужен.{" "}
                <strong>Нажмите на любую другую вкладку сверху</strong>, чтобы продолжить работу.
              </p>
            </div>
          </>
        )}

        {showOnboarding && (
          <div onClick={dismissOnboarding}
            className={"fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-500 " + (onboardingFading ? "opacity-0" : "opacity-100")}
            style={{ backgroundColor: "rgba(0,0,0,0.48)" }}>
            <div onClick={(e) => e.stopPropagation()}
              onMouseEnter={() => { setOnboardingPaused(true); setOnboardingFading(false); }}
              onMouseLeave={() => setOnboardingPaused(false)}
              className={"relative flex max-h-[88vh] w-full max-w-xl flex-col rounded-2xl border p-5 shadow-2xl  transition-all duration-500 " + (onboardingFading ? "scale-95 opacity-0" : "scale-100 opacity-100")}
              style={{
                backgroundColor: isDark ? "rgba(30,29,40,0.96)" : "rgba(255,255,255,0.97)",
                borderColor: THEME.primary,
                color: THEME.fg
              }}>
              <div className="absolute right-3.5 top-3.5 flex items-center gap-1">
                {canEdit && isAdminUnlocked && !isEditingOnboarding && (
                  <button type="button"
                    onClick={() => { setOnboardingDraftList(onboardingItems.map((x) => ({ ...x }))); setIsEditingOnboarding(true); }}
                    title="Редактировать подсказку и новости"
                    className="rounded-lg p-1.5 opacity-60 hover:opacity-100">
                    <Pencil className="h-4 w-4" />
                  </button>
                )}
                <button type="button" onClick={dismissOnboarding} title="Закрыть"
                  className="rounded-lg p-1.5 opacity-60 hover:opacity-100">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mb-3 shrink-0 border-b pb-2.5 pr-14"
                style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.1)" }}>
                <div className="text-base font-bold">
                  <span style={{ color: THEME.primary }}>{BRAND.name}</span><span> — шаблоны ответов</span>
                </div>
                <p className="mt-0.5 text-[11px]" style={{ color: THEME.mutedText }}>
                  {isEditingOnboarding ? "Редактирование заголовков, описаний и новостей" : onboardingPaused ? "Пауза (" + onboardingSecondsLeft + " сек)" : "Закроется через " + onboardingSecondsLeft + " сек"}
                </p>
              </div>
              <div className="overflow-y-auto pr-1">
                {isEditingOnboarding ? (
                  <form onSubmit={handleSaveOnboardingItems} className="space-y-2.5 text-xs">
                    {onboardingDraftList.map((item, idx) => (
                      <div key={item.id || idx} className="rounded-xl border p-2.5"
                        style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)", backgroundColor: isDark ? "rgba(15,23,42,0.45)" : "rgba(248,250,252,0.7)" }}>
                        <div className="mb-1.5 flex items-center gap-1.5">
                          <input type="text" placeholder="Жирный заголовок"
                            value={item.title || ""}
                            onChange={(e) => setOnboardingDraftList((p) => p.map((x, i) => i === idx ? { ...x, title: e.target.value } : x))}
                            className="flex-1 rounded-lg border px-2 py-1 text-xs font-bold"
                            style={{ backgroundColor: isDark ? "#0F172A" : "#FFF", color: THEME.fg }} />
                          <button type="button" title="Удалить строку"
                            onClick={() => setOnboardingDraftList((p) => p.filter((_, i) => i !== idx))}
                            className="rounded-lg p-1 text-red-500 hover:bg-red-500/10">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <input type="text" placeholder="Текст описания"
                          value={item.text || ""}
                          onChange={(e) => setOnboardingDraftList((p) => p.map((x, i) => i === idx ? { ...x, text: e.target.value } : x))}
                          className="w-full rounded-lg border px-2 py-1 text-xs"
                          style={{ backgroundColor: isDark ? "#0F172A" : "#FFF", color: THEME.fg }} />
                      </div>
                    ))}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button type="button"
                          onClick={() => setOnboardingDraftList((p) => [...p, { id: "custom-" + Date.now(), icon: "news", title: "Новое обновление", text: "" }])}
                          className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-semibold"
                          style={{ borderColor: THEME.primary, color: THEME.primary }}>
                          <Plus className="h-3.5 w-3.5" /> Добавить строку
                        </button>
                        <button type="button" onClick={handleResetOnboardingCacheAll}
                          className="rounded-lg border px-2.5 py-1.5 font-semibold text-amber-600 dark:text-amber-400"
                          style={{ borderColor: "rgba(245,158,11,0.45)" }}>
                          {onboardingCacheNotice ? "✓ Кэш сброшен для всех!" : "Сбросить кэш (показать всем)"}
                        </button>
                      </div>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => setIsEditingOnboarding(false)} className="rounded-lg border px-3 py-1.5">Отмена</button>
                        <button type="submit" className="rounded-lg px-3 py-1.5 font-semibold" style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}>Сохранить</button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-2.5 text-xs leading-relaxed">
                    {onboardingItems.map((item, idx) => (
                      <div key={item.id || idx} className="flex items-start gap-2.5">
                        {item.icon === "copy" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: "rgba(244,72,94,0.14)" }}><Copy className="h-4 w-4" style={{ color: THEME.primary }} /></div>
                        ) : item.icon === "theme" ? (
                          <div className="mt-0.5 inline-flex shrink-0 rounded-lg border p-0.5" style={{ backgroundColor: isDark ? "rgba(15,23,42,0.75)" : "#F1F5F9", borderColor: isDark ? "rgba(255,255,255,0.22)" : "#CBD5E1" }}>
                            <button type="button" onClick={() => handleThemeChange(false)} className="rounded-md p-1 transition-all" style={{ backgroundColor: !isDark ? "#FFFFFF" : "transparent", color: !isDark ? "#D97706" : "#94A3B8" }}><Sun className="h-3.5 w-3.5" /></button>
                            <button type="button" onClick={() => handleThemeChange(true)} className="rounded-md p-1 transition-all" style={{ backgroundColor: isDark ? "#334155" : "transparent", color: isDark ? "#FDE047" : "#475569" }}><Moon className="h-3.5 w-3.5" /></button>
                          </div>
                        ) : item.icon === "grid" ? (
                          <div className="mt-0.5 inline-flex h-7 shrink-0 items-center rounded-lg border px-1.5 text-[11px] font-bold" style={{ backgroundColor: THEME.lane, color: THEME.primary }}>7|8|9</div>
                        ) : item.icon === "compact" ? (
                          <button type="button" onClick={() => setIsCompactMode((p) => !p)} className="mt-0.5 inline-flex h-7 shrink-0 items-center rounded-lg border px-2" style={{ backgroundColor: isCompactMode ? THEME.primary : THEME.card, color: isCompactMode ? THEME.primaryFg : THEME.fg }}>
                            {isCompactMode ? <LayoutGrid className="h-3.5 w-3.5" /> : <Rows3 className="h-3.5 w-3.5" />}
                          </button>
                        ) : item.icon === "fav" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/15"><Star className="h-4 w-4 text-amber-500" fill="#F59E0B" /></div>
                        ) : item.icon === "freq" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-500/15"><Flame className="h-4 w-4 text-orange-500" /></div>
                        ) : item.icon === "tags" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: "rgba(244,72,94,0.14)" }}><Tag className="h-4 w-4" style={{ color: THEME.primary }} /></div>
                        ) : item.icon === "search" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: "rgba(244,72,94,0.14)" }}><Search className="h-4 w-4" style={{ color: THEME.primary }} /></div>
                        ) : item.icon === "settings" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: isDark ? "rgba(148,163,184,0.18)" : "rgba(100,116,139,0.14)" }}><Settings className="h-4 w-4" style={{ color: THEME.fg }} /></div>
                        ) : (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: "rgba(244,72,94,0.14)" }}><Sparkles className="h-4 w-4" style={{ color: THEME.primary }} /></div>
                        )}
                        <div>{item.title && <b>{item.title}: </b>}{item.text}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-3 shrink-0 border-t pt-2.5 text-[11px]"
                style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.1)", color: THEME.mutedText }}>
                По всем вопросам и предложениям новых шаблонов:{" "}
                <a href="https://mail.google.com/chat/u/0/#chat/dm?email=sugrigoryev@web-zaim.ru"
                  target="_blank" rel="noopener noreferrer"
                  className="font-semibold underline" style={{ color: THEME.primary }}>
                  Григорьев Сергей Юрьевич
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
export default App;
