export type AppKind = 'game' | 'app';

export interface PolicyLink {
  label: string;
  url: string;
}

export interface PolicyArticle {
  number: string;
  title: string;
  content: string;
  bullets?: string[];
  links?: PolicyLink[];
}

export interface FeatureHighlight {
  number: string;
  title: string;
  description: string;
}

export interface DataSafetyItem {
  title: string;
  detail: string;
}

export interface BuildingGroup {
  category: string;
  items: string[];
}

export interface FormulaNote {
  title: string;
  formula: string;
  example: string;
}

export interface AssetCredit {
  id: string;
  title: string;
  author: string;
  url: string;
  license: string;
}

export interface StudioApp {
  /** Urutan tampil di daftar, header, dan footer (angka lebih kecil tampil lebih dulu). */
  order: number;
  /** ID unik untuk URL: /apps/<slug> dan /apps/<slug>/privacy */
  slug: string;
  name: string;
  shortTagline: string;
  kind: AppKind;
  categoryLabel: string;
  version: string;
  releaseStatus: string;
  contentRating: string;
  androidMin: string;
  storageMode: string;
  adsLabel: string;
  packageName: string;
  playStoreUrl: string;
  icon: string;
  iconScaleClass?: string;
  iconBgClass?: string;
  banner: string;
  summary: string;
  aboutParagraphs: string[];
  features: FeatureHighlight[];
  dataSafety: DataSafetyItem[];
  lastUpdated: string;
  policyTitle?: string;
  policySummary: string;
  policyArticles: PolicyArticle[];
  formulaNotes?: FormulaNote[];
  buildingGroups?: BuildingGroup[];
  transportModes?: string[];
  disclaimer?: string;
  credits?: AssetCredit[];
}
