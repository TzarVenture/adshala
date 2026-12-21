// Salary figures for the course pages' "Salary Statistics" tab.
//
// Every figure is read off AmbitionBox (employee-reported CTC, India), in ₹ lakh per year.
// AmbitionBox hides exact averages behind a login, so only its published ranges are used.
// Research notes with every URL: side-session notes "salary-research.md" (read 17 Dec 2026).
// When refreshing, update the figures and `updated` together.

export interface SalaryBand {
  /** Experience band as AmbitionBox labels it, e.g. "1-3 yrs". */
  label: string;
  low: number;
  high: number;
}

export interface SalaryRole {
  role: string;
  url: string;
  bands: SalaryBand[];
  /** Mumbai range, when the page lists Mumbai. */
  mumbai?: [number, number];
}

export interface SalaryStats {
  source: string;
  updated: string;
  roles: SalaryRole[];
}

const AB = "https://www.ambitionbox.com/profile/";
const b = (label: string, low: number, high: number): SalaryBand => ({ label, low, high });
const stats = (roles: SalaryRole[]): SalaryStats => ({ source: "AmbitionBox", updated: "December 2026", roles });

export const salaryDigitalMarketing = stats([
  { role: "Digital Marketing Executive", url: `${AB}digital-marketing-executive-salary`, mumbai: [3.6, 4.0],
    bands: [b("0-1 yr", 2.5, 2.8), b("1-3 yrs", 2.9, 3.2), b("3-6 yrs", 3.8, 4.2)] },
  { role: "Digital Marketing Manager", url: `${AB}digital-marketing-manager-salary`, mumbai: [12.6, 13.9],
    bands: [b("1-3 yrs", 5.7, 6.3), b("3-6 yrs", 6.8, 7.5), b("6-9 yrs", 9.4, 10.3), b("9-12 yrs", 11.4, 12.6)] },
  { role: "Performance Marketing Manager", url: `${AB}performance-marketing-manager-salary`, mumbai: [14.3, 15.8],
    bands: [b("1-3 yrs", 8.5, 10.4), b("3-6 yrs", 11.6, 12.8), b("6-9 yrs", 14.8, 16.4)] },
]);

export const salarySeo = stats([
  { role: "SEO Executive", url: `${AB}seo-executive-salary`, mumbai: [2.9, 3.2],
    bands: [b("0-1 yr", 2.0, 2.2), b("1-3 yrs", 2.4, 2.6), b("3-6 yrs", 3.2, 3.5)] },
  { role: "SEO Specialist", url: `${AB}seo-specialist-salary`, mumbai: [5.3, 5.8],
    bands: [b("1-3 yrs", 3.4, 3.8), b("3-6 yrs", 4.8, 5.3), b("6-9 yrs", 6.6, 7.3)] },
  { role: "SEO Manager", url: `${AB}seo-manager-salary`, mumbai: [8.8, 9.7],
    bands: [b("3-6 yrs", 6.6, 7.2), b("6-9 yrs", 8.6, 9.5), b("9-12 yrs", 10.4, 11.5)] },
]);

export const salarySocialMedia = stats([
  { role: "Social Media Executive", url: `${AB}social-media-executive-salary`, mumbai: [3.3, 3.6],
    bands: [b("0-1 yr", 2.6, 2.8), b("1-3 yrs", 3.0, 3.3), b("3-6 yrs", 3.9, 4.3)] },
  { role: "Social Media Manager", url: `${AB}social-media-manager-salary`, mumbai: [5.5, 6.1],
    bands: [b("1-3 yrs", 3.6, 4.0), b("3-6 yrs", 5.2, 5.7), b("6-9 yrs", 7.6, 8.4)] },
]);

export const salaryMarketplace = stats([
  { role: "E-Commerce Executive", url: `${AB}e-commerce-executive-salary`, mumbai: [2.9, 3.3],
    bands: [b("1-3 yrs", 2.7, 2.9), b("3-6 yrs", 3.1, 3.4), b("6-9 yrs", 3.5, 3.9)] },
  { role: "Catalog Executive", url: `${AB}catalog-executive-salary`, mumbai: [3.0, 3.4],
    bands: [b("1-3 yrs", 2.8, 3.1), b("3-6 yrs", 3.4, 3.8), b("6-9 yrs", 3.9, 4.7)] },
]);

export const salaryGraphicDesign = stats([
  { role: "Graphic Designer", url: `${AB}graphic-designer-salary`, mumbai: [4.4, 4.8],
    bands: [b("1-3 yrs", 3.0, 3.3), b("3-6 yrs", 4.1, 4.5), b("6-9 yrs", 5.1, 5.7)] },
  { role: "Senior Graphic Designer", url: `${AB}senior-graphic-designer-salary`, mumbai: [6.7, 7.4],
    bands: [b("3-6 yrs", 5.1, 5.6), b("6-9 yrs", 6.3, 6.9), b("9-12 yrs", 7.1, 7.8)] },
  { role: "Visual Designer", url: `${AB}visual-designer-salary`,
    bands: [b("1-3 yrs", 5.2, 5.8), b("3-6 yrs", 6.8, 7.5), b("6-9 yrs", 8.3, 9.2)] },
]);

