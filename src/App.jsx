import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Copy, Check, Pencil, Trash2, Plus, X, Tag, Sun, Moon, Info, GripVertical, Rows3, LayoutGrid, CheckSquare, Palette, Flame, Star, Settings, Sparkles, BarChart3 } from 'lucide-react';

const LIGHT_THEME = {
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
};

const DARK_THEME = {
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
};

const TEMPLATE_COLORS = [
  { id: 'red', label: 'Красный', bg: '#FECACA', border: '#F87171', darkBg: '#2C1B22', darkBorder: '#5B2D3A', dot: '#EF4444' },
  { id: 'blue', label: 'Синий', bg: '#DBEAFE', border: '#93C5FD', darkBg: '#19273C', darkBorder: '#2C4366', dot: '#3B82F6' },
  { id: 'yellow', label: 'Жёлтый', bg: '#FEF08A', border: '#FDE047', darkBg: '#2B2618', darkBorder: '#574B28', dot: '#EAB308' },
  { id: 'purple', label: 'Фиолетовый', bg: '#F3E8FF', border: '#D8B4FE', darkBg: '#251D36', darkBorder: '#49376B', dot: '#A855F7' },
  { id: 'pink', label: 'Розовый', bg: '#FCE7F3', border: '#F9A8D4', darkBg: '#2E1B2B', darkBorder: '#5C3154', dot: '#EC4899' },
  { id: 'green', label: 'Зелёный', bg: '#DCFCE7', border: '#86EFAC', darkBg: '#182B24', darkBorder: '#2B5445', dot: '#22C55E' },
  { id: 'teal', label: 'Бирюзовый', bg: '#CCFBF1', border: '#5EEAD4', darkBg: '#162A2C', darkBorder: '#295256', dot: '#14B8A6' },
  { id: 'light-yellow', label: 'Светло-жёлтый', bg: '#FEF9C3', border: '#FDE047', darkBg: '#2A271B', darkBorder: '#524B2E', dot: '#FACC15' },
  { id: 'beige', label: 'Бежевый', bg: '#F3E8D9', border: '#D6BFA3', darkBg: '#28231E', darkBorder: '#4E4337', dot: '#C2A886' },
  { id: 'orange', label: 'Оранжевый', bg: '#FFEDD5', border: '#FDBA74', darkBg: '#2E2018', darkBorder: '#5C3D2B', dot: '#F97316' },
  { id: 'purple-yellow', label: 'номер+почта', bg: 'linear-gradient(135deg, #F3E8FF 0%, #F3E8FF 25%, #FEF9C3 100%)', border: '#D8B4FE', darkBg: 'linear-gradient(135deg, #251D36 0%, #251D36 25%, #2A271B 100%)', darkBorder: '#49376B', dot: 'linear-gradient(135deg, #A855F7 0%, #A855F7 25%, #FACC15 100%)' },
  { id: 'purple-blue', label: 'Номер+ПД', bg: 'linear-gradient(135deg, #F3E8FF 0%, #F3E8FF 15%, #DBEAFE 100%)', border: '#D8B4FE', darkBg: 'linear-gradient(135deg, #251D36 0%, #251D36 15%, #19273C 100%)', darkBorder: '#49376B', dot: 'linear-gradient(135deg, #A855F7 0%, #A855F7 15%, #3B82F6 100%)' },
];

const DARK_TAG_STYLES = {
  red: { bg: '#3F181E', border: 'rgba(248, 113, 113, 0.55)', text: '#FDA4AF' },
  green: { bg: '#11382A', border: 'rgba(52, 211, 153, 0.55)', text: '#5EEAD4' },
  pink: { bg: '#3D1A34', border: 'rgba(244, 114, 182, 0.55)', text: '#F9A8D4' },
  yellow: { bg: '#383014', border: 'rgba(250, 204, 21, 0.5)', text: '#FDE047' },
  'light-yellow': { bg: '#363218', border: 'rgba(253, 224, 71, 0.45)', text: '#FEF08A' },
  blue: { bg: '#172842', border: 'rgba(96, 165, 250, 0.55)', text: '#93C5FD' },
  purple: { bg: '#291D40', border: 'rgba(192, 132, 252, 0.55)', text: '#D8B4FE' },
  teal: { bg: '#133234', border: 'rgba(45, 212, 191, 0.55)', text: '#5EEAD4' },
  orange: { bg: '#3D2214', border: 'rgba(251, 146, 60, 0.55)', text: '#FDBA74' },
  beige: { bg: '#332B23', border: 'rgba(214, 191, 163, 0.5)', text: '#E7D5C0' },
  'purple-yellow': { border: 'rgba(192, 132, 252, 0.55)', text: '#E9D5FF' },
  'purple-blue': { border: 'rgba(192, 132, 252, 0.55)', text: '#E9D5FF' },
};

const META_PREFIX = '__TEMPLATE_META__:';
const GRID_COLS_CLASSES = {
  6: 'grid grid-cols-1 gap-2 min-[2000px]:gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6',
  7: 'grid grid-cols-1 gap-2 min-[2000px]:gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7',
  8: 'grid grid-cols-1 gap-2 min-[2000px]:gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8',
};
const CANCEL_PREFIX = '__CANCEL_REASONS__:';
const TAG_COLORS_PREFIX = '__TAG_COLORS__:';
const INFO_PREFIX = '__HEADER_INFO__:';
const NONRES_PREFIX = '__NONRESIDENT_TEMPLATES__:';
const STATS_PREFIX = '__USAGE_STATS__:';
const DEFAULT_HEADER_INFO = 'Здесь вы можете разместить важную памятку или регламент работы с шаблонами для сотрудников.';
const NEW_BADGE_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

const DEFAULT_NONRES_TEMPLATES = [
  {
    id: 'nr-1',
    title: 'НАПРАВИТЬ ВСЕ ФОТОГРАФИИ [ ПД ]',
    color: 'blue',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для изменения паспортных данных необходимо направить ответным письмом:\n\n1) Фото 2-3 страниц паспорта иностранного гражданина;\n2) Фото лица с паспортом (селфи) в руках, на котором все данные будут отчетливо видны.\nВсю запрашиваемую информацию необходимо направить в одном письме.',
  },
  {
    id: 'nr-2',
    title: 'СМЕНА НОМЕРА ТЕЛЕФОНА',
    color: 'green',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для изменения номера телефона необходимо направить ответным письмом:\n\n1) Отдельное фото 2-3 страниц паспорта иностранного гражданина;\n2) Фото лица с паспортом (селфи) в руках, на котором все данные будут отчетливо видны;\n3) Написать действующий номер телефона из анкеты и новый номер.\nВсю запрашиваемую информацию необходимо направить в одном письме.',
  },
  {
    id: 'nr-3',
    title: 'СТАРЫЙ и НОВЫЙ НОМЕР',
    color: 'green',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для внесения изменений направьте номер телефона указанный сейчас в Вашей анкете и новый номер телефона.',
  },
  {
    id: 'nr-4',
    title: 'НОМЕР ИЗМЕНЕН',
    color: 'green',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Уважаемый Клиент, Ваш номер телефона был изменен в нашем сервисе, если Вы не оставляли данный запрос, просьба связаться с нами по номеру телефона горячей линии 8-800-700-20-50. Звонок бесплатный.',
  },
  {
    id: 'nr-5',
    title: 'ДАННЫЕ ИЗМЕНЕНЫ',
    color: 'green',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Уважаемый Клиент, Ваши данные были изменены в нашем сервисе, если Вы не оставляли данный запрос, просьба связаться с нами по номеру телефона 8-800-700-20-50. Звонок бесплатный.',
  },
  {
    id: 'nr-6',
    title: 'РЕГИСТРАЦИЯ НЕРЕЗЫ',
    color: '',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Уважаемый клиент, пройти регистрацию для иностранных граждан Вы можете по ссылке: https://web-zaim.ru/client/registration',
  },
  {
    id: 'nr-7',
    title: 'КОМУ ДОСТУПЕН ЗАЁМ',
    color: '',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! К сожалению, оформление займа в нашей компании доступно только для Граждан Российской Федерации, а также гражданам Казахстана, Кыргызстана, Узбекистана и Таджикистана.',
  },
  {
    id: 'nr-8',
    title: 'СЕЛФИ ПОЛНОСТЬЮ',
    color: 'blue',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Селфи с паспортом необходимо сделать так, чтобы документ и Ваше лицо были видны полностью. Для внесения изменений в анкету просим направить новое фото.',
  },
  {
    id: 'nr-9',
    title: 'СМЕНА НОМЕР И ПОЧТЫ',
    color: 'yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для изменения данных необходимо направить в одном сообщении ответным письмом:\n\n1) Фото 2-3 страниц паспорта иностранного гражданина;\n2) Фото лица с паспортом (селфи) в руках;\n3) Написать действующий адрес почты из анкеты и новый;\n4) Также направить номер телефона указанный сейчас в Вашей анкете и новый номер телефона.\nВсю запрашиваемую информацию необходимо направить в одном письме.',
  },
  {
    id: 'nr-10',
    title: 'ПИШЕТ С ДРУГОЙ ПОЧТЫ',
    color: 'yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Запрос необходимо направить с адреса электронной почты, указанной в Вашей анкете.\n\nВ обращении необходимо направить:\n1) Фото 2-3 страниц паспорта иностранного гражданина;\n2) Фото лица с паспортом (селфи) в руках, на котором все данные будут отчетливо видны;\n3) Написать действующий номер телефона из анкеты и новый.\n\nЕсли у Вас не имеется доступа к электронной почте, укажите дополнительно старый адрес почты из анкеты и новый адрес электронной почты.\nВсе данные необходимо направить в одном сообщении.',
  },
  {
    id: 'nr-11',
    title: 'ОТКАЗ [ 30 ДНЕЙ ]',
    color: 'red',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Мы вынуждены отказать в замене номера телефона, номер не прошел проверку на безопасность, пожалуйста обратитесь через 30 дней.',
  },
  {
    id: 'nr-12',
    title: 'ОТКАЗ [ПРИ ФОТОШОПЕ]',
    color: 'red',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Вам отказано в смене данных.',
  },
  {
    id: 'nr-13',
    title: 'ПАТЕНТ ИЛИ РЕГИСТРАЦИЯ',
    color: '',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для обновления данных необходимо направить ответным письмом фотографию документа с регистрацией по месту пребывания или патент сфотографированный с двух сторон.',
  },
  {
    id: 'nr-14',
    title: '2-3 СТРАНИЦА ПАСПОРТА + МК',
    color: 'light-yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для обновления данных необходимо направить ответным письмом:\n\n1) Фото 2-3 страниц паспорта иностранного гражданина;\n2) Отдельное фото миграционной карты.\nВсю запрашиваемую информацию необходимо направить в одном письме.',
  },
  {
    id: 'nr-15',
    title: '2-3 СТРАНИЦА ПАСПОРТА + ВНЖ',
    color: 'light-yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для обновления данных необходимо направить ответным письмом:\n\n1) Фото 2-3 страниц паспорта иностранного гражданина;\n2) Отдельное фото документа вида на жительство (ВНЖ).\nВсю запрашиваемую информацию необходимо направить в одном письме.',
  },
  {
    id: 'nr-16',
    title: '2-3 СТРАНИЦА ПАСПОРТА + РВП',
    color: 'light-yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для обновления данных необходимо направить ответным письмом:\n\n1) Фото 2-3 страниц паспорта иностранного гражданина;\n2) Отдельное фото разрешения на временное проживание (РВП).\nВсю запрашиваемую информацию необходимо направить в одном письме.',
  },
  {
    id: 'nr-17',
    title: '2-3 СТР. ПАСПОРТА + РЕГИСТРАЦИЯ',
    color: 'light-yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для обновления данных необходимо направить ответным письмом:\n\n1) Фото 2-3 страниц паспорта иностранного гражданина;\n2) Отдельное фото регистрации по месту пребывания.\nВсю запрашиваемую информацию необходимо направить в одном письме.',
  },
  {
    id: 'nr-18',
    title: 'СКАНЫ ПРИКРЕПЛЕНЫ',
    color: 'green',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Документы успешно прикреплены в Вашей анкете, теперь Вы можете продолжить оформление заявки на заём.',
  },
  {
    id: 'nr-19',
    title: 'СКАН КОПИЯ',
    color: 'teal',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! К сожалению, скан копии не принимаются, документы необходимо сфотографировать. Для внесения изменений в анкету просим направить отдельное фото.',
  },
  {
    id: 'nr-20',
    title: 'ЗАПРОС ID-КАРТЫ',
    color: 'blue',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Для изменения паспортных данных необходимо направить ответным письмом:\n\nЛицевую сторону и оборотную сторону ID-карты, на котором все данные будут отчетливо видны.',
  },
  {
    id: 'nr-21',
    title: 'ОТДЕЛЬНО МК',
    color: 'light-yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Уважаемый Клиент! Направьте, пожалуйста, фотографию миграционной карты.',
  },
  {
    id: 'nr-22',
    title: 'ОТДЕЛЬНО ВНЖ',
    color: 'light-yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Уважаемый Клиент! Для актуализации вида на жительство (ВНЖ) необходимо направить отдельное фото данного документа. Документ должен быть виден полностью, и все данные должны быть читаемы.',
  },
  {
    id: 'nr-23',
    title: 'ОТДЕЛЬНО РВП',
    color: 'light-yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Уважаемый Клиент! Для актуализации данных разрешения на временное проживание необходимо направить отдельное фото данного документа. Документ должен быть виден полностью, и все данные должны быть читаемы.',
  },
  {
    id: 'nr-24',
    title: 'ОТДЕЛЬНО РЕГИСТРАЦИЯ',
    color: 'light-yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Уважаемый Клиент! Для актуализации регистрации по месту пребывания необходимо направить отдельное фото данного документа. Документ должен быть виден полностью, и все данные должны быть читаемы.',
  },
  {
    id: 'nr-25',
    title: 'СКАНЫ ПРИКРЕПЛЕНЫ И ОБНОВЛЕНЫ',
    color: 'green',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Документы успешно прикреплены и заполнены в Вашей анкете, теперь Вы можете продолжить оформление заявки на заём.',
  },
  {
    id: 'nr-26',
    title: 'РЕЗ-НЕРЕЗ / НЕРЕЗ-РЕЗ',
    color: 'yellow',
    tag: '',
    newCreatedAt: null,
    body: '[~robot1c] Здравствуйте! Ваша анкета была зарегистрирована некорректно. Изменение типа анкеты произойдёт в течение 5-ти рабочих дней, пожалуйста, ожидайте.',
  },
];

function renderFlagSvg(code, className = 'w-[21px] h-[14px] rounded-[2px] inline-block shrink-0') {
  switch (code) {
    case 'KG':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-label="Кыргызстан">
          <rect width="24" height="16" fill="#E8112D" />
          <circle cx="12" cy="8" r="3.6" fill="#FFEF00" />
        </svg>
      );
    case 'UZ':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-label="Узбекистан">
          <rect width="24" height="4.8" fill="#0099B5" />
          <rect y="4.8" width="24" height="0.8" fill="#CE1126" />
          <rect y="5.6" width="24" height="4.8" fill="#FFFFFF" />
          <rect y="10.4" width="24" height="0.8" fill="#CE1126" />
          <rect y="11.2" width="24" height="4.8" fill="#1EB53A" />
          <circle cx="4.6" cy="2.4" r="1.35" fill="#FFFFFF" />
          <circle cx="5.2" cy="2.4" r="1.1" fill="#0099B5" />
        </svg>
      );
    case 'TJ':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-label="Таджикистан">
          <rect width="24" height="4.5" fill="#CC0000" />
          <rect y="4.5" width="24" height="7" fill="#FFFFFF" />
          <rect y="11.5" width="24" height="4.5" fill="#006600" />
          <path d="M9.6 9.4 Q12 6.9 14.4 9.4" fill="none" stroke="#F8C300" strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="12" cy="7.2" r="0.65" fill="#F8C300" />
        </svg>
      );
    case 'KZ':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-label="Казахстан">
          <rect width="24" height="16" fill="#00AFCA" />
          <rect x="1.5" y="1.5" width="2.2" height="13" fill="#FEC50C" />
          <circle cx="13" cy="8" r="3.2" fill="#FEC50C" />
        </svg>
      );
    case 'AZ':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-label="Азербайджан">
          <rect width="24" height="5.33" fill="#00B5E2" />
          <rect y="5.33" width="24" height="5.34" fill="#EF3340" />
          <rect y="10.67" width="24" height="5.33" fill="#509E2F" />
          <circle cx="11.2" cy="8" r="1.75" fill="#FFFFFF" />
          <circle cx="11.8" cy="8" r="1.4" fill="#EF3340" />
          <polygon points="14.2,6.7 14.55,7.55 15.45,7.55 14.75,8.1 15.0,9.0 14.2,8.45 13.4,9.0 13.65,8.1 12.95,7.55 13.85,7.55" fill="#FFFFFF" />
        </svg>
      );
    case 'AM':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-label="Армения">
          <rect width="24" height="5.3" fill="#D90012" />
          <rect y="5.3" width="24" height="5.4" fill="#0033A0" />
          <rect y="10.7" width="24" height="5.3" fill="#F2A800" />
        </svg>
      );
    case 'BY':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-label="Беларусь">
          <rect width="24" height="10.6" fill="#C8313E" />
          <rect y="10.6" width="24" height="5.4" fill="#4AA657" />
          <rect width="3.5" height="16" fill="#FFFFFF" />
        </svg>
      );
    case 'RU':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-label="Россия">
          <rect width="24" height="5.3" fill="#FFFFFF" />
          <rect y="5.3" width="24" height="5.4" fill="#0039A6" />
          <rect y="10.7" width="24" height="5.3" fill="#D52B1E" />
        </svg>
      );
    default:
      return null;
  }
}

const FLAG_EMOJI_MAP = {
  '🇰🇬': 'KG',
  '🇺🇿': 'UZ',
  '🇹🇯': 'TJ',
  '🇰🇿': 'KZ',
  '🇦🇿': 'AZ',
  '🇦🇲': 'AM',
  '🇧🇾': 'BY',
  '🇷🇺': 'RU',
};

