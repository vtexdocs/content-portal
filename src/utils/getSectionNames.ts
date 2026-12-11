/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Locale } from 'utils/typings/unionTypes'

export const getTranslatedSectionName = (
  sidebarfallback: any,
  documentationField: string,
  locale: Locale
): string => {
  const navbarArray = Array.isArray(sidebarfallback)
    ? sidebarfallback
    : sidebarfallback?.navbar

  if (!navbarArray) {
    return documentationField
  }

  const section = navbarArray.find(
    (item: any) => item.documentation === documentationField
  )

  if (!section?.name) {
    return documentationField
  }

  const translatedName =
    section.name[locale] || section.name.en || documentationField
  return translatedName
}

export const localizeNavigationDocumentation = (
  navigation: any,
  locale: Locale
): any => {
  const navbarArray = Array.isArray(navigation)
    ? navigation
    : navigation?.navbar

  if (!navbarArray) {
    return navigation
  }

  const localizedArray = navbarArray.map((section: any) => {
    const translatedName =
      section.name?.[locale] || section.name?.en || section.documentation
    return {
      ...section,
      documentation: translatedName,
    }
  })

  if (Array.isArray(navigation)) {
    return localizedArray
  }

  return {
    ...navigation,
    navbar: localizedArray,
  }
}

export const getDocumentationField = (
  sidebarfallback: any,
  sectionName: string
): string => {
  if (!sidebarfallback?.navbar) return sectionName

  const section = sidebarfallback.navbar.find(
    (item: any) =>
      item.documentation === sectionName ||
      item.name?.en === sectionName ||
      item.name?.es === sectionName ||
      item.name?.pt === sectionName ||
      item.name?.de === sectionName ||
      item.name?.ro === sectionName
  )

  return section?.documentation || sectionName
}
