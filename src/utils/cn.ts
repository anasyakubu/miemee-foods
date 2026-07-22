import { clsx } from "clsx";
import type { ClassValue } from "clsx";

/** Merge conditional class names into a single string. */
export const cn = (...inputs: ClassValue[]): string => clsx(inputs);