function renderTagWithFlag(text) {
  if (!text) return text;
  const regex = /(🇰🇬|🇺🇿|🇹🇯|🇰🇿|🇦🇿|🇦🇲|🇧🇾|🇷🇺)/g;
  const parts = text.split(regex);
  if (parts.length === 1) return text;
  return (
    <span className="inline-flex items-center gap-1">
      {parts.map((part, idx) =>
        FLAG_EMOJI_MAP[part] ? (
          <React.Fragment key={idx}>{renderFlagSvg(FLAG_EMOJI_MAP[part], 'w-[21px] h-[14px] rounded-[2px] inline-block shrink-0')}</React.Fragment>
        ) : (
          part
        )
      )}
    </span>
  );
}

const DEFAULT_CANCEL_REASONS = [
  { id: 'p-1', category: 'passport', text: 'Андерр. Отмена. (Нет селфи)' },
  { id: 'p-2', category: 'passport', text: 'Андерр. Отмена. (Нет фото паспорта)' },
  { id: 'p-3', category: 'passport', text: 'Андерр. Отмена. (Нет фото паспорта и селфи)' },
  { id: 'p-4', category: 'passport', text: 'Андерр. Отмена. (Нет лицевой стороны ID- карты / Нет оборотной стороны ID- карты)' },
  { id: 'p-5', category: 'passport', text: 'Андерр. Отмена. Паспорт недействителен - необходим новый паспорт' },
  { id: 'p-6', category: 'passport', text: 'Андерр. Отмена. (Селфи/паспорт размыты/плохого качества, нужно новое фото)' },
  { id: 'p-7', category: 'passport', text: 'Андерр. Отмена. ID-карта у граждан Узбекистана не принимаем. Нужно добавить фото паспорта' },
  { id: 'p-8', category: 'passport', text: 'Андерр. Отмена. Скорректировали ПД (копируем старые данные)' },
  { id: 'p-9', category: 'passport', text: 'Андерр. Отмена. Скрины/сканы не подходят Необходимо прикрепить фото документов' },
  { id: 'p-10', category: 'passport', text: 'Андерр. Отмена. Лишний символ в графе id карта в ПО - запросить паспорт.' },
  { id: 'p-11', category: 'passport', text: 'Андерр. Отмена. Лишний символ в графе id/паспорт в ПО - документа нет.' },
  { id: 'p-12', category: 'passport', text: 'Андерр. Отмена. Не меняется тип основного документа в ПО' },
  { id: 'a-1', category: 'additional', text: 'Андерр. Отмена. Номер принятия в ВНЖ не сохраняется в ПО необходимо запросить МК' },
  { id: 'a-2', category: 'additional', text: 'Андерр. Отмена. Необходим документ из посольства/консульства о замене паспорта' },
  { id: 'a-3', category: 'additional', text: 'Андерр. Отмена. (Нет фото Миграционной карты)' },
  { id: 'a-4', category: 'additional', text: 'Андерр. Отмена. В МК серия/номер длинные - необходимо запросить РПВ/ВНЖ' },
  { id: 'a-5', category: 'additional', text: 'Андерр. Отмена. Нет селфи и миграционной карты' },
  { id: 'a-6', category: 'additional', text: 'Андерр. Отмена. Необходимо приложить фото документа по которому выдана МК' },
  { id: 'a-7', category: 'additional', text: 'Андерр. Отмена. Необходимо добавить дополнительный документ Нотариально заверенный перевод/регистрацию/РВП/ВНЖ/ПАТЕНТ (Кроме Кыргызстан и Казахстан)' },
  { id: 'a-8', category: 'additional', text: 'Андерр. Отмена. (МК/РВП/ВНЖ размыты/плохого качества, нужно новое фото)' },
  { id: 'a-9', category: 'additional', text: 'Андерр. Отмена. МК на латинице - необходимо запросить что-то из этого: РПВ / ВНЖ / Нотариально заверенный перевод / Уведомление о прибытии / Трудовой патент ((лицевая, оборотная) - кроме Кыргызстана и Казахстана)' },
  { id: 'a-10', category: 'additional', text: 'Андерр. Отмена. В МК серия/номер не сохраняются - необходимо запросить РПВ/ВНЖ' },
  { id: 'a-11', category: 'additional', text: 'Андерр. Отмена. Граждан Узбекистана с паспортом зеленого цвета, заявки одобряем только в случае, если дополнительно предоставлен документ ВНЖ (Нужен ВНЖ)' },
  { id: 'a-12', category: 'additional', text: 'Андер. ФИО в МК на нац.языке: Необходимо добавить дополнительный документ (один из): Нотариально заверенный перевод / регистрация / РВП / ВНЖ / Патент (патента у Кыргызов и Казахов нет)' },
  { id: 'a-13', category: 'additional', text: 'Андерр. Отмена. Отказ по сверке РАМ / Отказ по СБП. Необходимо добавить дополнительный документ (один из): Нотариально заверенный перевод / регистрация / РВП / ВНЖ / Патент (патента у Кыргызов и Казахов нет)' },
  { id: 'a-14', category: 'additional', text: 'Андерр. Отмена. Серия и/или номер МК исправлены ручкой, написаны от руки с исправлениями - необходимо запросить дубликат МК/Оборотную сторону МК (если печать есть на лицевой стороне дубликата, можно не запрашивать оборотную)/ РВП / ВНЖ' },
];

function getSavedTheme() {
  try {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return true;
    }
  } catch {
    // ignore
  }

  return false;
}



function AutoFitTitle({ text, query, renderHighlighted, className, style, canvasId, gridCols }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "";
      const computed = parseFloat(window.getComputedStyle(el).fontSize) || 13.5;
      let size = computed;
      while (el.scrollWidth > el.clientWidth && size > 8.5) {
        size -= 0.5;
        el.style.fontSize = size + "px";
      }
    };
    fit();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(el);
    return () => ro && ro.disconnect();
  }, [text, query, gridCols]);
  return (
    <h2
      ref={ref}
      data-canvas-id={canvasId}
      title={text}
      className={className + " whitespace-nowrap overflow-hidden block min-w-0 flex-1 pr-1"}
      style={style}
    >
      {renderHighlighted(text, query)}
    </h2>
  );
}