const shopifyDeveloper: SalaryRole = { role: "Shopify Developer", url: `${AB}shopify-developer-salary`,
  bands: [b("1-3 yrs", 3.5, 3.9), b("3-6 yrs", 6.4, 7.1), b("6-9 yrs", 8.7, 11.8)] };

export const salaryWebDevelopment = stats([
  { role: "WordPress Developer", url: `${AB}wordpress-developer-salary`,
    bands: [b("1-3 yrs", 2.6, 2.8), b("3-6 yrs", 4.0, 4.5), b("6-9 yrs", 6.0, 6.6)] },
  { role: "Web Developer", url: `${AB}web-developer-salary`, mumbai: [4.7, 5.2],
    bands: [b("0-1 yr", 2.7, 2.9), b("1-3 yrs", 3.1, 3.4), b("3-6 yrs", 5.0, 5.5), b("6-9 yrs", 5.7, 8.2)] },
  shopifyDeveloper,
]);

export const salaryShopify = stats([
  shopifyDeveloper,
  { role: "E-Commerce Manager", url: `${AB}e-commerce-manager-salary`, mumbai: [12.5, 13.8],
    bands: [b("3-6 yrs", 7.2, 8.0), b("6-9 yrs", 8.7, 9.6), b("9-12 yrs", 10.1, 11.2)] },
]);

export const salaryFullStack = stats([
  { role: "Java Full Stack Developer", url: `${AB}java-full-stack-developer-salary`, mumbai: [6.8, 7.5],
    bands: [b("1-3 yrs", 4.6, 5.1), b("3-6 yrs", 7.7, 8.5)] },
  { role: "React Developer", url: `${AB}react-developer-salary`,
    bands: [b("0-1 yr", 2.9, 3.3), b("1-3 yrs", 4.0, 4.4), b("3-6 yrs", 7.0, 7.7)] },
  { role: "Java Developer", url: `${AB}java-developer-salary`, mumbai: [6.3, 7.0],
    bands: [b("1-3 yrs", 4.3, 4.7), b("3-6 yrs", 7.2, 7.9)] },
]);

export const salaryDataScience = stats([
  { role: "Data Analyst", url: `${AB}data-analyst-salary`,
    bands: [b("0-1 yr", 3.5, 5.1), b("1-3 yrs", 5.2, 5.7), b("3-6 yrs", 7.2, 7.9), b("6-9 yrs", 7.7, 11.3)] },
  { role: "Data Scientist", url: `${AB}data-scientist-salary`, mumbai: [15.2, 16.8],
    bands: [b("1-3 yrs", 11.3, 12.5), b("3-6 yrs", 15.0, 16.5), b("6-9 yrs", 20.4, 22.5)] },
  { role: "Machine Learning Engineer", url: `${AB}machine-learning-engineer-salary`, mumbai: [10.8, 11.9],
    bands: [b("1-3 yrs", 9.2, 10.2), b("3-6 yrs", 13.1, 14.5)] },
]);

export const salaryFlutter = stats([
  { role: "Flutter Developer", url: `${AB}flutter-developer-salary`, mumbai: [7.1, 7.8],
    bands: [b("0-1 yr", 2.9, 3.2), b("1-3 yrs", 3.9, 4.3), b("3-6 yrs", 6.8, 7.5)] },
  { role: "Mobile Application Developer", url: `${AB}mobile-application-developer-salary`, mumbai: [7.8, 8.6],
    bands: [b("1-3 yrs", 4.0, 4.4), b("3-6 yrs", 7.1, 7.9), b("6-9 yrs", 10.7, 11.8)] },
]);

// MERN Stack: AmbitionBox pages read 21 Dec 2026 (MERN 6.8k salaries, updated 21 Dec 2026;
// Node JS 4.9k salaries, updated 19 Dec 2026). Mumbai was not in either page's location list,
// and bands AmbitionBox marks as its own estimate are left out. React Developer as above.
export const salaryMern = stats([
  { role: "MERN Stack Developer", url: `${AB}mern-stack-developer-salary`,
    bands: [b("0-1 yr", 2.6, 2.9), b("1-3 yrs", 3.6, 4.0), b("3-6 yrs", 6.5, 7.2)] },
  { role: "Node JS Developer", url: `${AB}node-js-developer-salary`,
    bands: [b("0-1 yr", 3.7, 4.1), b("1-3 yrs", 4.3, 4.8), b("3-6 yrs", 7.9, 8.8)] },
  { role: "React Developer", url: `${AB}react-developer-salary`,
    bands: [b("0-1 yr", 2.9, 3.3), b("1-3 yrs", 4.0, 4.4), b("3-6 yrs", 7.0, 7.7)] },
]);
