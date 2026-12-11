import type { Locale } from 'utils/typings/unionTypes'

// English is the fallback name for every item; other locales are optional
export type LocalizedText = { en: string } & Partial<Record<Locale, string>>

// An item without a slug for a locale is not available in that locale
export type LocalizedSlug = Partial<Record<Locale, string>>

export interface Document {
  slug: string | LocalizedSlug
  name: LocalizedText
  type: string
  origin: string
  children: Document[]
}

export interface NavbarItem {
  documentation: string
  name: LocalizedText
  slugPrefix: string
  categories: Document[]
}

export interface NavigationData {
  navbar: NavbarItem[]
}