function App({ data, updateItem, deleteItem, insertItem, followLink }) {
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = localStorage.getItem('ftp_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {}
    return getSavedTheme();
  });

  const [isCompactMode, setIsCompactMode] = useState(() => {
    try {
      return localStorage.getItem('ftp_compact') === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleCompactMode = () => {
    setIsCompactMode((prev) => {
      const next = !prev;
      try { localStorage.setItem('ftp_compact', String(next)); } catch {}
      return next;
    });
  };
  const THEME = isDark ? DARK_THEME : LIGHT_THEME;

  const handleThemeChange = (nextDark) => {
    setIsDark(nextDark);
    try { localStorage.setItem('ftp_theme', nextDark ? 'dark' : 'light'); } catch {}
  };

  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = localStorage.getItem('ftp_favorites_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem('ftp_favorites_v1', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const [usageCounts, setUsageCounts] = useState(() => {
    try {
      const saved = localStorage.getItem('ftp_usage_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const DEFAULT_ONBOARDING_ITEMS = [
    { id: "copy", icon: "copy", title: "Быстрое копирование", text: "нажмите на любую карточку — готовый текст сразу скопируется." },
    { id: "theme", icon: "theme", title: "Смена темы", text: "переключатель ☀️ / 🌙 меняет светлую и тёмную тему." },
    { id: "grid", icon: "grid", title: "Сетка (6 | 7 | 8)", text: "переключатель меняет число ячеек по горизонтали." },
    { id: "compact", icon: "compact", title: "Режим «Компактно»", text: "скрывает текст ответов, оставляя только заголовки." },
    { id: "fav", icon: "fav", title: "Избранное", text: "звёздочка закрепляет шаблоны вверху (количество не ограничено)." },
    { id: "freq", icon: "freq", title: "Часто используемые", text: "до 7 самых частых шаблонов поднимаются вверх (сброс кнопкой 🔥)." },
    { id: "tags", icon: "tags", title: "Вкладки и теги", text: "переключайтесь между разделами и фильтруйте ответы по тегам." },
    { id: "search", icon: "search", title: "Умный поиск", text: "воспользуйтесь строкой поиска сверху, чтобы мгновенно найти нужный шаблон по названию, тексту или тегу." },
    { id: "settings", icon: "settings", title: "Индивидуальные настройки", text: "выбранная тема, сетка, компактный вид, избранное и частые шаблоны сохраняются лично в вашем браузере." }
  ];
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingFading, setOnboardingFading] = useState(true);
  const [onboardingPaused, setOnboardingPaused] = useState(false);
  const [onboardingSecondsLeft, setOnboardingSecondsLeft] = useState(15);
  const [highlightInfoIcon, setHighlightInfoIcon] = useState(false);
  const [isEditingOnboarding, setIsEditingOnboarding] = useState(false);
  const [onboardingDraftList, setOnboardingDraftList] = useState([]);
  const [onboardingCacheNotice, setOnboardingCacheNotice] = useState(false);
  const [pendingResetAt, setPendingResetAt] = useState(0);
  const openOnboardingManual = () => {
    setOnboardingSecondsLeft(15); setOnboardingPaused(false);
    setIsEditingOnboarding(false); setOnboardingFading(true);
    setShowOnboarding(true);
  };
  const dismissOnboarding = () => {
    setOnboardingFading(true); setIsEditingOnboarding(false);
    try { localStorage.setItem("ftp_onboarding_seen_v1", String(Date.now())); } catch {}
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

  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);
  const pendingStatsRef = useRef({ copies: {}, visitLogged: false });

  const [activeTab, setActiveTab] = useState('templates');
  const [showCancelCopyHint, setShowCancelCopyHint] = useState(true);
  const [cancelCopyHintFading, setCancelCopyHintFading] = useState(true);

  useEffect(() => {
    setShowCancelCopyHint(true);
    setCancelCopyHintFading(true);
    const raf = requestAnimationFrame(() => setCancelCopyHintFading(false));
    const fadeTimer = setTimeout(() => setCancelCopyHintFading(true), 5000);
    const hideTimer = setTimeout(() => setShowCancelCopyHint(false), 5500);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [activeTab]);
  const [searchQuery, setSearchQuery] = useState('');
  const [nonResSearchQuery, setNonResSearchQuery] = useState('');
  const [cancelSearchQuery, setCancelSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('ALL');
  const [selectedNonResTag, setSelectedNonResTag] = useState('ALL');
  const [selectedCancelTag, setSelectedCancelTag] = useState('ALL');

  const [copiedId, setCopiedId] = useState(null);
  const [copiedCancelId, setCopiedCancelId] = useState(null);
  const [isCancelAddOpen, setIsCancelAddOpen] = useState(false);
  const [cancelAddCategory, setCancelAddCategory] = useState('passport');
  const [cancelAddText, setCancelAddText] = useState('');
  const [cancelAddTag, setCancelAddTag] = useState('');
  const [editingCancelItem, setEditingCancelItem] = useState(null);
  const [cancelEditCategory, setCancelEditCategory] = useState('passport');
  const [cancelEditText, setCancelEditText] = useState('');
  const [cancelEditTag, setCancelEditTag] = useState('');
  const [deletingCancelItem, setDeletingCancelItem] = useState(null);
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
  const [deletingItem, setDeletingItem] = useState(null);
  const [isHeaderInfoOpen, setIsHeaderInfoOpen] = useState(false);
  const [isHeaderInfoEditOpen, setIsHeaderInfoEditOpen] = useState(false);
  const [headerInfoDraft, setHeaderInfoDraft] = useState('');
  const headerInfoTimerRef = useRef(null);
  const fallbackRef = useRef(null);

  const sheetRange = data && data[0] ? data[0] : null;
  const rows = sheetRange && Array.isArray(sheetRange.data) ? sheetRange.data : [];
  const canEdit = typeof updateItem === 'function';
  const canInsert = typeof insertItem === 'function';
  const canDelete = typeof deleteItem === 'function';

  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [isSortMode, setIsSortMode] = useState(false);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [selectedBulkIds, setSelectedBulkIds] = useState([]);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [bulkColorAction, setBulkColorAction] = useState('keep');
  const [bulkTagAction, setBulkTagAction] = useState('keep');
  const [bulkTagValue, setBulkTagValue] = useState('');
  const [draggedItemId, setDraggedItemId] = useState(null);
  const [dragOverItemId, setDragOverItemId] = useState(null);

  useEffect(() => {
    if (!isAdminUnlocked) {
      setIsBulkMode(false);
    }
  }, [isAdminUnlocked]);

  useEffect(() => {
    setIsBulkMode(false);
    setSelectedBulkIds([]);
  }, [activeTab]);

  useEffect(() => {
    if (!isBulkMode) {
      setSelectedBulkIds([]);
    }
  }, [isBulkMode]);

  useEffect(() => {
    const keyBuffer = [];
    const targetSequence = ['KeyA', 'KeyD', 'KeyM', 'KeyI', 'KeyN'];
    const handleKeyDown = (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      keyBuffer.push(e.code);
      if (keyBuffer.length > 5) {
        keyBuffer.shift();
      }
      if (
        keyBuffer.length === 5 &&
        targetSequence.every((code, idx) => keyBuffer[idx] === code) &&
        canEdit === true
      ) {
        setIsAdminUnlocked((prev) => {
          const next = !prev;
          if (!next) {
            setIsSortMode(false);
          }
          return next;
        });
        keyBuffer.length = 0;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canEdit]);

  const { items, blocks, metaMap, metaRowIndex, tagColorsMap, tagColorsRowIndex } = useMemo(() => {
    const parsed = [];
    const blockList = [];
    let foundMetaMap = {};
    let foundMetaRowIndex = null;
    let foundTagColorsMap = {};
    let foundTagColorsRowIndex = null;

    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (r && Array.isArray(r.row) && typeof r.row[0] === 'string') {
        if (r.row[0].startsWith(META_PREFIX)) {
          foundMetaRowIndex = r.index_;
          try {
            foundMetaMap = JSON.parse(r.row[0].slice(META_PREFIX.length)) || {};
          } catch {
            foundMetaMap = {};
          }
        } else if (r.row[0].startsWith(TAG_COLORS_PREFIX)) {
          foundTagColorsRowIndex = r.index_;
          try {
            foundTagColorsMap = JSON.parse(r.row[0].slice(TAG_COLORS_PREFIX.length)) || {};
          } catch {
            foundTagColorsMap = {};
          }
        }
      }
    }

    for (let i = 0; i < rows.length - 1; i++) {
      const headerRowObj = rows[i];
      const bodyRowObj = rows[i + 1];
      if (!headerRowObj || !bodyRowObj) continue;

      const hRow = Array.isArray(headerRowObj.row) ? headerRowObj.row : [];
      const bRow = Array.isArray(bodyRowObj.row) ? bodyRowObj.row : [];

      if (typeof hRow[0] === 'string' && (hRow[0].startsWith(META_PREFIX) || hRow[0].startsWith(CANCEL_PREFIX) || hRow[0].startsWith(TAG_COLORS_PREFIX) || hRow[0].startsWith(INFO_PREFIX) || hRow[0].startsWith(NONRES_PREFIX) || hRow[0].startsWith(STATS_PREFIX))) continue;

      const hasHeaderText = hRow.some((cell) => typeof cell === 'string' && cell.trim().length > 0);
      const hasBodyText = bRow.some((cell) => typeof cell === 'string' && cell.trim().length > 0);

      if (hasHeaderText && hasBodyText) {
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
              title: cleanTitle,
              body: rawBody.trim(),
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
      tagColorsMap: foundTagColorsMap,
      tagColorsRowIndex: foundTagColorsRowIndex,
    };
  }, [rows]);

  const { cancelReasons, cancelRowIndex } = useMemo(() => {
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (r && Array.isArray(r.row) && typeof r.row[0] === 'string' && r.row[0].startsWith(CANCEL_PREFIX)) {
        try {
          const parsedList = JSON.parse(r.row[0].slice(CANCEL_PREFIX.length));
          if (Array.isArray(parsedList)) {
            return { cancelReasons: parsedList, cancelRowIndex: r.index_ };
          }
        } catch {
          // fallback to default
        }
        return { cancelReasons: DEFAULT_CANCEL_REASONS, cancelRowIndex: r.index_ };
      }
    }
    return { cancelReasons: DEFAULT_CANCEL_REASONS, cancelRowIndex: null };
  }, [rows]);

  const { nonResItems, nonResRowIndex } = useMemo(() => {
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (r && Array.isArray(r.row) && typeof r.row[0] === 'string' && r.row[0].startsWith(NONRES_PREFIX)) {
        try {
          const parsedList = JSON.parse(r.row[0].slice(NONRES_PREFIX.length));
          if (Array.isArray(parsedList)) {
            const enriched = parsedList.map((it) => {
              const newCreatedAt = typeof it.newCreatedAt === 'number' ? it.newCreatedAt : null;
              const isNew = newCreatedAt !== null && Date.now() - newCreatedAt < NEW_BADGE_DURATION_MS;
              return { ...it, isNew, isNonRes: true };
            });
            return { nonResItems: enriched, nonResRowIndex: r.index_ };
          }
        } catch {
          // fallback
        }
        return {
          nonResItems: DEFAULT_NONRES_TEMPLATES.map((it) => ({ ...it, isNew: false, isNonRes: true })),
          nonResRowIndex: r.index_,
        };
      }
    }
    return {
      nonResItems: DEFAULT_NONRES_TEMPLATES.map((it) => ({ ...it, isNew: false, isNonRes: true })),
      nonResRowIndex: null,
    };
  }, [rows]);

  const saveNonResItems = (nextList) => {
    if (!sheetRange) return;
    const cleanList = nextList.map(({ isNew, isNonRes, ...rest }) => rest);
    const serialized = NONRES_PREFIX + JSON.stringify(cleanList);
    if (nonResRowIndex !== null && updateItem) {
      updateItem(sheetRange.index_, nonResRowIndex, [serialized]);
    } else if (insertItem) {
      insertItem(sheetRange.index_, undefined, [serialized]);
    }
  };

  const { statsData, statsRowIndex } = useMemo(() => {
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (r && Array.isArray(r.row) && typeof r.row[0] === 'string' && r.row[0].startsWith(STATS_PREFIX)) {
        try { const p = JSON.parse(r.row[0].slice(STATS_PREFIX.length)); return { statsData: { copies: p.copies || {}, dailyVisitors: p.dailyVisitors || {} }, statsRowIndex: r.index_ }; } catch {}
        return { statsData: { copies: {}, dailyVisitors: {} }, statsRowIndex: r.index_ };
      }
    }
    return { statsData: { copies: {}, dailyVisitors: {} }, statsRowIndex: null };
  }, [rows]);

  const { headerInfo, headerInfoRowIndex } = useMemo(() => {
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      if (r && Array.isArray(r.row) && typeof r.row[0] === 'string' && r.row[0].startsWith(INFO_PREFIX)) {
        const val = r.row[0].slice(INFO_PREFIX.length);
        return {
          headerInfo: val || DEFAULT_HEADER_INFO,
          headerInfoRowIndex: r.index_,
        };
      }
    }
    return { headerInfo: DEFAULT_HEADER_INFO, headerInfoRowIndex: null };
  }, [rows]);

  const { onboardingItems, onboardingResetAt } = useMemo(() => {
    try {
      if (headerInfo && headerInfo.startsWith("{")) {
        const parsed = JSON.parse(headerInfo);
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
  }, [headerInfo]);

  useEffect(() => {
    if (!rows || rows.length === 0) {
      try { if (!localStorage.getItem("ftp_onboarding_seen_v1")) { setOnboardingSecondsLeft(15); setShowOnboarding(true); } } catch {}
      return;
    }
    try {
      const seenAt = Number(localStorage.getItem("ftp_onboarding_seen_v1")) || 0;
      const isExpired = !seenAt || (Date.now() - seenAt >= 604800000);
      const isResetByAdmin = onboardingResetAt > seenAt;
      if (isExpired || isResetByAdmin) {
        setOnboardingSecondsLeft(15);
        setShowOnboarding(true);
      }
    } catch {}
  }, [rows, onboardingResetAt]);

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
        vid = localStorage.getItem("ftp_visitor_id") || ("u_" + Math.random().toString(36).slice(2, 10));
        localStorage.setItem("ftp_visitor_id", vid);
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
    const iv = setInterval(flushStatsToSheet, 15000);
    return () => { clearTimeout(t1); clearInterval(iv); };
  }, [rows, statsRowIndex]);

  const handleSaveOnboardingItems = (e) => {
    e.preventDefault(); if (!sheetRange) return;
    const cleanItems = onboardingDraftList.filter((it) => it.title.trim() || it.text.trim());
    const effectiveReset = Math.max(onboardingResetAt, pendingResetAt);
    const payload = INFO_PREFIX + JSON.stringify({ items: cleanItems, resetAt: effectiveReset });
    if (headerInfoRowIndex !== null && updateItem) updateItem(sheetRange.index_, headerInfoRowIndex, [payload]);
    else if (insertItem) insertItem(sheetRange.index_, undefined, [payload]);
    setIsEditingOnboarding(false);
  };

  const handleResetOnboardingCacheAll = () => {
    if (!sheetRange) return;
    const current = isEditingOnboarding ? onboardingDraftList : onboardingItems;
    const now = Date.now();
    setPendingResetAt(now);
    const payload = INFO_PREFIX + JSON.stringify({ items: current, resetAt: now });
    if (headerInfoRowIndex !== null && updateItem) updateItem(sheetRange.index_, headerInfoRowIndex, [payload]);
    else if (insertItem) insertItem(sheetRange.index_, undefined, [payload]);
    setOnboardingCacheNotice(true);
    setTimeout(() => setOnboardingCacheNotice(false), 3000);
  };


  const handleHeaderInfoEnter = () => {
    if (headerInfoTimerRef.current) {
      clearTimeout(headerInfoTimerRef.current);
      headerInfoTimerRef.current = null;
    }
    setIsHeaderInfoOpen(true);
  };

  const handleHeaderInfoLeave = () => {
    if (headerInfoTimerRef.current) {
      clearTimeout(headerInfoTimerRef.current);
    }
    headerInfoTimerRef.current = setTimeout(() => {
      setIsHeaderInfoOpen(false);
    }, 150);
  };

  const handleSaveHeaderInfo = (e) => {
    e.preventDefault();
    if (!sheetRange) return;
    const textVal = headerInfoDraft.trim() || DEFAULT_HEADER_INFO;
    const serialized = INFO_PREFIX + textVal;
    if (headerInfoRowIndex !== null && updateItem) {
      updateItem(sheetRange.index_, headerInfoRowIndex, [serialized]);
    } else if (insertItem) {
      insertItem(sheetRange.index_, undefined, [serialized]);
    }
    setIsHeaderInfoEditOpen(false);
  };

  const availableCancelTags = useMemo(() => {
    const counts = new Map();
    cancelReasons.forEach((item) => {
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
  }, [cancelReasons]);

  const filteredCancelReasons = useMemo(() => {
    const q = cancelSearchQuery.trim().toLowerCase();
    const list = cancelReasons.filter((item) => {
      if (selectedCancelTag !== 'ALL') {
        const itemTags = item.tag
          ? item.tag.split(',').map((t) => t.trim()).filter(Boolean)
          : [];
        if (!itemTags.includes(selectedCancelTag)) return false;
      }
      if (!q) return true;
      return (
        item.text.toLowerCase().includes(q) ||
        (item.tag && item.tag.toLowerCase().includes(q))
      );
    });
    return {
      passport: list.filter((item) => item.category === 'passport'),
      additional: list.filter((item) => item.category === 'additional'),
    };
  }, [cancelReasons, cancelSearchQuery, selectedCancelTag]);

  const saveCancelReasons = (nextList) => {
    if (!sheetRange) return;
    const serialized = CANCEL_PREFIX + JSON.stringify(nextList);
    if (cancelRowIndex !== null && updateItem) {
      updateItem(sheetRange.index_, cancelRowIndex, [serialized]);
    } else if (insertItem) {
      insertItem(sheetRange.index_, undefined, [serialized]);
    }
  };

  const handleCopyCancel = (item) => {
    const textToCopy = formatTextForCopy(item.text);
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
      setCopiedCancelId(item.id);
      setTimeout(() => {
        setCopiedCancelId((prev) => (prev === item.id ? null : prev));
      }, 1500);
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

  const handleCreateCancelReason = (e) => {
    e.preventDefault();
    const textVal = cancelAddText.trim();
    if (!textVal) return;
    const cleanTag = cancelAddTag.trim();
    const newItem = {
      id: `c-${Date.now()}`,
      category: cancelAddCategory,
      text: textVal,
      ...(cleanTag ? { tag: cleanTag } : {}),
    };
    saveCancelReasons([...cancelReasons, newItem]);
    setCancelAddText('');
    setCancelAddTag('');
    setCancelAddCategory('passport');
    setIsCancelAddOpen(false);
  };

  const openCancelEdit = (item) => {
    setEditingCancelItem(item);
    setCancelEditCategory(item.category);
    setCancelEditText(item.text);
    setCancelEditTag(item.tag || '');
  };

  const handleSaveCancelEdit = (e) => {
    e.preventDefault();
    if (!editingCancelItem) return;
    const textVal = cancelEditText.trim();
    if (!textVal) return;
    const cleanTag = cancelEditTag.trim();
    const nextList = cancelReasons.map((item) => {
      if (item.id !== editingCancelItem.id) return item;
      const updated = { ...item, category: cancelEditCategory, text: textVal };
      if (cleanTag) {
        updated.tag = cleanTag;
      } else {
        delete updated.tag;
      }
      return updated;
    });
    saveCancelReasons(nextList);
    setEditingCancelItem(null);
  };

  const handleConfirmCancelDelete = () => {
    if (!deletingCancelItem) return;
    const nextList = cancelReasons.filter((item) => item.id !== deletingCancelItem.id);
    saveCancelReasons(nextList);
    if (editingCancelItem && editingCancelItem.id === deletingCancelItem.id) {
      setEditingCancelItem(null);
    }
    setDeletingCancelItem(null);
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

  const topFrequentTemplateIds = useMemo(() => {
    return items
      .filter((it) => !it.isNew && !favoriteIds.includes(it.id) && (usageCounts[it.id] || 0) >= 2)
      .sort((a, b) => (usageCounts[b.id] || 0) - (usageCounts[a.id] || 0))
      .slice(0, 7)
      .map((it) => it.id);
  }, [items, favoriteIds, usageCounts]);

  const topFrequentNonResIds = useMemo(() => {
    return nonResItems
      .filter((it) => !it.isNew && !favoriteIds.includes(it.id) && (usageCounts[it.id] || 0) >= 2)
      .sort((a, b) => (usageCounts[b.id] || 0) - (usageCounts[a.id] || 0))
      .slice(0, 7)
      .map((it) => it.id);
  }, [nonResItems, favoriteIds, usageCounts]);

  const favoriteTemplatesCount = useMemo(
    () => items.filter((it) => favoriteIds.includes(it.id)).length,
    [items, favoriteIds]
  );
  const favoriteNonResCount = useMemo(
    () => nonResItems.filter((it) => favoriteIds.includes(it.id)).length,
    [nonResItems, favoriteIds]
  );
  useEffect(() => {
    if (selectedTag === 'FAVORITES' && favoriteTemplatesCount === 0) {
      setSelectedTag('ALL');
    }
  }, [selectedTag, favoriteTemplatesCount]);

  useEffect(() => {
    if (selectedNonResTag === 'FAVORITES' && favoriteNonResCount === 0) {
      setSelectedNonResTag('ALL');
    }
  }, [selectedNonResTag, favoriteNonResCount]);
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = items.filter((item) => {
      if (selectedTag === 'FAVORITES') {
        if (!favoriteIds.includes(item.id)) return false;
      } else if (selectedTag !== 'ALL') {
        const itemTags = item.tag
          ? item.tag.split(',').map((t) => t.trim()).filter(Boolean)
          : [];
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
    const useSmartPriority = selectedTag === 'ALL' && !q;

    return matched.sort((a, b) => {
      if (a.isNew && b.isNew) {
        return (b.newCreatedAt || 0) - (a.newCreatedAt || 0);
      }
      if (a.isNew) return -1;
      if (b.isNew) return 1;

      if (useSmartPriority) {
        const aFav = favoriteIds.includes(a.id);
        const bFav = favoriteIds.includes(b.id);
        if (aFav !== bFav) return aFav ? -1 : 1;
        const aFreqIdx = topFrequentTemplateIds.indexOf(a.id);
        const bFreqIdx = topFrequentTemplateIds.indexOf(b.id);
        if (aFreqIdx !== -1 || bFreqIdx !== -1) {
          if (aFreqIdx !== -1 && bFreqIdx !== -1) return aFreqIdx - bFreqIdx;
          return aFreqIdx !== -1 ? -1 : 1;
        }
      }

      if (orderIndexMap) {
        const idxA = orderIndexMap.has(a.id) ? orderIndexMap.get(a.id) : Number.MAX_SAFE_INTEGER;
        const idxB = orderIndexMap.has(b.id) ? orderIndexMap.get(b.id) : Number.MAX_SAFE_INTEGER;
        if (idxA !== idxB) return idxA - idxB;
      }

      return 0;
    });
  }, [items, searchQuery, selectedTag, metaMap, favoriteIds, topFrequentTemplateIds]);

  const availableNonResTags = useMemo(() => {
    const counts = new Map();
    nonResItems.forEach((item) => {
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
  }, [nonResItems]);

  const filteredNonResItems = useMemo(() => {
    const q = nonResSearchQuery.trim().toLowerCase();
    const matched = nonResItems.filter((item) => {
      if (selectedNonResTag === 'FAVORITES') {
        if (!favoriteIds.includes(item.id)) return false;
      } else if (selectedNonResTag !== 'ALL') {
        const itemTags = item.tag
          ? item.tag.split(',').map((t) => t.trim()).filter(Boolean)
          : [];
        if (!itemTags.includes(selectedNonResTag)) return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        (item.tag && item.tag.toLowerCase().includes(q))
      );
    });

    const useSmartPriority = selectedNonResTag === 'ALL' && !q;

    return matched.sort((a, b) => {
      if (a.isNew && b.isNew) {
        return (b.newCreatedAt || 0) - (a.newCreatedAt || 0);
      }
      if (a.isNew) return -1;
      if (b.isNew) return 1;

      if (useSmartPriority) {
        const aFav = favoriteIds.includes(a.id);
        const bFav = favoriteIds.includes(b.id);
        if (aFav !== bFav) return aFav ? -1 : 1;
        const aFreqIdx = topFrequentNonResIds.indexOf(a.id);
        const bFreqIdx = topFrequentNonResIds.indexOf(b.id);
        if (aFreqIdx !== -1 || bFreqIdx !== -1) {
          if (aFreqIdx !== -1 && bFreqIdx !== -1) return aFreqIdx - bFreqIdx;
          return aFreqIdx !== -1 ? -1 : 1;
        }
      }

      return 0;
    });
  }, [nonResItems, nonResSearchQuery, selectedNonResTag, favoriteIds, topFrequentNonResIds]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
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
      setCopiedId(item.id);
      setUsageCounts((prev) => {
        const next = { ...prev, [item.id]: (prev[item.id] || 0) + 1 };
        try { localStorage.setItem('ftp_usage_v1', JSON.stringify(next)); } catch {}
        return next;
      });
      pendingStatsRef.current.copies[item.id] = (pendingStatsRef.current.copies[item.id] || 0) + 1;
      setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 1500);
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

  const handleSaveTagColor = (tagName, colorId) => {
    if (!tagName || !sheetRange) return;
    const nextTagColorsMap = { ...tagColorsMap };
    if (colorId) {
      nextTagColorsMap[tagName] = colorId;
    } else {
      delete nextTagColorsMap[tagName];
    }
    const serialized = TAG_COLORS_PREFIX + JSON.stringify(nextTagColorsMap);
    if (tagColorsRowIndex !== null && updateItem) {
      updateItem(sheetRange.index_, tagColorsRowIndex, [serialized]);
    } else if (insertItem) {
      insertItem(sheetRange.index_, undefined, [serialized]);
    }
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingItem || !sheetRange) return;

    if (editingItem.isNonRes) {
      const cleanTag = editTag.trim();
      const nextList = nonResItems.map((item) => {
        if (item.id !== editingItem.id) return item;
        return {
          ...item,
          title: editTitle.trim(),
          body: editBody.trim(),
          tag: cleanTag,
          color: editColor,
          newCreatedAt: editIsNew
            ? (editingItem.isNew && editingItem.newCreatedAt ? editingItem.newCreatedAt : Date.now())
            : null,
        };
      });
      saveNonResItems(nextList);
      setEditingItem(null);
      return;
    }

    if (!updateItem) return;

    const headerUpdate = [];
    headerUpdate[editingItem.colIndex] = editTitle.trim();
    updateItem(sheetRange.index_, editingItem.headerRowIndex, headerUpdate);

    const bodyUpdate = [];
    bodyUpdate[editingItem.colIndex] = editBody.trim();
    updateItem(sheetRange.index_, editingItem.bodyRowIndex, bodyUpdate);

    const nextMetaMap = { ...metaMap };
    const cleanTag = editTag.trim();
    if (cleanTag || editColor || editIsNew) {
      const updatedMeta = { tag: cleanTag, color: editColor };
      if (editIsNew) {
        updatedMeta.newCreatedAt = editingItem.isNew && editingItem.newCreatedAt
          ? editingItem.newCreatedAt
          : Date.now();
      }
      nextMetaMap[editingItem.id] = updatedMeta;
    } else {
      delete nextMetaMap[editingItem.id];
    }
    const serializedMeta = META_PREFIX + JSON.stringify(nextMetaMap);
    if (metaRowIndex !== null) {
      updateItem(sheetRange.index_, metaRowIndex, [serializedMeta]);
    } else if (insertItem) {
      insertItem(sheetRange.index_, undefined, [serializedMeta]);
    }

    setEditingItem(null);
  };

  const handleCreateTemplate = (e) => {
    e.preventDefault();
    if (!sheetRange) return;
    const titleVal = addTitle.trim();
    const bodyVal = addBody.trim();
    if (!titleVal || !bodyVal) return;

    if (activeTab === 'nonresidents') {
      const newItem = {
        id: `nr-${Date.now()}`,
        title: titleVal,
        body: bodyVal,
        tag: addTag.trim(),
        color: addColor,
        newCreatedAt: addIsNew ? Date.now() : null,
      };
      saveNonResItems([newItem, ...nonResItems]);
      setAddTitle('');
      setAddBody('');
      setAddTag('');
      setAddColor('');
      setAddIsNew(true);
      setIsAddOpen(false);
      return;
    }

    if (!insertItem) return;

    const nextHeaderIndex = rows.length > 0 ? rows[rows.length - 1].index_ + 1 : 0;
    const newItemId = `${nextHeaderIndex}-0`;

    insertItem(sheetRange.index_, undefined, [titleVal]);
    insertItem(sheetRange.index_, undefined, [bodyVal]);

    const cleanTag = addTag.trim();
    const nextMetaMap = { ...metaMap };
    if (cleanTag || addColor || addIsNew) {
      const newMeta = { tag: cleanTag, color: addColor };
      if (addIsNew) {
        newMeta.newCreatedAt = Date.now();
      }
      nextMetaMap[newItemId] = newMeta;
    } else {
      delete nextMetaMap[newItemId];
    }

    if (cleanTag || addColor || addIsNew || metaMap[newItemId]) {
      const serializedMeta = META_PREFIX + JSON.stringify(nextMetaMap);
      if (metaRowIndex !== null && updateItem) {
        updateItem(sheetRange.index_, metaRowIndex, [serializedMeta]);
      } else {
        insertItem(sheetRange.index_, undefined, [serializedMeta]);
      }
    }

    setAddTitle('');
    setAddBody('');
    setAddTag('');
    setAddColor('');
    setAddIsNew(true);
    setIsAddOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deletingItem || !sheetRange) return;

    if (deletingItem.isNonRes) {
      const nextList = nonResItems.filter((it) => it.id !== deletingItem.id);
      saveNonResItems(nextList);
      if (editingItem && editingItem.id === deletingItem.id) {
        setEditingItem(null);
      }
      setDeletingItem(null);
      return;
    }

    const siblingsInBlock = items.filter((it) => it.blockId === deletingItem.blockId);
    if (siblingsInBlock.length <= 1 && deleteItem) {
      deleteItem(sheetRange.index_, deletingItem.bodyRowIndex);
      deleteItem(sheetRange.index_, deletingItem.headerRowIndex);
    } else if (updateItem) {
      const headerClear = [];
      headerClear[deletingItem.colIndex] = '';
      updateItem(sheetRange.index_, deletingItem.headerRowIndex, headerClear);

      const bodyClear = [];
      bodyClear[deletingItem.colIndex] = '';
      updateItem(sheetRange.index_, deletingItem.bodyRowIndex, bodyClear);
    }

    if (editingItem && editingItem.id === deletingItem.id) {
      setEditingItem(null);
    }
    setDeletingItem(null);
  };

  const handleTemplateDrop = (targetId) => {
    if (!draggedItemId || draggedItemId === targetId || !sheetRange) return;
    const baseOrder = Array.isArray(metaMap.__order) && metaMap.__order.length > 0
      ? [...metaMap.__order]
      : items.map((it) => it.id);
    items.forEach((it) => {
      if (!baseOrder.includes(it.id)) {
        baseOrder.push(it.id);
      }
    });
    const fromIdx = baseOrder.indexOf(draggedItemId);
    const toIdx = baseOrder.indexOf(targetId);
    if (fromIdx === -1 || toIdx === -1) return;

    const nextOrder = [...baseOrder];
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
  };

  const [gridCols, setGridCols] = useState(() => {
    try {
      const saved = Number(localStorage.getItem('ftp_grid_cols'));
      if ([6, 7, 8].includes(saved)) return saved;
    } catch {}
    return 7;
  });

  const handleChangeGridCols = (cols) => {
    if (![6, 7, 8].includes(cols)) return;
    setGridCols(cols);
    try {
      localStorage.setItem('ftp_grid_cols', String(cols));
    } catch {}
  };

  const handleToggleBulkSelect = (id) => {
    setSelectedBulkIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkApply = (e) => {
    e.preventDefault();
    if (!sheetRange || selectedBulkIds.length === 0) return;

    const parseTags = (str) =>
      (str || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

    const newTags = parseTags(bulkTagValue);

    const computeNextTag = (existingTag) => {
      if (bulkTagAction === 'keep') return existingTag || '';
      if (bulkTagAction === 'clear') return '';
      if (bulkTagAction === 'replace') return newTags.join(', ');
      if (bulkTagAction === 'add') {
        const merged = [...parseTags(existingTag)];
        newTags.forEach((t) => {
          if (!merged.includes(t)) merged.push(t);
        });
        return merged.join(', ');
      }
      return existingTag || '';
    };

    if (activeTab === 'templates') {
      const nextMetaMap = { ...metaMap };
      selectedBulkIds.forEach((id) => {
        const existing = nextMetaMap[id] || {};
        const nextColor =
          bulkColorAction === 'keep'
            ? (existing.color || '')
            : bulkColorAction === 'none'
              ? ''
              : bulkColorAction;
        const nextTag = computeNextTag(existing.tag);
        const updated = {
          ...existing,
          color: nextColor,
          tag: nextTag,
        };
        if (updated.color || updated.tag || updated.newCreatedAt) {
          nextMetaMap[id] = updated;
        } else {
          delete nextMetaMap[id];
        }
      });

      const serializedMeta = META_PREFIX + JSON.stringify(nextMetaMap);
      if (metaRowIndex !== null && updateItem) {
        updateItem(sheetRange.index_, metaRowIndex, [serializedMeta]);
      } else if (insertItem) {
        insertItem(sheetRange.index_, undefined, [serializedMeta]);
      }
    } else if (activeTab === 'nonresidents') {
      const nextList = nonResItems.map((item) => {
        if (!selectedBulkIds.includes(item.id)) return item;
        const nextColor =
          bulkColorAction === 'keep'
            ? (item.color || '')
            : bulkColorAction === 'none'
              ? ''
              : bulkColorAction;
        const nextTag = computeNextTag(item.tag);
        return {
          ...item,
          color: nextColor,
          tag: nextTag,
        };
      });
      saveNonResItems(nextList);
    }

    setIsBulkModalOpen(false);
    setSelectedBulkIds([]);
    setBulkColorAction('keep');
    setBulkTagAction('keep');
    setBulkTagValue('');
  };

  const handleNonResDrop = (targetId) => {
    if (!draggedItemId || draggedItemId === targetId) return;
    const fromIdx = nonResItems.findIndex((it) => it.id === draggedItemId);
    const toIdx = nonResItems.findIndex((it) => it.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    const nextList = [...nonResItems];
    const temp = nextList[fromIdx];
    nextList[fromIdx] = nextList[toIdx];
    nextList[toIdx] = temp;
    saveNonResItems(nextList);
  };

  const handleCancelDrop = (targetId, category) => {
    if (!draggedItemId || draggedItemId === targetId) return;
    const fromIdx = cancelReasons.findIndex((it) => it.id === draggedItemId);
    const toIdx = cancelReasons.findIndex((it) => it.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    if (cancelReasons[fromIdx].category !== category || cancelReasons[toIdx].category !== category) return;
    const nextList = [...cancelReasons];
    const temp = nextList[fromIdx];
    nextList[fromIdx] = nextList[toIdx];
    nextList[toIdx] = temp;
    saveCancelReasons(nextList);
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
          data-canvas-id="sticky-top-container"
          className="sticky top-0 z-30 pt-3 pb-1"
          style={{ backgroundColor: THEME.bg }}
        >
        <header
          data-canvas-id="header-bar"
          className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
        >
          <div data-canvas-id="header-title-group" className="flex flex-wrap items-center gap-2.5">
            <div
              data-canvas-id="templates-toggle-capsule"
              className="inline-flex items-stretch rounded-xl border p-1"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.14)',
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
                className="inline-flex h-9 items-center justify-center rounded-lg px-3.5 transition-colors"
                style={{
                  backgroundColor: activeTab === 'nonresidents' ? THEME.primary : 'transparent',
                  color: activeTab === 'nonresidents' ? THEME.primaryFg : THEME.fg,
                }}
              >
                <span data-canvas-id="tab-nonresidents-flags" className="inline-flex items-center gap-1.5">
                  {renderFlagSvg('KG')}
                  {renderFlagSvg('UZ')}
                  {renderFlagSvg('TJ')}
                  {renderFlagSvg('KZ')}
                  {renderFlagSvg('AZ')}
                </span>
              </button>
            </div>
            <button
              type="button"
              data-canvas-id="tab-cancellations-btn"
              onClick={() => setActiveTab('cancellations')}
              className="rounded-xl border px-3.5 py-2 text-sm font-bold transition-colors"
              style={{
                backgroundColor: activeTab === 'cancellations' ? THEME.primary : THEME.card,
                borderColor: activeTab === 'cancellations'
                  ? THEME.primary
                  : isDark
                    ? 'rgba(255, 255, 255, 0.16)'
                    : 'rgba(15, 23, 42, 0.14)',
                color: activeTab === 'cancellations' ? THEME.primaryFg : THEME.fg,
              }}
            >
              <span data-canvas-id="tab-cancellations-text">Расшифровка отмен</span>
            </button>
            <span
              data-canvas-id="header-title-brand"
              className="ml-1 text-xl font-bold tracking-[-0.02em] sm:text-2xl"
              style={{ fontFamily: THEME.fontHeading, color: THEME.primary }}
            >
              ФИНТЕХПАРТНЕР
            </span>
            <button type="button" onClick={openOnboardingManual} title="Справка" className="relative inline-flex items-center justify-center rounded-full p-1 transition-all duration-500 hover:scale-110" style={{ color: THEME.primary, boxShadow: highlightInfoIcon ? "0 0 16px 4px " + THEME.primary : "none", backgroundColor: highlightInfoIcon ? "rgba(32,148,200,0.22)" : "transparent" }}>{highlightInfoIcon && <span className="pointer-events-none absolute inset-0 animate-ping rounded-full opacity-75" style={{ backgroundColor: THEME.primary }} />}<Info className="relative h-5 w-5" /></button>
          </div>
                      {showCancelCopyHint && (
            <div
              data-canvas-id="header-copy-hint"
              className={"mx-auto flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold shadow-sm transition-all duration-500 " + (cancelCopyHintFading ? "opacity-0 -translate-y-1 pointer-events-none" : "opacity-100 translate-y-0")}
              style={{
                backgroundColor: isDark ? "#1E293B" : THEME.lane,
                borderColor: THEME.primary,
                color: isDark ? "#FFFFFF" : THEME.fg,
              }}
            >
              <Copy className="h-4 w-4 shrink-0" style={{ color: isDark ? "#38BDF8" : THEME.primary }} />
              <span style={{ color: isDark ? "#FFFFFF" : THEME.fg }}>
                Скопировать текст можно с помощью нажатия на ячейку
              </span>
            </div>
          )}
          <div
            data-canvas-id="header-controls"
            className="flex flex-wrap items-center gap-2"
          >
            {canEdit && isAdminUnlocked && (
              <>
                <button
                  type="button"
                  data-canvas-id="admin-exit-badge"
                  onClick={() => { setIsAdminUnlocked(false); setIsSortMode(false); setIsBulkMode(false); }}
                  title="Выйти из режима администратора"
                  className="inline-flex items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-extrabold tracking-wider transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: isDark ? "rgba(56, 189, 248, 0.16)" : "rgba(32, 148, 200, 0.12)",
                    borderColor: THEME.primary,
                    color: THEME.primary,
                  }}
                >
                  <span>ADMIN</span>
                  <X className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  data-canvas-id="sort-mode-toggle-btn"
                  onClick={() => {
                    setIsSortMode((prev) => {
                      const next = !prev;
                      if (next) setIsBulkMode(false);
                      return next;
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: isSortMode ? THEME.primary : THEME.card,
                    borderColor: isSortMode
                      ? THEME.primary
                      : isDark
                        ? 'rgba(255, 255, 255, 0.16)'
                        : 'rgba(15, 23, 42, 0.14)',
                    color: isSortMode ? THEME.primaryFg : THEME.fg,
                  }}
                >
                  <GripVertical className="h-3.5 w-3.5" />
                  <span data-canvas-id="sort-mode-toggle-text">
                    {isSortMode ? 'Готово (сортировка)' : 'Режим сортировки'}
                  </span>
                </button>
                <button
                  type="button"
                  data-canvas-id="admin-stats-btn"
                  onClick={() => { flushStatsToSheet(); setIsStatsModalOpen(true); }}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors hover:opacity-85"
                  style={{ backgroundColor: THEME.card, borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.14)', color: THEME.fg }}
                >
                  <BarChart3 className="h-3.5 w-3.5" style={{ color: THEME.primary }} />
                  <span>Статистика</span>
                </button>
                <button
                  type="button"
                  data-canvas-id="admin-bulk-mode-btn"
                  onClick={() => {
                    setIsBulkMode((prev) => {
                      const next = !prev;
                      if (next) setIsSortMode(false);
                      return next;
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: isBulkMode ? THEME.primary : THEME.card,
                    borderColor: isBulkMode
                      ? THEME.primary
                      : isDark
                        ? 'rgba(255, 255, 255, 0.16)'
                        : 'rgba(15, 23, 42, 0.14)',
                    color: isBulkMode ? THEME.primaryFg : THEME.fg,
                  }}
                >
                  <Check className="h-3.5 w-3.5" />
                  <span data-canvas-id="admin-bulk-mode-text">Массово</span>
                </button>
                              </>
            )}
            {activeTab !== 'cancellations' && (
            <div
              data-canvas-id="grid-cols-switcher"
              className="inline-flex h-[42px] items-center gap-1 rounded-xl border p-1"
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
              {[6, 7, 8].map((cols) => {
                const isActive = gridCols === cols;
                return (
                  <button
                    key={cols}
                    type="button"
                    data-canvas-id={"grid-cols-btn-" + cols}
                    onClick={() => handleChangeGridCols(cols)}
                    className="inline-flex h-full items-center justify-center rounded-lg px-2.5 text-xs font-bold transition-colors"
                    style={{
                      backgroundColor: isActive ? THEME.primary : 'transparent',
                      color: isActive ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id={"grid-cols-btn-" + cols + "-text"}>{cols}</span>
                  </button>
                );
              })}
            </div>
            )}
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
                  color: isDark ? '#FEF08A' : THEME.mutedText,
                }}
              >
                <Moon className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              data-canvas-id="compact-mode-toggle-btn"
              onClick={handleToggleCompactMode}
              title={isCompactMode ? 'Полный вид' : 'Компактный режим (только заголовки)'}
              className="inline-flex h-[42px] items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: isCompactMode ? THEME.primary : THEME.card,
                borderColor: isCompactMode
                  ? THEME.primary
                  : isDark
                    ? 'rgba(255, 255, 255, 0.16)'
                    : 'rgba(15, 23, 42, 0.14)',
                color: isCompactMode ? THEME.primaryFg : THEME.fg,
              }}
            >
              {isCompactMode ? <LayoutGrid className="h-4 w-4" /> : <Rows3 className="h-4 w-4" />}
              <span data-canvas-id="compact-mode-toggle-text" className="hidden sm:inline">
                {isCompactMode ? 'Полный вид' : 'Компактно'}
              </span>
            </button>
          </div>
        </header>

        {activeTab === 'templates' && (
        <div
          data-canvas-id="filter-toolbar"
          className="mb-3 flex w-full flex-col gap-3 rounded-xl border px-3.5 py-2.5 sm:min-h-[64px] sm:flex-row sm:items-center sm:justify-between"
          style={{
            backgroundColor: isDark ? THEME.lane : '#E2F1FA',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(32, 148, 200, 0.18)',
          }}
        >
          <div data-canvas-id="search-controls-group" className="flex w-full items-center gap-2 sm:w-[245px] sm:shrink-0">
            <div data-canvas-id="search-wrapper" className="relative w-full flex-1">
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
                !isDark && selectedTag !== 'ALL'
                  ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]'
                  : 'shadow-sm'
              }`}
              style={{
                backgroundColor: selectedTag === 'ALL' ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                borderColor: selectedTag === 'ALL'
                  ? THEME.primary
                  : isDark
                    ? 'rgba(255, 255, 255, 0.18)'
                    : '#CBD5E1',
                color: selectedTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
              }}
            >
              <Tag className="h-3.5 w-3.5" />
              <span data-canvas-id="tag-filter-all-text">Все</span>
              <span
                data-canvas-id="tag-filter-all-count"
                className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                style={{
                  backgroundColor: selectedTag === 'ALL'
                    ? 'rgba(255, 255, 255, 0.2)'
                    : isDark
                      ? 'rgba(255, 255, 255, 0.1)'
                      : '#EBF6FC',
                  color: selectedTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.mutedText : '#0369A1'),
                }}
              >
                {items.length}
              </span>
            </button>
            {favoriteTemplatesCount > 0 && (
            <button
              type="button"
              data-canvas-id="tag-filter-favorites"
              onClick={() => setSelectedTag('FAVORITES')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                !isDark && selectedTag !== 'FAVORITES'
                  ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]'
                  : 'shadow-sm'
              }`}
              style={{
                backgroundColor: selectedTag === 'FAVORITES' ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                borderColor: selectedTag === 'FAVORITES'
                  ? THEME.primary
                  : isDark
                    ? 'rgba(255, 255, 255, 0.18)'
                    : '#CBD5E1',
                color: selectedTag === 'FAVORITES' ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
              }}
            >
              <Star className="h-3.5 w-3.5" style={{ color: selectedTag === 'FAVORITES' ? THEME.primaryFg : '#F59E0B' }} />
              <span data-canvas-id="tag-filter-favorites-text">Избранное</span>
              <span
                data-canvas-id="tag-filter-favorites-count"
                className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                style={{
                  backgroundColor: selectedTag === 'FAVORITES'
                    ? 'rgba(255, 255, 255, 0.2)'
                    : isDark
                      ? 'rgba(255, 255, 255, 0.1)'
                      : '#FEF3C7',
                  color: selectedTag === 'FAVORITES' ? THEME.primaryFg : (isDark ? '#FDE68A' : '#92400E'),
                }}
              >
                {favoriteTemplatesCount}
              </span>
            </button>
            )}
            {availableTags.map((t) => {
              const active = selectedTag === t.name;
              const slug = encodeURIComponent(t.name);
              const tagColorId = tagColorsMap[t.name];
              const colorObj = tagColorId ? TEMPLATE_COLORS.find((c) => c.id === tagColorId) : null;

              const darkTag = colorObj ? DARK_TAG_STYLES[colorObj.id] : null;

              const btnStyle = colorObj
                ? isDark
                  ? {
                      background: active ? colorObj.dot : (darkTag && darkTag.bg ? darkTag.bg : colorObj.darkBg),
                      borderColor: active ? '#FFFFFF' : (darkTag ? darkTag.border : colorObj.dot),
                      borderWidth: active ? '2px' : '1px',
                      color: active ? '#FFFFFF' : (darkTag ? darkTag.text : '#F1F5F9'),
                    }
                  : {
                      background: active ? colorObj.dot : colorObj.bg,
                      borderColor: active ? '#0F172A' : colorObj.border,
                      borderWidth: active ? '2px' : '1px',
                      color: active ? '#FFFFFF' : '#0F172A',
                    }
                : {
                    backgroundColor: active ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                    borderColor: active
                      ? THEME.primary
                      : isDark
                        ? 'rgba(255, 255, 255, 0.18)'
                        : '#CBD5E1',
                    color: active ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
                  };

              const countStyle = colorObj
                ? {
                    backgroundColor: active
                      ? 'rgba(255, 255, 255, 0.25)'
                      : isDark
                        ? 'rgba(255, 255, 255, 0.12)'
                        : 'rgba(15, 23, 42, 0.08)',
                    color: active
                      ? '#FFFFFF'
                      : isDark
                        ? (darkTag ? darkTag.text : '#F1F5F9')
                        : '#0F172A',
                  }
                : {
                    backgroundColor: active
                      ? 'rgba(255, 255, 255, 0.2)'
                      : isDark
                        ? 'rgba(255, 255, 255, 0.1)'
                        : '#EBF6FC',
                    color: active ? THEME.primaryFg : (isDark ? THEME.mutedText : '#0369A1'),
                  };

              return (
                <button
                  key={t.name}
                  type="button"
                  data-canvas-id={`tag-filter-${slug}`}
                  onClick={() => setSelectedTag(t.name)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    !colorObj && !isDark && !active
                      ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]'
                      : 'shadow-sm'
                  }`}
                  style={btnStyle}
                >
                  <span data-canvas-id={`tag-filter-${slug}-label`}>{renderTagWithFlag(t.name)}</span>
                  <span
                    data-canvas-id={`tag-filter-${slug}-count`}
                    className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                    style={countStyle}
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
                backgroundColor: isDark ? THEME.lane : '#E2F1FA',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(32, 148, 200, 0.18)',
              }}
            >
              <div data-canvas-id="nonres-search-controls-group" className="flex w-full items-center gap-2 sm:w-[245px] sm:shrink-0">
                <div data-canvas-id="nonres-search-wrapper" className="relative w-full flex-1">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
                    style={{ color: THEME.mutedText }}
                  />
                  <input
                    type="text"
                    data-canvas-id="nonres-search-input"
                    value={nonResSearchQuery}
                    onChange={(e) => setNonResSearchQuery(e.target.value)}
                    placeholder="Поиск по названию или тексту…"
                    className="w-full rounded-lg border py-2 pl-8 pr-7 text-xs outline-none transition-colors"
                    style={{
                      backgroundColor: isDark ? THEME.card : '#FFFFFF',
                      borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.12)',
                      color: THEME.fg,
                    }}
                  />
                  {nonResSearchQuery && (
                    <button
                      type="button"
                      data-canvas-id="nonres-search-clear-btn"
                      onClick={() => setNonResSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 hover:bg-black/5"
                      style={{ color: THEME.mutedText }}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div
                data-canvas-id="nonres-tag-filter-group"
                className="flex flex-1 flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  data-canvas-id="nonres-tag-filter-all"
                  onClick={() => setSelectedNonResTag('ALL')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    !isDark && selectedNonResTag !== 'ALL'
                      ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]'
                      : 'shadow-sm'
                  }`}
                  style={{
                    backgroundColor: selectedNonResTag === 'ALL' ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                    borderColor: selectedNonResTag === 'ALL'
                      ? THEME.primary
                      : isDark
                        ? 'rgba(255, 255, 255, 0.18)'
                        : '#CBD5E1',
                    color: selectedNonResTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
                  }}
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span data-canvas-id="nonres-tag-filter-all-text">Все</span>
                  <span
                    data-canvas-id="nonres-tag-filter-all-count"
                    className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                    style={{
                      backgroundColor: selectedNonResTag === 'ALL'
                        ? 'rgba(255, 255, 255, 0.2)'
                        : isDark
                          ? 'rgba(255, 255, 255, 0.1)'
                          : '#EBF6FC',
                      color: selectedNonResTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.mutedText : '#0369A1'),
                    }}
                  >
                    {nonResItems.length}
                  </span>
                </button>
                {favoriteNonResCount > 0 && (
                <button
                  type="button"
                  data-canvas-id="nonres-tag-filter-favorites"
                  onClick={() => setSelectedNonResTag('FAVORITES')}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    !isDark && selectedNonResTag !== 'FAVORITES'
                      ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]'
                      : 'shadow-sm'
                  }`}
                  style={{
                    backgroundColor: selectedNonResTag === 'FAVORITES' ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                    borderColor: selectedNonResTag === 'FAVORITES'
                      ? THEME.primary
                      : isDark
                        ? 'rgba(255, 255, 255, 0.18)'
                        : '#CBD5E1',
                    color: selectedNonResTag === 'FAVORITES' ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
                  }}
                >
                  <Star className="h-3.5 w-3.5" style={{ color: selectedNonResTag === 'FAVORITES' ? THEME.primaryFg : '#F59E0B' }} />
                  <span data-canvas-id="nonres-tag-filter-favorites-text">Избранное</span>
                  <span
                    data-canvas-id="nonres-tag-filter-favorites-count"
                    className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                    style={{
                      backgroundColor: selectedNonResTag === 'FAVORITES'
                        ? 'rgba(255, 255, 255, 0.2)'
                        : isDark
                          ? 'rgba(255, 255, 255, 0.1)'
                          : '#FEF3C7',
                      color: selectedNonResTag === 'FAVORITES' ? THEME.primaryFg : (isDark ? '#FDE68A' : '#92400E'),
                    }}
                  >
                    {favoriteNonResCount}
                  </span>
                </button>
                )}
                {availableNonResTags.map((t) => {
                  const active = selectedNonResTag === t.name;
                  const slug = encodeURIComponent(t.name);
                  const tagColorId = tagColorsMap[t.name];
                  const colorObj = tagColorId ? TEMPLATE_COLORS.find((c) => c.id === tagColorId) : null;

                  const darkTag = colorObj ? DARK_TAG_STYLES[colorObj.id] : null;

                  const btnStyle = colorObj
                    ? isDark
                      ? {
                          background: active ? colorObj.dot : (darkTag && darkTag.bg ? darkTag.bg : colorObj.darkBg),
                          borderColor: active ? '#FFFFFF' : (darkTag ? darkTag.border : colorObj.dot),
                          borderWidth: active ? '2px' : '1px',
                          color: active ? '#FFFFFF' : (darkTag ? darkTag.text : '#F1F5F9'),
                        }
                      : {
                          background: active ? colorObj.dot : colorObj.bg,
                          borderColor: active ? '#0F172A' : colorObj.border,
                          borderWidth: active ? '2px' : '1px',
                          color: active ? '#FFFFFF' : '#0F172A',
                        }
                    : {
                        backgroundColor: active ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                        borderColor: active
                          ? THEME.primary
                          : isDark
                            ? 'rgba(255, 255, 255, 0.18)'
                            : '#CBD5E1',
                        color: active ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
                      };

                  const countStyle = colorObj
                    ? {
                        backgroundColor: active
                          ? 'rgba(255, 255, 255, 0.25)'
                          : isDark
                            ? 'rgba(255, 255, 255, 0.12)'
                            : 'rgba(15, 23, 42, 0.08)',
                        color: active
                          ? '#FFFFFF'
                          : isDark
                            ? (darkTag ? darkTag.text : '#F1F5F9')
                            : '#0F172A',
                      }
                    : {
                        backgroundColor: active
                          ? 'rgba(255, 255, 255, 0.2)'
                          : isDark
                            ? 'rgba(255, 255, 255, 0.1)'
                            : '#EBF6FC',
                        color: active ? THEME.primaryFg : (isDark ? THEME.mutedText : '#0369A1'),
                      };

                  return (
                    <button
                      key={t.name}
                      type="button"
                      data-canvas-id={`nonres-tag-filter-${slug}`}
                      onClick={() => setSelectedNonResTag(t.name)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        !colorObj && !isDark && !active
                          ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]'
                          : 'shadow-sm'
                      }`}
                      style={btnStyle}
                    >
                      <span data-canvas-id={`nonres-tag-filter-${slug}-label`}>{renderTagWithFlag(t.name)}</span>
                      <span
                        data-canvas-id={`nonres-tag-filter-${slug}-count`}
                        className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                        style={countStyle}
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
              className="mb-3 flex w-full flex-col gap-2.5 rounded-xl border px-3.5 py-2.5 sm:min-h-[64px] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between"
              style={{
                backgroundColor: isDark ? THEME.lane : '#E2F1FA',
                borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(32, 148, 200, 0.18)',
              }}
            >
              <div
                data-canvas-id="cancellations-instruction-wrap"
                className="flex min-w-0 flex-1 items-start gap-2.5"
              >
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0"
                  style={{ color: THEME.primary }}
                />
                <p
                  data-canvas-id="cancellations-instruction"
                  className={`text-xs sm:text-[15px] ${availableCancelTags.length === 0 ? 'lg:whitespace-nowrap' : ''} font-medium leading-snug`}
                  style={{ color: THEME.fg }}
                >
                  При отмене заявки по андеррайтингу укажите причину в ПО: нажмите на нужную ячейку, чтобы скопировать текст, и вставьте его в карточку клиента.
                </p>
              </div>
              {availableCancelTags.length > 0 && (
                <div
                  data-canvas-id="cancellations-tag-filter-group"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  <button
                    type="button"
                    data-canvas-id="cancel-tag-filter-all"
                    onClick={() => setSelectedCancelTag('ALL')}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      !isDark && selectedCancelTag !== 'ALL'
                        ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]'
                        : 'shadow-sm'
                    }`}
                    style={{
                      backgroundColor: selectedCancelTag === 'ALL' ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                      borderColor: selectedCancelTag === 'ALL'
                        ? THEME.primary
                        : isDark
                          ? 'rgba(255, 255, 255, 0.18)'
                          : '#CBD5E1',
                      color: selectedCancelTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
                    }}
                  >
                    <Tag className="h-3.5 w-3.5" />
                    <span data-canvas-id="cancel-tag-filter-all-text">Все</span>
                    <span
                      data-canvas-id="cancel-tag-filter-all-count"
                      className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                      style={{
                        backgroundColor: selectedCancelTag === 'ALL'
                          ? 'rgba(255, 255, 255, 0.2)'
                          : isDark
                            ? 'rgba(255, 255, 255, 0.1)'
                            : '#EBF6FC',
                        color: selectedCancelTag === 'ALL' ? THEME.primaryFg : (isDark ? THEME.mutedText : '#0369A1'),
                      }}
                    >
                      {cancelReasons.length}
                    </span>
                  </button>
                  {availableCancelTags.map((t) => {
                    const active = selectedCancelTag === t.name;
                    const slug = encodeURIComponent(t.name);
                    return (
                      <button
                        key={t.name}
                        type="button"
                        data-canvas-id={`cancel-tag-filter-${slug}`}
                        onClick={() => setSelectedCancelTag(t.name)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                          !isDark && !active
                            ? 'shadow-2xs hover:!bg-[#F8FAFC] hover:!border-[#94A3B8]'
                            : 'shadow-sm'
                        }`}
                        style={{
                          backgroundColor: active ? THEME.primary : (isDark ? THEME.card : '#FFFFFF'),
                          borderColor: active
                            ? THEME.primary
                            : isDark
                              ? 'rgba(255, 255, 255, 0.18)'
                              : '#CBD5E1',
                          color: active ? THEME.primaryFg : (isDark ? THEME.fg : '#1E293B'),
                        }}
                      >
                        <span data-canvas-id={`cancel-tag-filter-${slug}-label`}>{t.name}</span>
                        <span
                          data-canvas-id={`cancel-tag-filter-${slug}-count`}
                          className="rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none"
                          style={{
                            backgroundColor: active
                              ? 'rgba(255, 255, 255, 0.2)'
                              : isDark
                                ? 'rgba(255, 255, 255, 0.1)'
                                : '#EBF6FC',
                            color: active ? THEME.primaryFg : (isDark ? THEME.mutedText : '#0369A1'),
                          }}
                        >
                          {t.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
              <div data-canvas-id="cancellations-search-wrapper" className="relative w-full sm:w-64 shrink-0">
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

        {activeTab === 'templates' ? (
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
              const isExpanded = Boolean(expandedIds[item.id]);
              const displayBody = formatTextForCopy(item.body).replace(/^\s*\[~robot1c\]\s*/i, '');
const isUltraWide = typeof window !== 'undefined' && window.innerWidth >= 2000;
const maxChars = isUltraWide
  ? (gridCols >= 8 ? 115 : gridCols === 7 ? 135 : 165)
  : (gridCols >= 8 ? 52 : gridCols === 7 ? 64 : 85);
const maxLines = isUltraWide ? 3 : 2;
const needsCollapse = displayBody.length > maxChars || displayBody.split('\n').length > maxLines;
              const colorObj = item.color ? TEMPLATE_COLORS.find((c) => c.id === item.color) : null;
              const cardTitleColor = isDark ? '#F1F5F9' : colorObj ? '#0F172A' : THEME.fg;
              const cardBodyColor = isDark ? '#CBD5E1' : colorObj ? '#334155' : THEME.mutedText;
              const cardExpandColor = isDark ? '#7DD3FC' : colorObj ? '#0369A1' : THEME.primary;
              const cardInnerBorder = isDark
                ? 'rgba(255, 255, 255, 0.1)'
                : colorObj
                  ? 'rgba(15, 23, 42, 0.1)'
                  : 'rgba(15, 23, 42, 0.08)';

              const isDragOver = isSortMode && dragOverItemId === item.id && draggedItemId !== item.id;
              const isBulkSelected = isBulkMode && selectedBulkIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  data-canvas-id={`macro-card-${item.id}`}
                  draggable={isSortMode}
                  onDragStart={() => {
                    if (!isSortMode) return;
                    setDraggedItemId(item.id);
                  }}
                  onDragOver={(e) => {
                    if (!isSortMode) return;
                    e.preventDefault();
                    if (dragOverItemId !== item.id) {
                      setDragOverItemId(item.id);
                    }
                  }}
                  onDragLeave={() => {
                    if (!isSortMode) return;
                    if (dragOverItemId === item.id) {
                      setDragOverItemId(null);
                    }
                  }}
                  onDrop={(e) => {
                    if (!isSortMode) return;
                    e.preventDefault();
                    handleTemplateDrop(item.id);
                    setDraggedItemId(null);
                    setDragOverItemId(null);
                  }}
                  onDragEnd={() => {
                    setDraggedItemId(null);
                    setDragOverItemId(null);
                  }}
                  onClick={() => {
                    if (isBulkMode) {
                      handleToggleBulkSelect(item.id);
                    } else if (!isSortMode) {
                      handleCopy(item);
                    }
                  }}
                  className={`group flex flex-col justify-between rounded-xl border ${gridCols >= 7 ? 'p-1.5 min-[2000px]:p-2.5' : 'p-2 min-[2000px]:p-3'} shadow-xs transition-all hover:shadow-md ${
                    isSortMode ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                  }`}
                  style={{
                    background: colorObj ? (isDark ? colorObj.darkBg : colorObj.bg) : THEME.card,
                    borderColor: isBulkSelected
                      ? THEME.primary
                      : isDragOver
                        ? THEME.primary
                        : isCopied
                          ? THEME.accent
                          : item.isNew
                            ? '#22C55E'
                            : colorObj
                              ? isDark
                                ? colorObj.darkBorder
                                : colorObj.border
                              : isDark
                                ? 'rgba(255, 255, 255, 0.12)'
                                : 'rgba(15, 23, 42, 0.09)',
                    borderStyle: isSortMode ? 'dashed' : undefined,
                    borderWidth: isBulkSelected || isDragOver ? '2px' : !isCopied && item.isNew ? '1.5px' : undefined,
                    boxShadow: isBulkSelected
                      ? `0 0 0 3px ${THEME.primary}33`
                      : isDragOver
                        ? `0 0 0 2px ${THEME.primary}33`
                        : !isCopied && item.isNew
                          ? isDark
                            ? '0 0 12px rgba(34, 197, 94, 0.35), inset 0 0 6px rgba(34, 197, 94, 0.12)'
                            : '0 0 10px rgba(34, 197, 94, 0.25)'
                          : undefined,
                  }}
                >
                  <div data-canvas-id={`macro-card-${item.id}-top`}>
                    <div
                      data-canvas-id={`macro-card-${item.id}-header`}
                      className={`flex min-h-[26px] items-center justify-between gap-1.5 ${isCompactMode ? 'mb-0 pb-0' : 'mb-1.5 border-b pb-1.5'}`}
                      style={{ borderColor: cardInnerBorder }}
                    >
                      <div data-canvas-id={`macro-card-${item.id}-title-wrap`} className="flex min-w-0 flex-1 items-center gap-1.5">
                        {isSortMode && (
                          <GripVertical
                            className="h-4 w-4 shrink-0"
                            style={{ color: cardBodyColor }}
                          />
                        )}
                        <AutoFitTitle canvasId={"macro-card-"+item.id+"-title"} text={item.title} query={searchQuery} renderHighlighted={renderHighlighted} gridCols={gridCols} className={(gridCols >= 7 ? "text-[13.5px] min-[2000px]:text-[15.5px]" : "text-[15px] min-[2000px]:text-[17px]") + " font-bold leading-snug"} style={{ color: cardTitleColor }} />
                      </div>

                      <div
                        data-canvas-id={`macro-card-${item.id}-actions`}
                        className="flex shrink-0 items-center gap-1"
                      >
                        {isBulkMode ? (
                          <span
                            data-canvas-id={`macro-card-${item.id}-bulk-checkbox`}
                            className="inline-flex h-5 w-5 items-center justify-center rounded-md border transition-colors"
                            style={{
                              backgroundColor: isBulkSelected ? THEME.primary : (isDark ? '#0F172A' : '#FFFFFF'),
                              borderColor: isBulkSelected ? THEME.primary : (isDark ? 'rgba(255,255,255,0.3)' : 'rgba(15,23,42,0.28)'),
                              color: THEME.primaryFg,
                            }}
                          >
                            {isBulkSelected && <Check className="h-3.5 w-3.5" />}
                          </span>
                        ) : (
                          <>
                            <button
                              type="button"
                              data-canvas-id={`macro-card-${item.id}-fav-btn`}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(item.id);
                              }}
                              title={favoriteIds.includes(item.id) ? 'Убрать из избранного' : 'В избранное'}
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
                          </>
                        )}
                      </div>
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

                  {(!isCompactMode || isCopied || item.isNew || topFrequentTemplateIds.includes(item.id)) && (
                    <div
                      data-canvas-id={`macro-card-${item.id}-footer`}
                      className={`flex items-center justify-between gap-2 ${isCompactMode ? 'mt-1' : 'mt-1.5 min-h-[20px]'}`}
                    >
                      {!isCompactMode && needsCollapse ? (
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
                      ) : (
                        <span data-canvas-id={`macro-card-${item.id}-expand-placeholder`} />
                      )}

                      <div
                        data-canvas-id={`macro-card-${item.id}-footer-right`}
                        className="flex shrink-0 items-center gap-1"
                      >
                        {!item.isNew && !favoriteIds.includes(item.id) && topFrequentTemplateIds.includes(item.id) && (
                          <span
                            data-canvas-id={`macro-card-${item.id}-frequent-badge`}
                            title="Ваш частый шаблон"
                            className="inline-flex items-center rounded-md px-1 py-0.5"
                          >
                            <Flame className="h-3.5 w-3.5 text-orange-500" fill="#F97316" />
                          </span>
                        )}
                        {isCopied ? (
                          <span
                            data-canvas-id={`macro-card-${item.id}-copied-badge`}
                            className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold"
                            style={{
                              backgroundColor: THEME.status.success.bg,
                              color: THEME.status.success.fg,
                            }}
                          >
                            <Check className="h-3 w-3" />
                            <span data-canvas-id={`macro-card-${item.id}-copied-text`}>Скопировано</span>
                          </span>
                        ) : item.isNew ? (
                          <span
                            data-canvas-id={`macro-card-${item.id}-new-badge`}
                            className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-xs"
                            style={{
                              backgroundColor: '#22C55E',
                              color: '#3e4041',
                            }}
                          >
                            НОВЫЙ ШАБЛОН
                          </span>
                        ) : null}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
       <div     
          data-canvas-id="bottom-add-bar"
          className="mt-4 flex w-full flex-wrap items-center justify-between gap-2 border-t pt-4"
          style={{
            borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)',
          }}
        >
          {canInsert && isAdminUnlocked ? (
            <button
              type="button"
              data-canvas-id="add-template-btn"
              onClick={() => {
                setAddIsNew(true);
                setIsAddOpen(true);
              }}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: THEME.primary,
                color: THEME.primaryFg,
              }}
            >
              <Plus className="h-3.5 w-3.5" />
              <span data-canvas-id="add-template-text">Добавить шаблон</span>
            </button>
          ) : (
            (Object.keys(usageCounts).length > 0 ? (
              <button
                type="button"
                data-canvas-id="reset-frequent-btn"
                onClick={() => { setUsageCounts({}); try { localStorage.removeItem("ftp_usage_v1"); } catch {} }}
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
            ) : <div />)
          )}

          <div data-canvas-id="bottom-right-group" className="ml-auto flex flex-wrap items-center gap-3" className="flex flex-wrap items-center gap-3">
            <span data-canvas-id="bottom-contact-note" className="text-xs" style={{ color: THEME.mutedText }}>
              По всем вопросам и предложениям новых шаблонов:{' '}
              <button
                type="button"
                data-canvas-id="bottom-contact-link"
                onClick={() => followLink && followLink('https://mail.google.com/chat/u/0/#chat/dm?email=sugrigoryev@web-zaim.ru')}
                title="Написать в Google Chat (sugrigoryev@web-zaim.ru)"
                className="cursor-pointer font-semibold hover:underline"
                style={{ color: THEME.primary }}
              >
                Григорьев Сергей Юрьевич
              </button>
            </span>
          </div>
        </div>
          </>
        ) : activeTab === 'nonresidents' ? (
          <>
            {filteredNonResItems.length === 0 ? (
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
                    setNonResSearchQuery('');
                    setSelectedNonResTag('ALL');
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
                {filteredNonResItems.map((item) => {
                  const isCopied = copiedId === item.id;
                  const isExpanded = Boolean(expandedIds[item.id]);
                  const displayBody = formatTextForCopy(item.body).replace(/^\s*\[~robot1c\]\s*/i, '');
const isUltraWide = typeof window !== 'undefined' && window.innerWidth >= 2000;
const maxChars = isUltraWide
  ? (gridCols >= 8 ? 115 : gridCols === 7 ? 135 : 165)
  : (gridCols >= 8 ? 52 : gridCols === 7 ? 64 : 85);
const maxLines = isUltraWide ? 3 : 2;
const needsCollapse = displayBody.length > maxChars || displayBody.split('\n').length > maxLines;
                  const colorObj = item.color ? TEMPLATE_COLORS.find((c) => c.id === item.color) : null;
                  const cardTitleColor = isDark ? '#F1F5F9' : colorObj ? '#0F172A' : THEME.fg;
                  const cardBodyColor = isDark ? '#CBD5E1' : colorObj ? '#334155' : THEME.mutedText;
                  const cardExpandColor = isDark ? '#7DD3FC' : colorObj ? '#0369A1' : THEME.primary;
                  const cardInnerBorder = isDark
                    ? 'rgba(255, 255, 255, 0.1)'
                    : colorObj
                      ? 'rgba(15, 23, 42, 0.1)'
                      : 'rgba(15, 23, 42, 0.08)';

                  const isDragOver = isSortMode && dragOverItemId === item.id && draggedItemId !== item.id;
                  const isBulkSelected = isBulkMode && selectedBulkIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      data-canvas-id={`nonres-card-${item.id}`}
                      draggable={isSortMode}
                      onDragStart={() => {
                        if (!isSortMode) return;
                        setDraggedItemId(item.id);
                      }}
                      onDragOver={(e) => {
                        if (!isSortMode) return;
                        e.preventDefault();
                        if (dragOverItemId !== item.id) {
                          setDragOverItemId(item.id);
                        }
                      }}
                      onDragLeave={() => {
                        if (!isSortMode) return;
                        if (dragOverItemId === item.id) {
                          setDragOverItemId(null);
                        }
                      }}
                      onDrop={(e) => {
                        if (!isSortMode) return;
                        e.preventDefault();
                        handleNonResDrop(item.id);
                        setDraggedItemId(null);
                        setDragOverItemId(null);
                      }}
                      onDragEnd={() => {
                        setDraggedItemId(null);
                        setDragOverItemId(null);
                      }}
                      onClick={() => {
                        if (isBulkMode) {
                          handleToggleBulkSelect(item.id);
                        } else if (!isSortMode) {
                          handleCopy(item);
                        }
                      }}
                      className={`group flex flex-col justify-between rounded-xl border ${gridCols >= 7 ? 'p-1.5 min-[2000px]:p-2.5' : 'p-2 min-[2000px]:p-3'} shadow-xs transition-all hover:shadow-md ${
                        isSortMode ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                      }`}
                      style={{
                        background: colorObj ? (isDark ? colorObj.darkBg : colorObj.bg) : THEME.card,
                        borderColor: isBulkSelected
                          ? THEME.primary
                          : isDragOver
                            ? THEME.primary
                            : isCopied
                              ? THEME.accent
                              : item.isNew
                                ? '#22C55E'
                                : colorObj
                                  ? isDark
                                    ? colorObj.darkBorder
                                    : colorObj.border
                                  : isDark
                                    ? 'rgba(255, 255, 255, 0.12)'
                                    : 'rgba(15, 23, 42, 0.09)',
                        borderStyle: isSortMode ? 'dashed' : undefined,
                        borderWidth: isBulkSelected || isDragOver ? '2px' : !isCopied && item.isNew ? '1.5px' : undefined,
                        boxShadow: isBulkSelected
                          ? `0 0 0 3px ${THEME.primary}33`
                          : isDragOver
                            ? `0 0 0 2px ${THEME.primary}33`
                            : !isCopied && item.isNew
                              ? isDark
                                ? '0 0 12px rgba(34, 197, 94, 0.35), inset 0 0 6px rgba(34, 197, 94, 0.12)'
                                : '0 0 10px rgba(34, 197, 94, 0.25)'
                              : undefined,
                      }}
                    >
                      <div data-canvas-id={`nonres-card-${item.id}-top`}>
                        <div
                          data-canvas-id={`nonres-card-${item.id}-header`}
                          className={`flex min-h-[26px] items-center justify-between gap-1.5 ${isCompactMode ? 'mb-0 pb-0' : 'mb-1.5 border-b pb-1.5'}`}
                          style={{ borderColor: cardInnerBorder }}
                        >
                          <div data-canvas-id={`nonres-card-${item.id}-title-wrap`} className="flex min-w-0 flex-1 items-center gap-1.5">
                            {isSortMode && (
                              <GripVertical
                                className="h-4 w-4 shrink-0"
                                style={{ color: cardBodyColor }}
                              />
                            )}
                            <AutoFitTitle canvasId={"nonres-card-"+item.id+"-title"} text={item.title} query={nonResSearchQuery} renderHighlighted={renderHighlighted} gridCols={gridCols} className={(gridCols >= 7 ? "text-[13.5px] min-[2000px]:text-[15.5px]" : "text-[15px] min-[2000px]:text-[17px]") + " font-bold leading-snug"} style={{ color: cardTitleColor }} />
                          </div>

                          <div
                            data-canvas-id={`nonres-card-${item.id}-actions`}
                            className="flex shrink-0 items-center gap-1"
                          >
                            {isBulkMode ? (
                              <span
                                data-canvas-id={`nonres-card-${item.id}-bulk-checkbox`}
                                className="inline-flex h-5 w-5 items-center justify-center rounded-md border transition-colors"
                                style={{
                                  backgroundColor: isBulkSelected ? THEME.primary : (isDark ? '#0F172A' : '#FFFFFF'),
                                  borderColor: isBulkSelected ? THEME.primary : (isDark ? 'rgba(255,255,255,0.3)' : 'rgba(15,23,42,0.28)'),
                                  color: THEME.primaryFg,
                                }}
                              >
                                {isBulkSelected && <Check className="h-3.5 w-3.5" />}
                              </span>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  data-canvas-id={`nonres-card-${item.id}-fav-btn`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(item.id);
                                  }}
                                  title={favoriteIds.includes(item.id) ? 'Убрать из избранного' : 'В избранное'}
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
                                      openEdit(item);
                                    }}
                                    title="Редактировать шаблон"
                                    className="rounded-lg p-1.5 opacity-0 transition-opacity hover:bg-black/5 group-hover:opacity-70 hover:!opacity-100 focus:opacity-100"
                                    style={{ color: cardBodyColor }}
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </div>

                        {!isCompactMode && (
                          <p
                            data-canvas-id={`nonres-card-${item.id}-body`}
                          className={`whitespace-pre-line text-xs min-[2000px]:text-[13.5px] leading-snug ${
  needsCollapse && !isExpanded ? 'line-clamp-2 min-[2000px]:line-clamp-3' : ''
}`}
                            style={{ color: cardBodyColor }}
                          >
                            {renderHighlighted(displayBody, nonResSearchQuery)}
                          </p>
                        )}
                      </div>
                                          {(!isCompactMode || isCopied || item.isNew || topFrequentNonResIds.includes(item.id)) && (
                        <div
                          data-canvas-id={`nonres-card-${item.id}-footer`}
                          className={`flex items-center justify-between gap-2 ${isCompactMode ? 'mt-1' : 'mt-1.5 min-h-[20px]'}`}
                        >
                          {!isCompactMode && needsCollapse ? (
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
                          ) : (
                            <span data-canvas-id={`nonres-card-${item.id}-expand-placeholder`} />
                          )}

                          <div
                            data-canvas-id={`nonres-card-${item.id}-footer-right`}
                            className="flex shrink-0 items-center gap-1"
                          >
                            {!item.isNew && !favoriteIds.includes(item.id) && topFrequentNonResIds.includes(item.id) && (
                              <span
                                data-canvas-id={`nonres-card-${item.id}-frequent-badge`}
                                title="Ваш частый шаблон"
                                className="inline-flex items-center rounded-md px-1 py-0.5"
                              >
                                <Flame className="h-3.5 w-3.5 text-orange-500" fill="#F97316" />
                              </span>
                            )}
                            {isCopied ? (
                              <span
                                data-canvas-id={`nonres-card-${item.id}-copied-badge`}
                                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold"
                                style={{
                                  backgroundColor: THEME.status.success.bg,
                                  color: THEME.status.success.fg,
                                }}
                              >
                                <Check className="h-3 w-3" />
                                <span data-canvas-id={`nonres-card-${item.id}-copied-text`}>Скопировано</span>
                              </span>
                            ) : item.isNew ? (
                              <span
                                data-canvas-id={`nonres-card-${item.id}-new-badge`}
                                className="inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-xs"
                                style={{
                                  backgroundColor: '#22C55E',
                                  color: '#3e4041',
                                }}
                              >
                                НОВЫЙ ШАБЛОН
                              </span>
                            ) : null}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div
              data-canvas-id="nonres-bottom-add-bar"
              className="mt-4 flex w-full flex-wrap items-center justify-between gap-2 border-t pt-4"
              style={{
                borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)',
              }}
            >
              {canInsert && isAdminUnlocked ? (
                <button
                  type="button"
                  data-canvas-id="nonres-add-template-btn"
                  onClick={() => {
                    setAddIsNew(true);
                    setIsAddOpen(true);
                  }}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: THEME.primary,
                    color: THEME.primaryFg,
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span data-canvas-id="nonres-add-template-text">Добавить шаблон</span>
                </button>
              ) : (
                (Object.keys(usageCounts).length > 0 ? (
              <button
                type="button"
                data-canvas-id="reset-frequent-btn"
                onClick={() => { setUsageCounts({}); try { localStorage.removeItem("ftp_usage_v1"); } catch {} }}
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
            ) : <div />)
              )}

              <div data-canvas-id="nonres-bottom-right-group" className="ml-auto flex flex-wrap items-center gap-3" className="flex flex-wrap items-center gap-3">
                <span data-canvas-id="nonres-bottom-contact-note" className="text-xs" style={{ color: THEME.mutedText }}>
                  По всем вопросам и предложениям новых шаблонов:{' '}
                  <button
                    type="button"
                    data-canvas-id="nonres-bottom-contact-link"
                    onClick={() => followLink && followLink('https://mail.google.com/chat/u/0/#chat/dm?email=sugrigoryev@web-zaim.ru')}
                    title="Написать в Google Chat (sugrigoryev@web-zaim.ru)"
                    className="cursor-pointer font-semibold hover:underline"
                    style={{ color: THEME.primary }}
                  >
                    Григорьев Сергей Юрьевич
                  </button>
                </span>
              </div>
            </div>
          </>
        ) : (
<div data-canvas-id="main-container" className="mx-auto w-full max-w-[2480px]">
            <div
              data-canvas-id="cancellations-columns-grid"
              className="grid grid-cols-1 gap-6 lg:grid-cols-2"
            >
              <div
                data-canvas-id="cancellations-col-passport"
                className="flex flex-col rounded-2xl border p-2.5"
                style={{
                  backgroundColor: THEME.lane,
                  borderColor: isDark ? 'rgba(52, 211, 153, 0.25)' : 'rgba(44, 181, 143, 0.28)',
                }}
              >
                <div
                  data-canvas-id="cancellations-col-passport-header"
                  className="mb-2 flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5"
                  style={{
                    backgroundColor: isDark ? 'rgba(52, 211, 153, 0.16)' : '#D8F3EA',
                    color: isDark ? '#6EE7B7' : '#0F5132',
                  }}
                >
                  <h2 data-canvas-id="cancellations-col-passport-title" className="text-xs font-bold uppercase tracking-wide sm:text-sm">
                    ПАСПОРТНЫЕ ДАННЫЕ (паспорт/ID-карта) / ФИО / РАЗМЫТОЕ ФОТО
                  </h2>
                  <span
                    data-canvas-id="cancellations-col-passport-count"
                    className="shrink-0 rounded-md px-2 py-0.5 font-mono text-xs font-bold"
                    style={{
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.7)',
                    }}
                  >
                    {filteredCancelReasons.passport.length}
                  </span>
                </div>

                <div data-canvas-id="cancellations-col-passport-list" className="flex flex-col gap-1.5">
                  {filteredCancelReasons.passport.length === 0 ? (
                    <div
                      data-canvas-id="cancellations-col-passport-empty"
                      className="rounded-xl border py-8 text-center text-xs"
                      style={{
                        backgroundColor: THEME.card,
                        borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)',
                        color: THEME.mutedText,
                      }}
                    >
                      Ничего не найдено
                    </div>
                  ) : (
                    filteredCancelReasons.passport.map((item) => {
                      const isCopied = copiedCancelId === item.id;
                      const isDragOver = isSortMode && dragOverItemId === item.id && draggedItemId !== item.id;
                      return (
                        <div
                          key={item.id}
                          data-canvas-id={`cancel-row-${item.id}`}
                          draggable={isSortMode}
                          onDragStart={() => {
                            if (!isSortMode) return;
                            setDraggedItemId(item.id);
                          }}
                          onDragOver={(e) => {
                            if (!isSortMode) return;
                            e.preventDefault();
                            if (dragOverItemId !== item.id) {
                              setDragOverItemId(item.id);
                            }
                          }}
                          onDragLeave={() => {
                            if (!isSortMode) return;
                            if (dragOverItemId === item.id) {
                              setDragOverItemId(null);
                            }
                          }}
                          onDrop={(e) => {
                            if (!isSortMode) return;
                            e.preventDefault();
                            handleCancelDrop(item.id, 'passport');
                            setDraggedItemId(null);
                            setDragOverItemId(null);
                          }}
                          onDragEnd={() => {
                            setDraggedItemId(null);
                            setDragOverItemId(null);
                          }}
                          onClick={() => {
                            if (!isSortMode) handleCopyCancel(item);
                          }}
                          className={`group flex items-center justify-between gap-3 rounded-xl border px-3 py-2 shadow-2xs transition-all hover:shadow-sm ${
                            isSortMode ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                          }`}
                          style={{
                            backgroundColor: THEME.card,
                            borderColor: isDragOver
                              ? THEME.primary
                              : isCopied
                                ? THEME.accent
                                : isDark
                                  ? 'rgba(255, 255, 255, 0.12)'
                                  : 'rgba(15, 23, 42, 0.09)',
                            borderStyle: isSortMode ? 'dashed' : undefined,
                            borderWidth: isDragOver ? '2px' : undefined,
                          }}
                        >
                          <div data-canvas-id={`cancel-row-${item.id}-left`} className="flex items-center gap-2">
                            {isSortMode && (
                              <GripVertical
                                className="h-4 w-4 shrink-0"
                                style={{ color: THEME.mutedText }}
                              />
                            )}
                            <span
                              data-canvas-id={`cancel-row-${item.id}-text`}
                              className="text-xs leading-snug"
                              style={{ color: THEME.fg }}
                            >
                              {renderHighlighted(item.text, cancelSearchQuery)}
                            </span>
                          </div>
                          <div
                            data-canvas-id={`cancel-row-${item.id}-right`}
                            className="flex shrink-0 items-center gap-1.5"
                          >
                            {isCopied && (
                              <span
                                data-canvas-id={`cancel-row-${item.id}-copied`}
                                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold"
                                style={{
                                  backgroundColor: THEME.status.success.bg,
                                  color: THEME.status.success.fg,
                                }}
                              >
                                <Check className="h-3 w-3" />
                                <span data-canvas-id={`cancel-row-${item.id}-copied-text`}>Скопировано</span>
                              </span>
                            )}
                            {canEdit && isAdminUnlocked && (
                              <div
                                data-canvas-id={`cancel-row-${item.id}-actions`}
                                className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100"
                              >
                                <button
                                  type="button"
                                  data-canvas-id={`cancel-row-${item.id}-edit-btn`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openCancelEdit(item);
                                  }}
                                  title="Редактировать"
                                  className="rounded-lg p-1.5 hover:bg-black/5"
                                  style={{ color: THEME.mutedText }}
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              <div
                data-canvas-id="cancellations-col-additional"
                className="flex flex-col rounded-2xl border p-2.5"
                style={{
                  backgroundColor: THEME.lane,
                  borderColor: isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(32, 148, 200, 0.28)',
                }}
              >
                <div
                  data-canvas-id="cancellations-col-additional-header"
                  className="mb-2 flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5"
                  style={{
                    backgroundColor: isDark ? 'rgba(56, 189, 248, 0.16)' : '#BAE6FD',
                    color: isDark ? '#7DD3FC' : '#0369A1',
                    border: isDark ? 'none' : '1px solid rgba(2, 132, 199, 0.25)',
                  }}
                >
                  <h2 data-canvas-id="cancellations-col-additional-title" className="text-xs font-bold uppercase tracking-wide sm:text-sm">
                    ДОПОЛНИТЕЛЬНЫЙ ДОКУМЕНТ (МК / ВНЖ / РВП)
                  </h2>
                  <span
                    data-canvas-id="cancellations-col-additional-count"
                    className="shrink-0 rounded-md px-2 py-0.5 font-mono text-xs font-bold"
                    style={{
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.7)',
                    }}
                  >
                    {filteredCancelReasons.additional.length}
                  </span>
                </div>

                <div data-canvas-id="cancellations-col-additional-list" className="flex flex-col gap-1.5">
                  {filteredCancelReasons.additional.length === 0 ? (
                    <div
                      data-canvas-id="cancellations-col-additional-empty"
                      className="rounded-xl border py-8 text-center text-xs"
                      style={{
                        backgroundColor: THEME.card,
                        borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.08)',
                        color: THEME.mutedText,
                      }}
                    >
                      Ничего не найдено
                    </div>
                  ) : (
                    filteredCancelReasons.additional.map((item) => {
                      const isCopied = copiedCancelId === item.id;
                      const isDragOver = isSortMode && dragOverItemId === item.id && draggedItemId !== item.id;
                      return (
                        <div
                          key={item.id}
                          data-canvas-id={`cancel-row-${item.id}`}
                          draggable={isSortMode}
                          onDragStart={() => {
                            if (!isSortMode) return;
                            setDraggedItemId(item.id);
                          }}
                          onDragOver={(e) => {
                            if (!isSortMode) return;
                            e.preventDefault();
                            if (dragOverItemId !== item.id) {
                              setDragOverItemId(item.id);
                            }
                          }}
                          onDragLeave={() => {
                            if (!isSortMode) return;
                            if (dragOverItemId === item.id) {
                              setDragOverItemId(null);
                            }
                          }}
                          onDrop={(e) => {
                            if (!isSortMode) return;
                            e.preventDefault();
                            handleCancelDrop(item.id, 'additional');
                            setDraggedItemId(null);
                            setDragOverItemId(null);
                          }}
                          onDragEnd={() => {
                            setDraggedItemId(null);
                            setDragOverItemId(null);
                          }}
                          onClick={() => {
                            if (!isSortMode) handleCopyCancel(item);
                          }}
                          className={`group flex items-center justify-between gap-3 rounded-xl border px-3 py-2 shadow-2xs transition-all hover:shadow-sm ${
                            isSortMode ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                          }`}
                          style={{
                            backgroundColor: THEME.card,
                            borderColor: isDragOver
                              ? THEME.primary
                              : isCopied
                                ? THEME.accent
                                : isDark
                                  ? 'rgba(255, 255, 255, 0.12)'
                                  : 'rgba(15, 23, 42, 0.09)',
                            borderStyle: isSortMode ? 'dashed' : undefined,
                            borderWidth: isDragOver ? '2px' : undefined,
                          }}
                        >
                          <div data-canvas-id={`cancel-row-${item.id}-left`} className="flex items-center gap-2">
                            {isSortMode && (
                              <GripVertical
                                className="h-4 w-4 shrink-0"
                                style={{ color: THEME.mutedText }}
                              />
                            )}
                            <span
                              data-canvas-id={`cancel-row-${item.id}-text`}
                              className="text-xs leading-snug"
                              style={{ color: THEME.fg }}
                            >
                              {renderHighlighted(item.text, cancelSearchQuery)}
                            </span>
                          </div>
                          <div
                            data-canvas-id={`cancel-row-${item.id}-right`}
                            className="flex shrink-0 items-center gap-1.5"
                          >
                            {isCopied && (
                              <span
                                data-canvas-id={`cancel-row-${item.id}-copied`}
                                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold"
                                style={{
                                  backgroundColor: THEME.status.success.bg,
                                  color: THEME.status.success.fg,
                                }}
                              >
                                <Check className="h-3 w-3" />
                                <span data-canvas-id={`cancel-row-${item.id}-copied-text`}>Скопировано</span>
                              </span>
                            )}
                            {canEdit && isAdminUnlocked && (
                              <div
                                data-canvas-id={`cancel-row-${item.id}-actions`}
                                className="flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100"
                              >
                                <button
                                  type="button"
                                  data-canvas-id={`cancel-row-${item.id}-edit-btn`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openCancelEdit(item);
                                  }}
                                  title="Редактировать"
                                  className="rounded-lg p-1.5 hover:bg-black/5"
                                  style={{ color: THEME.mutedText }}
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            <div
              data-canvas-id="cancellations-bottom-bar"
              className="mt-4 flex w-full flex-wrap items-center justify-between gap-2 border-t pt-4"
              style={{
                borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)',
              }}
            >
              {canInsert && isAdminUnlocked ? (
                <button
                  type="button"
                  data-canvas-id="cancellations-add-btn"
                  onClick={() => setIsCancelAddOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: THEME.primary,
                    color: THEME.primaryFg,
                  }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span data-canvas-id="cancellations-add-btn-text">Добавить шаблон</span>
                </button>
              ) : (
                <div data-canvas-id="cancellations-bottom-add-spacer" />
              )}

              <div data-canvas-id="cancellations-bottom-right-group" className="flex flex-wrap items-center gap-3">
                <span data-canvas-id="cancellations-bottom-contact-note" className="text-xs" style={{ color: THEME.mutedText }}>
                  По всем вопросам и предложениям новых шаблонов:{' '}
                  <button
                    type="button"
                    data-canvas-id="cancellations-bottom-contact-link"
                    onClick={() => followLink && followLink('https://mail.google.com/chat/u/0/#chat/dm?email=sugrigoryev@web-zaim.ru')}
                    title="Написать в Google Chat (sugrigoryev@web-zaim.ru)"
                    className="cursor-pointer font-semibold hover:underline"
                    style={{ color: THEME.primary }}
                  >
                    Григорьев Сергей Юрьевич
                  </button>
                </span>
              </div>
            </div>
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
              style={{ backgroundColor: THEME.card, borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)' }}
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
              style={{ backgroundColor: THEME.card, borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)' }}
            >
              <div data-canvas-id="add-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="add-modal-title-group">
                  <h3 data-canvas-id="add-modal-title" className="text-base font-bold">
                    Новый шаблон ответа
                  </h3>
                  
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
                {((activeTab === 'nonresidents' || editingItem?.isNonRes) ? availableNonResTags : availableTags).length > 0 && (
                  <div
                    data-canvas-id="add-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {((activeTab === 'nonresidents' || editingItem?.isNonRes) ? availableNonResTags : availableTags).map((t) => {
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
                  style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  <span data-canvas-id="add-modal-cancel-text">Отмена</span>
                </button>
                <button
                  type="submit"
                  data-canvas-id="add-modal-save-btn"
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                >
                  <span data-canvas-id="add-modal-save-text">Создать</span>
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
              style={{ backgroundColor: THEME.card, borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)' }}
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
                {((activeTab === 'nonresidents' || editingItem?.isNonRes) ? availableNonResTags : availableTags).length > 0 && (
                  <div
                    data-canvas-id="edit-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {((activeTab === 'nonresidents' || editingItem?.isNonRes) ? availableNonResTags : availableTags).map((t) => {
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
                {(() => {
                  const editTagsList = editTag
                    .split(',')
                    .map((item) => item.trim())
                    .filter(Boolean);
                  if (editTagsList.length === 0) return null;
                  const targetTag = editTagsList[editTagsList.length - 1];
                  const activeTagColorId = tagColorsMap[targetTag] || '';
                  return (
                    <div
                      data-canvas-id="edit-modal-tag-color-panel"
                      className="mt-2.5 flex flex-wrap items-center gap-1.5 rounded-xl border px-2.5 py-2"
                      style={{
                        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(15, 23, 42, 0.02)',
                        borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(15, 23, 42, 0.1)',
                      }}
                    >
                      <span
                        data-canvas-id="edit-modal-tag-color-label"
                        className="mr-1 text-[11px] font-semibold"
                        style={{ color: THEME.mutedText }}
                      >
                        Цвет тега «{targetTag}»:
                      </span>
                      <button
                        type="button"
                        data-canvas-id="edit-modal-tag-color-default"
                        onClick={() => handleSaveTagColor(targetTag, '')}
                        className="rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors"
                        style={{
                          backgroundColor: !activeTagColorId ? THEME.primary : THEME.card,
                          borderColor: !activeTagColorId
                            ? THEME.primary
                            : isDark
                              ? 'rgba(255, 255, 255, 0.16)'
                              : 'rgba(15, 23, 42, 0.15)',
                          color: !activeTagColorId ? THEME.primaryFg : THEME.fg,
                        }}
                      >
                        <span data-canvas-id="edit-modal-tag-color-default-text">Стандартный</span>
                      </button>
                      {TEMPLATE_COLORS.map((c) => {
                        const isSelected = activeTagColorId === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            data-canvas-id={`edit-modal-tag-color-${c.id}`}
                            title={c.label}
                            onClick={() => handleSaveTagColor(targetTag, c.id)}
                            className="h-5 w-5 rounded-full border transition-transform hover:scale-110"
                            style={{
                              background: c.dot,
                              borderColor: isSelected ? (isDark ? '#FFFFFF' : '#0F172A') : 'rgba(15, 23, 42, 0.2)',
                              boxShadow: isSelected ? `0 0 0 2px ${THEME.card}, 0 0 0 3.5px ${isDark ? '#FFFFFF' : '#0F172A'}` : 'none',
                            }}
                          />
                        );
                      })}
                    </div>
                  );
                })()}
              </div>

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
                    style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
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
              style={{ backgroundColor: THEME.card, borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)' }}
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
              <p
                data-canvas-id="delete-modal-desc"
                className="mb-5 text-sm"
                style={{ color: THEME.mutedText }}
              >
                Шаблон «{deletingItem.title}» будет удалён из таблицы.
              </p>
              <div data-canvas-id="delete-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="delete-modal-cancel-btn"
                  onClick={() => setDeletingItem(null)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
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

        {isCancelAddOpen && (
          <div
            data-canvas-id="cancel-add-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="cancel-add-modal-form"
              onSubmit={handleCreateCancelReason}
              className="w-full max-w-lg rounded-2xl border p-5 shadow-xl"
              style={{ backgroundColor: THEME.card, borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)' }}
            >
              <div data-canvas-id="cancel-add-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="cancel-add-modal-title-group">
                  <h3 data-canvas-id="cancel-add-modal-title" className="text-base font-bold">
                    Добавить расшифровку отмены
                  </h3>
                  <p
                    data-canvas-id="cancel-add-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование и создание доступно только владельцу/редактору
                  </p>
                </div>
                <button
                  type="button"
                  data-canvas-id="cancel-add-modal-close-btn"
                  onClick={() => setIsCancelAddOpen(false)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="cancel-add-modal-field-category" className="mb-4">
                <label
                  data-canvas-id="cancel-add-modal-label-category"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Колонка
                </label>
                <div data-canvas-id="cancel-add-modal-category-group" className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-canvas-id="cancel-add-modal-cat-passport"
                    onClick={() => setCancelAddCategory('passport')}
                    className="rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: cancelAddCategory === 'passport' ? THEME.primary : THEME.lane,
                      borderColor: cancelAddCategory === 'passport' ? THEME.primary : isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
                      color: cancelAddCategory === 'passport' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id="cancel-add-modal-cat-passport-text">Паспортные данные</span>
                  </button>
                  <button
                    type="button"
                    data-canvas-id="cancel-add-modal-cat-additional"
                    onClick={() => setCancelAddCategory('additional')}
                    className="rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: cancelAddCategory === 'additional' ? THEME.primary : THEME.lane,
                      borderColor: cancelAddCategory === 'additional' ? THEME.primary : isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
                      color: cancelAddCategory === 'additional' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id="cancel-add-modal-cat-additional-text">Дополнительный документ</span>
                  </button>
                </div>
              </div>

              <div data-canvas-id="cancel-add-modal-field-text" className="mb-5">
                <label
                  data-canvas-id="cancel-add-modal-label-text"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст расшифровки
                </label>
                <textarea
                  data-canvas-id="cancel-add-modal-input-text"
                  value={cancelAddText}
                  onChange={(e) => setCancelAddText(e.target.value)}
                  required
                  rows={4}
                  placeholder="Например: Андерр. Отмена. (Нет селфи)"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="cancel-add-modal-field-tag" className="mb-5">
                <label
                  data-canvas-id="cancel-add-modal-label-tag"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Скрытый тег для поиска
                </label>
                <input
                  type="text"
                  data-canvas-id="cancel-add-modal-input-tag"
                  value={cancelAddTag}
                  onChange={(e) => setCancelAddTag(e.target.value)}
                  placeholder="Например: паспорт, МК, ВНЖ…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
                {availableCancelTags.length > 0 && (
                  <div
                    data-canvas-id="cancel-add-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {availableCancelTags.map((t) => {
                      const currentTags = cancelAddTag
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isSelected = currentTags.includes(t.name);
                      const slug = encodeURIComponent(t.name);
                      return (
                        <button
                          key={t.name}
                          type="button"
                          data-canvas-id={`cancel-add-modal-tag-suggestion-${slug}`}
                          onClick={() => {
                            const nextTags = isSelected
                              ? currentTags.filter((item) => item !== t.name)
                              : [...currentTags, t.name];
                            setCancelAddTag(nextTags.join(', '));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? THEME.primary : THEME.lane,
                            borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                            color: isSelected ? THEME.primaryFg : THEME.fg,
                          }}
                        >
                          <Tag className="h-3 w-3" />
                          <span data-canvas-id={`cancel-add-modal-tag-suggestion-${slug}-label`}>
                            {t.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div data-canvas-id="cancel-add-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="cancel-add-modal-cancel-btn"
                  onClick={() => setIsCancelAddOpen(false)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  <span data-canvas-id="cancel-add-modal-cancel-text">Отмена</span>
                </button>
                <button
                  type="submit"
                  data-canvas-id="cancel-add-modal-save-btn"
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                >
                  <span data-canvas-id="cancel-add-modal-save-text">Добавить</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {editingCancelItem && (
          <div
            data-canvas-id="cancel-edit-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="cancel-edit-modal-form"
              onSubmit={handleSaveCancelEdit}
              className="w-full max-w-lg rounded-2xl border p-5 shadow-xl"
              style={{ backgroundColor: THEME.card, borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)' }}
            >
              <div data-canvas-id="cancel-edit-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="cancel-edit-modal-title-group">
                  <h3 data-canvas-id="cancel-edit-modal-title" className="text-base font-bold">
                    Редактировать расшифровку
                  </h3>
                  <p
                    data-canvas-id="cancel-edit-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование и создание доступно только владельцу/редактору
                  </p>
                </div>
                <button
                  type="button"
                  data-canvas-id="cancel-edit-modal-close-btn"
                  onClick={() => setEditingCancelItem(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="cancel-edit-modal-field-category" className="mb-4">
                <label
                  data-canvas-id="cancel-edit-modal-label-category"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  В какой колонке оставить?
                </label>
                <div data-canvas-id="cancel-edit-modal-category-group" className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-canvas-id="cancel-edit-modal-cat-passport"
                    onClick={() => setCancelEditCategory('passport')}
                    className="rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: cancelEditCategory === 'passport' ? THEME.primary : THEME.lane,
                      borderColor: cancelEditCategory === 'passport' ? THEME.primary : isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
                      color: cancelEditCategory === 'passport' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id="cancel-edit-modal-cat-passport-text">Паспортные данные</span>
                  </button>
                  <button
                    type="button"
                    data-canvas-id="cancel-edit-modal-cat-additional"
                    onClick={() => setCancelEditCategory('additional')}
                    className="rounded-xl border px-3 py-2 text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: cancelEditCategory === 'additional' ? THEME.primary : THEME.lane,
                      borderColor: cancelEditCategory === 'additional' ? THEME.primary : isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.12)',
                      color: cancelEditCategory === 'additional' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id="cancel-edit-modal-cat-additional-text">Дополнительный документ</span>
                  </button>
                </div>
              </div>

              <div data-canvas-id="cancel-edit-modal-field-text" className="mb-5">
                <label
                  data-canvas-id="cancel-edit-modal-label-text"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст расшифровки
                </label>
                <textarea
                  data-canvas-id="cancel-edit-modal-input-text"
                  value={cancelEditText}
                  onChange={(e) => setCancelEditText(e.target.value)}
                  required
                  rows={4}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="cancel-edit-modal-field-tag" className="mb-5">
                <label
                  data-canvas-id="cancel-edit-modal-label-tag"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Скрытый тег для поиска
                </label>
                <input
                  type="text"
                  data-canvas-id="cancel-edit-modal-input-tag"
                  value={cancelEditTag}
                  onChange={(e) => setCancelEditTag(e.target.value)}
                  placeholder="Например: паспорт, МК, ВНЖ…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
                {availableCancelTags.length > 0 && (
                  <div
                    data-canvas-id="cancel-edit-modal-tag-suggestions"
                    className="mt-2 flex flex-wrap items-center gap-1.5"
                  >
                    {availableCancelTags.map((t) => {
                      const currentTags = cancelEditTag
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean);
                      const isSelected = currentTags.includes(t.name);
                      const slug = encodeURIComponent(t.name);
                      return (
                        <button
                          key={t.name}
                          type="button"
                          data-canvas-id={`cancel-edit-modal-tag-suggestion-${slug}`}
                          onClick={() => {
                            const nextTags = isSelected
                              ? currentTags.filter((item) => item !== t.name)
                              : [...currentTags, t.name];
                            setCancelEditTag(nextTags.join(', '));
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors"
                          style={{
                            backgroundColor: isSelected ? THEME.primary : THEME.lane,
                            borderColor: isSelected ? THEME.primary : 'rgba(15, 23, 42, 0.12)',
                            color: isSelected ? THEME.primaryFg : THEME.fg,
                          }}
                        >
                          <Tag className="h-3 w-3" />
                          <span data-canvas-id={`cancel-edit-modal-tag-suggestion-${slug}-label`}>
                            {t.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div data-canvas-id="cancel-edit-modal-footer" className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  data-canvas-id="cancel-edit-modal-delete-btn"
                  onClick={() => setDeletingCancelItem(editingCancelItem)}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors"
                  style={{
                    backgroundColor: THEME.status.danger.bg,
                    color: THEME.status.danger.fg,
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span data-canvas-id="cancel-edit-modal-delete-text">Удалить</span>
                </button>

                <div data-canvas-id="cancel-edit-modal-footer-actions" className="flex items-center gap-2">
                  <button
                    type="button"
                    data-canvas-id="cancel-edit-modal-cancel-btn"
                    onClick={() => setEditingCancelItem(null)}
                    className="rounded-xl border px-4 py-2 text-xs font-semibold"
                    style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                  >
                    <span data-canvas-id="cancel-edit-modal-cancel-text">Отмена</span>
                  </button>
                  <button
                    type="submit"
                    data-canvas-id="cancel-edit-modal-save-btn"
                    className="rounded-xl px-4 py-2 text-xs font-semibold"
                    style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                  >
                    <span data-canvas-id="cancel-edit-modal-save-text">Сохранить</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {deletingCancelItem && (
          <div
            data-canvas-id="cancel-delete-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <div
              data-canvas-id="cancel-delete-modal"
              className="w-full max-w-md rounded-2xl border p-5 shadow-xl"
              style={{ backgroundColor: THEME.card, borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)' }}
            >
              <div data-canvas-id="cancel-delete-modal-header" className="mb-2 flex items-center justify-between">
                <h3 data-canvas-id="cancel-delete-modal-title" className="text-base font-bold">
                  Удалить расшифровку?
                </h3>
                <button
                  type="button"
                  data-canvas-id="cancel-delete-modal-close-btn"
                  onClick={() => setDeletingCancelItem(null)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p
                data-canvas-id="cancel-delete-modal-desc"
                className="mb-5 text-sm"
                style={{ color: THEME.mutedText }}
              >
                Строка «{deletingCancelItem.text}» будет удалена из списка.
              </p>
              <div data-canvas-id="cancel-delete-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="cancel-delete-modal-cancel-btn"
                  onClick={() => setDeletingCancelItem(null)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{ borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)', color: THEME.fg }}
                >
                  <span data-canvas-id="cancel-delete-modal-cancel-text">Отмена</span>
                </button>
                <button
                  type="button"
                  data-canvas-id="cancel-delete-modal-confirm-btn"
                  onClick={handleConfirmCancelDelete}
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: THEME.status.danger.fg,
                    color: '#FFFFFF',
                  }}
                >
                  <span data-canvas-id="cancel-delete-modal-confirm-text">Удалить</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {isHeaderInfoEditOpen && (
          <div
            data-canvas-id="header-info-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          >
            <form
              data-canvas-id="header-info-modal-form"
              onSubmit={handleSaveHeaderInfo}
              className="w-full max-w-lg rounded-2xl border p-5 shadow-xl"
              style={{
                backgroundColor: THEME.card,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
              }}
            >
              <div data-canvas-id="header-info-modal-header" className="mb-4 flex items-start justify-between gap-2">
                <div data-canvas-id="header-info-modal-title-group">
                  <h3 data-canvas-id="header-info-modal-title" className="text-base font-bold">
                    Редактировать памятку
                  </h3>
                  <p
                    data-canvas-id="header-info-modal-permission-note"
                    className="mt-0.5 text-xs font-medium"
                    style={{ color: '#EF4444' }}
                  >
                    Редактирование доступно только владельцу/редактору
                  </p>
                </div>
                <button
                  type="button"
                  data-canvas-id="header-info-modal-close-btn"
                  onClick={() => setIsHeaderInfoEditOpen(false)}
                  className="rounded-lg p-1 hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div data-canvas-id="header-info-modal-field" className="mb-5">
                <label
                  data-canvas-id="header-info-modal-label"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Текст памятки или регламента
                </label>
                <textarea
                  data-canvas-id="header-info-modal-textarea"
                  value={headerInfoDraft}
                  onChange={(e) => setHeaderInfoDraft(e.target.value)}
                  rows={5}
                  placeholder="Введите текст памятки для сотрудников…"
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                />
              </div>

              <div data-canvas-id="header-info-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="header-info-modal-cancel-btn"
                  onClick={() => setIsHeaderInfoEditOpen(false)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
                >
                  <span data-canvas-id="header-info-modal-cancel-text">Отмена</span>
                </button>
                <button
                  type="submit"
                  data-canvas-id="header-info-modal-save-btn"
                  className="rounded-xl px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: THEME.primary, color: THEME.primaryFg }}
                >
                  <span data-canvas-id="header-info-modal-save-text">Сохранить</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {isBulkMode && (activeTab === 'templates' || activeTab === 'nonresidents') && (
          <div
            data-canvas-id="bulk-action-bar"
            className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 flex-wrap items-center gap-2 rounded-2xl border px-4 py-2.5 shadow-2xl"
            style={{
              backgroundColor: THEME.card,
              borderColor: THEME.primary,
            }}
          >
            <span
              data-canvas-id="bulk-action-count"
              className="mr-1 text-xs font-bold"
              style={{ color: THEME.fg }}
            >
              Выбрано: {selectedBulkIds.length}
            </span>
            <button
              type="button"
              data-canvas-id="bulk-select-all-btn"
              onClick={() => {
                const list = activeTab === 'templates' ? filteredItems : filteredNonResItems;
                setSelectedBulkIds(list.map((it) => it.id));
              }}
              className="rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: THEME.lane,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.12)',
                color: THEME.fg,
              }}
            >
              <span data-canvas-id="bulk-select-all-text">Выбрать все (на вкладке)</span>
            </button>
            <button
              type="button"
              data-canvas-id="bulk-clear-btn"
              onClick={() => setSelectedBulkIds([])}
              className="rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: THEME.lane,
                borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(15, 23, 42, 0.12)',
                color: THEME.fg,
              }}
            >
              <span data-canvas-id="bulk-clear-text">Снять выделение</span>
            </button>
            <button
              type="button"
              data-canvas-id="bulk-open-modal-btn"
              disabled={selectedBulkIds.length === 0}
              onClick={() => setIsBulkModalOpen(true)}
              className="rounded-xl px-3 py-1.5 text-xs font-bold transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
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
              className="rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors"
              style={{
                borderColor: isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(15, 23, 42, 0.16)',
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
              onSubmit={handleBulkApply}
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

              <div data-canvas-id="bulk-edit-modal-color-section" className="mb-4">
                <label
                  data-canvas-id="bulk-edit-modal-color-label"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Действие с цветом
                </label>
                <div data-canvas-id="bulk-edit-modal-color-grid" className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    data-canvas-id="bulk-color-keep"
                    onClick={() => setBulkColorAction('keep')}
                    className="rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all"
                    style={{
                      backgroundColor: bulkColorAction === 'keep' ? THEME.primary : THEME.lane,
                      borderColor: bulkColorAction === 'keep' ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: bulkColorAction === 'keep' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id="bulk-color-keep-text">Не менять цвет</span>
                  </button>
                  <button
                    type="button"
                    data-canvas-id="bulk-color-none"
                    onClick={() => setBulkColorAction('none')}
                    className="rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-all"
                    style={{
                      backgroundColor: bulkColorAction === 'none' ? THEME.primary : THEME.card,
                      borderColor: bulkColorAction === 'none' ? THEME.primary : 'rgba(15, 23, 42, 0.15)',
                      color: bulkColorAction === 'none' ? THEME.primaryFg : THEME.fg,
                    }}
                  >
                    <span data-canvas-id="bulk-color-none-text">Сбросить цвет (Без цвета)</span>
                  </button>
                  {TEMPLATE_COLORS.map((c) => {
                    const selected = bulkColorAction === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        data-canvas-id={`bulk-color-${c.id}`}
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
                          data-canvas-id={`bulk-color-${c.id}-dot`}
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: c.dot }}
                        />
                        <span data-canvas-id={`bulk-color-${c.id}-label`}>{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div data-canvas-id="bulk-edit-modal-tag-section" className="mb-5">
                <label
                  data-canvas-id="bulk-edit-modal-tag-label"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: THEME.mutedText }}
                >
                  Действие с тегами
                </label>
                <div data-canvas-id="bulk-edit-modal-tag-actions" className="mb-2.5 flex flex-wrap gap-1.5">
                  {[
                    { id: 'keep', label: 'Не менять теги' },
                    { id: 'add', label: 'Добавить теги к существующим' },
                    { id: 'replace', label: 'Заменить теги на новые' },
                    { id: 'clear', label: 'Очистить все теги' },
                  ].map((act) => {
                    const active = bulkTagAction === act.id;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        data-canvas-id={`bulk-tag-action-${act.id}`}
                        onClick={() => setBulkTagAction(act.id)}
                        className="rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors"
                        style={{
                          backgroundColor: active ? THEME.primary : THEME.lane,
                          borderColor: active ? THEME.primary : 'rgba(15, 23, 42, 0.14)',
                          color: active ? THEME.primaryFg : THEME.fg,
                        }}
                      >
                        <span data-canvas-id={`bulk-tag-action-${act.id}-text`}>{act.label}</span>
                      </button>
                    );
                  })}
                </div>

                {(bulkTagAction === 'add' || bulkTagAction === 'replace') && (
                  <div data-canvas-id="bulk-edit-modal-tag-input-wrap">
                    <input
                      type="text"
                      data-canvas-id="bulk-edit-modal-tag-input"
                      value={bulkTagValue}
                      onChange={(e) => setBulkTagValue(e.target.value)}
                      placeholder="Введите теги через запятую…"
                      className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                      style={{
                        backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                        borderColor: isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(15, 23, 42, 0.15)',
                        color: THEME.fg,
                      }}
                    />
                    {(activeTab === 'nonresidents' ? availableNonResTags : availableTags).length > 0 && (
                      <div
                        data-canvas-id="bulk-edit-modal-tag-suggestions"
                        className="mt-2 flex flex-wrap items-center gap-1.5"
                      >
                        {(activeTab === 'nonresidents' ? availableNonResTags : availableTags).map((t) => {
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
                              data-canvas-id={`bulk-tag-suggestion-${slug}`}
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
                              <span data-canvas-id={`bulk-tag-suggestion-${slug}-label`}>
                                {renderTagWithFlag(t.name)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div data-canvas-id="bulk-edit-modal-footer" className="flex justify-end gap-2">
                <button
                  type="button"
                  data-canvas-id="bulk-edit-modal-cancel-btn"
                  onClick={() => setIsBulkModalOpen(false)}
                  className="rounded-xl border px-4 py-2 text-xs font-semibold"
                  style={{
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 23, 42, 0.15)',
                    color: THEME.fg,
                  }}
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
        {isStatsModalOpen && (() => {
          const allTemplates = [
            ...items.map((x) => ({ ...x, section: "Шаблоны" })),
            ...nonResItems.map((x) => ({ ...x, section: "Нерезиденты" }))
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
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs">
              <div onClick={(e) => e.stopPropagation()}
                className="flex max-h-[88vh] w-full max-w-2xl flex-col rounded-2xl border p-5 shadow-2xl"
                style={{ backgroundColor: THEME.card, borderColor: THEME.primary, color: THEME.fg }}>
                <div className="mb-4 flex items-center justify-between border-b pb-3"
                  style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.1)" }}>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" style={{ color: THEME.primary }} />
                    <h3 className="text-base font-bold">Аналитика использования — ФИНТЕХПАРТНЕР</h3>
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

        {showOnboarding && (
          <div onClick={dismissOnboarding}
            className={"fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-500 " + (onboardingFading ? "opacity-0" : "opacity-100")}
            style={{ backgroundColor: "rgba(0,0,0,0.25)" }}>
            <div onClick={(e) => e.stopPropagation()}
              onMouseEnter={() => { setOnboardingPaused(true); setOnboardingFading(false); }}
              onMouseLeave={() => setOnboardingPaused(false)}
              className={"relative flex max-h-[88vh] w-full max-w-xl flex-col rounded-2xl border p-5 shadow-2xl backdrop-blur-md transition-all duration-500 " + (onboardingFading ? "scale-95 opacity-0" : "scale-100 opacity-100")}
              style={{
                backgroundColor: isDark ? "rgba(30,41,59,0.82)" : "rgba(255,255,255,0.85)",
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
                  <span style={{ color: THEME.primary }}>ФИНТЕХПАРТНЕР</span>
                  <span> — шаблоны ответов</span>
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
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: "rgba(32,148,200,0.14)" }}><Copy className="h-4 w-4" style={{ color: THEME.primary }} /></div>
                        ) : item.icon === "theme" ? (
                          <div className="mt-0.5 inline-flex shrink-0 rounded-lg border p-0.5" style={{ backgroundColor: isDark ? "rgba(15,23,42,0.75)" : "#F1F5F9", borderColor: isDark ? "rgba(255,255,255,0.22)" : "#CBD5E1" }}>
                            <button type="button" onClick={() => handleThemeChange(false)} className="rounded-md p-1 transition-all" style={{ backgroundColor: !isDark ? "#FFFFFF" : "transparent", color: !isDark ? "#D97706" : "#94A3B8" }}><Sun className="h-3.5 w-3.5" /></button>
                            <button type="button" onClick={() => handleThemeChange(true)} className="rounded-md p-1 transition-all" style={{ backgroundColor: isDark ? "#334155" : "transparent", color: isDark ? "#FDE047" : "#475569" }}><Moon className="h-3.5 w-3.5" /></button>
                          </div>
                        ) : item.icon === "grid" ? (
                          <div className="mt-0.5 inline-flex h-7 shrink-0 items-center rounded-lg border px-1.5 text-[11px] font-bold" style={{ backgroundColor: THEME.lane, color: THEME.primary }}>6|7|8</div>
                        ) : item.icon === "compact" ? (
                          <button type="button" onClick={handleToggleCompactMode} className="mt-0.5 inline-flex h-7 shrink-0 items-center rounded-lg border px-2" style={{ backgroundColor: isCompactMode ? THEME.primary : THEME.card, color: isCompactMode ? THEME.primaryFg : THEME.fg }}>
                            {isCompactMode ? <LayoutGrid className="h-3.5 w-3.5" /> : <Rows3 className="h-3.5 w-3.5" />}
                          </button>
                        ) : item.icon === "fav" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/15"><Star className="h-4 w-4 text-amber-500" fill="#F59E0B" /></div>
                        ) : item.icon === "freq" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-500/15"><Flame className="h-4 w-4 text-orange-500" fill="#F97316" /></div>
                        ) : item.icon === "tags" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: "rgba(32,148,200,0.14)" }}><Tag className="h-4 w-4" style={{ color: THEME.primary }} /></div>
                        ) : item.icon === "search" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: "rgba(32,148,200,0.14)" }}><Search className="h-4 w-4" style={{ color: THEME.primary }} /></div>
                        ) : item.icon === "settings" ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: isDark ? "rgba(148,163,184,0.18)" : "rgba(100,116,139,0.14)" }}><Settings className="h-4 w-4" style={{ color: THEME.fg }} /></div>
                        ) : (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: "rgba(32,148,200,0.14)" }}><Sparkles className="h-4 w-4" style={{ color: THEME.primary }} /></div>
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
