export interface Product {
  /** Display number, e.g. "01" */
  number: string;
  /** Roast label shown in uppercase, e.g. "Dark Roast" */
  roast: string;
  /** Product name, e.g. "Arabica & Robusta" */
  name: string;
  /** Short italic tagline (Thai) */
  tagline: string;
  /** Flavour-note pills */
  tags: string[];
  /** Longer description paragraph (Thai) */
  description: string;
  /** Image path under /public */
  image: string;
  /** Primary accent colour (hex) */
  accent: string;
  /** Gradient end colour for the top bar (hex) */
  accentTo: string;
  /** Tag/button text colour (hex) */
  tagText: string;
}

/** Row shape as stored in the Supabase `products` table (snake_case). */
export interface ProductRow {
  number: string;
  roast: string;
  name: string;
  tagline: string;
  tags: string[];
  description: string;
  image: string;
  accent: string;
  accent_to: string;
  tag_text: string;
  sort_order: number;
}
