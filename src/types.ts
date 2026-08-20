export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  icon: string;
  blobColor: 'mint' | 'peach' | 'yellow' | 'lavender';
  features: string[];
  sampleMetric: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period?: string;
  popular?: boolean;
  badge?: string;
  blobColor: 'mint' | 'peach' | 'yellow' | 'lavender';
  features: string[];
  ctaText: string;
  bestFor: string;
}

export interface PortfolioItem {
  id: string;
  category: 'videos' | 'posters' | 'automation' | 'web';
  title: string;
  client: string;
  result: string;
  tag: string;
  color: string;
  description: string;
}

export interface PromptSample {
  category: string;
  title: string;
  tool: string;
  prompt: string;
}
