export type RoutePath =
  | '/'
  | '/carta'
  | '/ambiente'
  | '/reservas'
  | '/termos'
  | '/privacidade'
  | '/cookies'
  | '/litigios';

export type MainTabRoute = '/' | '/carta' | '/ambiente' | '/reservas';
export type LegalRoute = '/termos' | '/privacidade' | '/cookies' | '/litigios';

export type MenuTag = 'Assinatura' | 'Sazonal' | 'Vegetariano';
export type MenuCategoryKey = 'Entradas' | 'Fogo & Mar' | 'Sobremesas';
export type MenuFilterKey =
  | 'Todos'
  | 'Degustação'
  | 'Entradas'
  | 'Fogo & Mar'
  | 'Garrafeira'
  | 'Sobremesas'
  | 'Vales-Oferta';

export type GalleryCategoryKey = 'Pratos' | 'Sala & Fogo' | 'Vinhos';
export type GalleryFilterKey = 'Todos' | GalleryCategoryKey;

export type BookingExperience = 'carta' | 'degustacao';
export type BookingPeriod = 'almoco' | 'jantar';

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface HeroPhase {
  index: string;
  label: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: ImageAsset;
  specs: {
    produtoLabel: string;
    produto: string;
    tecnicaLabel: string;
    tecnica: string;
    harmonizacaoLabel: string;
    harmonizacao: string;
  };
}

export interface PillarItem {
  index: string;
  title: string;
  body: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: ImageAsset;
}

export interface FeaturedDish {
  index: string;
  name: string;
  category: string;
  description: string;
  price: string;
  image: ImageAsset;
}

export interface GuestReview {
  author: string;
  context: string;
  rating: number;
  quote: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryKey;
  name: string;
  description: string;
  price: string;
  tags: MenuTag[];
  allergens: string;
  pairing: string;
  origin: string;
  image: ImageAsset;
}

export interface TastingMoment {
  index: string;
  name: string;
  note: string;
  pairing: string;
  origin: string;
  image: ImageAsset;
}

export interface TastingMenu {
  eyebrow: string;
  badge: string;
  title: string;
  subtitle: string;
  pricePerPerson: string;
  pairingLabel: string;
  pairingPrice: string;
  ctaLabel: string;
  image: ImageAsset;
  moments: TastingMoment[];
}

export interface WineItem {
  id: string;
  name: string;
  region: string;
  grape: string;
  tastingNotes: string;
  glassPrice: string;
  bottlePrice: string;
  serviceTemp: string;
  image: ImageAsset;
}

export interface VoucherTier {
  id: string;
  title: string;
  subtitle: string;
  includes: string;
  price: string;
  ctaLabel: string;
}

export interface GalleryItem {
  id: string;
  category: GalleryCategoryKey;
  title: string;
  caption: string;
  origin: string;
  pairing: string;
  image: ImageAsset;
}

export interface OccasionRow {
  occasion: string;
  capacity: string;
  format: string;
  leadTime: string;
  priceNote: string;
  defaultGuests: string;
}

export interface ShiftWindow {
  open: string;
  close: string;
}

export interface DaySchedule {
  weekdayIndex: number; // 0 = Domingo, 1 = Segunda, ..., 6 = Sábado
  dayLabel: string;
  shortLabel: string;
  schemaDay: string;
  closed?: boolean;
  closedLabel?: string;
  shifts: ShiftWindow[];
}

export interface HoursStatusCopy {
  openPrefix: string;
  closesAtPrefix: string;
  closedPrefix: string;
  opensTodayPrefix: string;
  opensTomorrowPrefix: string;
  opensOnPrefix: string;
  atConnector: string;
  closedFallback: string;
  joiner: string;
}

export interface PracticalBlock {
  index: string;
  title: string;
  body: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  links?: Array<{ label: string; href: string }>;
}

export interface LegalDoc {
  route: LegalRoute;
  eyebrow: string;
  title: string;
  updatedAt: string;
  sections: LegalSection[];
}

