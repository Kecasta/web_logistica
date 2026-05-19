/**
 * Utilidades de Tailwind CSS
 * Función cn: combina clases de Tailwind de forma condicional
 * y maneja conflictos de manera inteligente
 */
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combina clases CSS de forma condicional usando clsx
 * y resuelve conflictos de Tailwind usando twMerge
 * 
 * @param inputs - Clases CSS a combinar
 * @returns String con clases CSS combinadas
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
