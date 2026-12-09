import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Deterministic Indian numbering system formatter (e.g., 123456 -> "1,23,456")
 * Avoids Node/browser Intl/ICU locale differences during React SSR hydration.
 */
export function formatIndianNumber(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? '-' : '';
  const str = String(Math.abs(rounded));
  if (str.length <= 3) return `${sign}${str}`;
  const lastThree = str.slice(-3);
  const rest = str.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${sign}${rest},${lastThree}`;
}

/**
 * Deterministic standard comma formatter (e.g., 2600 -> "2,600")
 * Avoids Node/browser Intl/ICU locale differences during React SSR hydration.
 */
export function formatCommaNumber(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? '-' : '';
  const str = String(Math.abs(rounded)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${sign}${str}`;
}