export interface SeoMeta {
  title: string;
  description: string;
}

export interface ReservationMessageTemplates {
  greeting: string;
  guestsLabel: string;
  experienceLabel: string;
  experienceLabels: Record<BookingExperience, string>;
  periodLabel: string;
  periodLabels: Record<BookingPeriod, string>;
  dateLabel: string;
  notesLabel: string;
  voucherTemplate: string;
}

export interface UiCopy {
  skipToContent: string;
  navAriaLabel: string;
  menuToggleOpenLabel: string;
  menuToggleCloseLabel: string;
  navReserveCta: string;
  heroSkipLabel: string;
  heroReserveLabel: string;
  heroExploreMenusLabel: string;
  heroStepsAriaLabel: string;
  heroChapterLabel: string;
  heroAutoPlayPause: string;
  heroAutoPlayResume: string;
  lookbookEyebrow: string;
  lookbookTitle: string;
  lookbookSubtitle: string;
  lookbookTabs: {
    carta: string;
    degustacao: string;
    garrafeira: string;
  };
  lookbookPairingToggle: string;
  lookbookOriginToggle: string;
  lookbookMobileExpand: string;
  lookbookMobileCollapse: string;
  lookbookReserveWineCta: string;
  interludeCaption: string;
  interludePlace: string;
  teamEyebrow: string;
  teamTitle: string;
  featuredEyebrow: string;
  featuredTitle: string;
  featuredAction: string;
  reviewsEyebrow: string;
  reviewsTitle: string;
  reviewsRatingSuffix: string;
  reviewsCountSuffix: string;
  reviewsStarsAriaTemplate: string;
  bridgeEyebrow: string;
  bridgeTitle: string;
  bridgeBody: string;
  bridgeMenuCta: string;
  bridgeReserveCta: string;
  cartaEyebrow: string;
  cartaTitle: string;
  cartaSubtitle: string;
  cartaVatNote: string;
  cartaAllergensPrefix: string;
  cartaPairingLabel: string;
  cartaQuickReserve: string;
  cartaCategories: MenuCategoryKey[];
  cartaTags: MenuTag[];
  cartaTagAllLabel: string;
  cartaEmptyTagFilter: string;
  cartaFilters: MenuFilterKey[];
  garrafeiraEyebrow: string;
  garrafeiraTitle: string;
  garrafeiraSubtitle: string;
  garrafeiraGlassLabel: string;
  garrafeiraBottleLabel: string;
  vouchersEyebrow: string;
  vouchersTitle: string;
  vouchersSubtitle: string;
  ambienteEyebrow: string;
  ambienteTitle: string;
  ambienteSubtitle: string;
  ambienteFilters: GalleryFilterKey[];
  ambienteOriginLabel: string;
  ambientePairingLabel: string;
  producersEyebrow: string;
  producersTitle: string;
  occasionsEyebrow: string;
  occasionsTitle: string;
  occasionsHeaders: {
    occasion: string;
    capacity: string;
    format: string;
    leadTime: string;
    priceNote: string;
  };
  occasionsCta: string;
  occasionsReserveRowCta: string;
  reservasEyebrow: string;
  reservasTitle: string;
  reservasToggleMap: string;
  reservasToggleRoom: string;
  reservasMapConsentTitle: string;
  reservasMapConsentBody: string;
  reservasMapConsentButton: string;
  reservasMapExternalLabel: string;
  reservasAddressLabel: string;
  reservasContactLabel: string;
  reservasHoursLabel: string;
  reservasTodayBadge: string;
  reservasBookCta: string;
  reservasWhatsAppCta: string;
  reservasPracticalEyebrow: string;
  reservasPracticalTitle: string;
  reservasFaqEyebrow: string;
  reservasFaqTitle: string;
  modalEyebrow: string;
  modalTitle: string;
  modalCloseLabel: string;
  modalGuestsLabel: string;
  modalGuestOptions: string[];
  modalExperienceLabel: string;
  modalExperienceOptions: Array<{ value: BookingExperience; label: string; detail: string }>;
  modalPeriodLabel: string;
  modalPeriodOptions: Array<{ value: BookingPeriod; label: string; detail: string }>;
  modalDateLabel: string;
  modalDatePlaceholder: string;
  modalNotesLabel: string;
  modalNotesPlaceholder: string;
  modalWhatsAppCta: string;
  modalExternalCta: string;
  modalCancelNote: string;
  cookieBannerTitle: string;
  cookieBannerBody: string;
  cookieAcceptAll: string;
  cookieEssentialOnly: string;
  cookieSettings: string;
  cookiePolicyLinkLabel: string;
  cookiePrefsTitle: string;
  cookieEssentialTitle: string;
  cookieEssentialDesc: string;
  cookieEssentialState: string;
  cookieMapsTitle: string;
  cookieMapsDesc: string;
  cookieSavePrefs: string;
  cookieClosePrefs: string;
  mobileReserveLabel: string;
  mobileWhatsAppLabel: string;
  footerAddressHeading: string;
  footerNavHeading: string;
  footerHoursHeading: string;
  footerLegalHeading: string;
  footerManageCookies: string;
  footerComplaintBookLabel: string;
  footerEntityPrefix: string;
  footerNipcLabel: string;
  legalBackHome: string;
  legalUpdatedPrefix: string;
  legalCookieManageBtn: string;
  legalCookieTableHeaders: [string, string, string, string];
  legalCookieRows: Array<[string, string, string, string]>;
}

export interface BusinessConfig {
  brand: {
    name: string;
    shortName: string;
    wordmark: string;
    heroInitial: string;
    tagline: string;
    cuisine: string[];
    priceRange: string;
    siteUrl: string;
    ogImage: string;
  };
  legalEntity: {
    companyName: string;
    nipc: string;
    shareCapital: string;
    registry: string;
    email: string;
    complaintBookUrl: string;
  };
  location: {
    street: string;
    postalCode: string;
    city: string;
    region: string;
    country: string;
    countryCode: string;
    timeZone: string;
    lat: number;
    lng: number;
    googleMapsEmbedUrl: string;
    googleMapsLinkUrl: string;
    roomImage: ImageAsset;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    whatsappDigits: string;
    email: string;
    bookingPlatformName: string;
    bookingUrl: string;
    instagramHandle: string;
    instagramUrl: string;
  };
  navigation: Array<{ route: MainTabRoute; label: string }>;
  legalLinks: Array<{ route: LegalRoute; label: string }>;
  seo: Record<RoutePath, SeoMeta>;
  hero: {
    displayLines: [string, string, string];
    seasonLabel: string;
    coordinatesLabel: string;
    phases: HeroPhase[];
  };
  interlude: {
    image: ImageAsset;
  };
  manifesto: {
    eyebrow: string;
    title: string;
    lead: string;
    pillars: PillarItem[];
  };
  kitchenTeam: {
    storyEyebrow: string;
    storyTitle: string;
    storyParagraphs: string[];
    members: TeamMember[];
  };
  featuredDishes: FeaturedDish[];
  reviews: {
    score: string;
    totalCount: number;
    items: GuestReview[];
  };
  tastingMenu: TastingMenu;
  menuItems: MenuItem[];
  garrafeira: {
    image: ImageAsset;
    wines: WineItem[];
  };
  vouchers: VoucherTier[];
  gallery: GalleryItem[];
  producers: PillarItem[];
  occasions: OccasionRow[];
  hours: {
    schedule: DaySchedule[];
    statusCopy: HoursStatusCopy;
  };
  practicalInfo: PracticalBlock[];
  faq: FaqItem[];
  legal: Record<LegalRoute, LegalDoc>;
  bookingTemplates: ReservationMessageTemplates;
  ui: UiCopy;
}
