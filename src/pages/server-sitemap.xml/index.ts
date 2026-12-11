/* eslint-disable @typescript-eslint/no-explicit-any */
import { GetServerSidePropsContext } from 'next'
import { ISitemapField, getServerSideSitemapLegacy } from 'next-sitemap'
import getNavigation from 'utils/getNavigation'
import type { Locale } from 'utils/typings/unionTypes'

function getURLs(category: any, slugPrefix: string): ISitemapField[] {
  const DOMAIN_URL = 'https://contentguide.vtex.com'
  if (!category.children?.length) {
    return []
  }

  const urls: ISitemapField[] = category.children.flatMap(
    (doc: {
      type: string
      slug: Partial<Record<Locale, string>>
      children: any[]
    }) => {
      if (doc.type === 'markdown' && doc.slug) {
        // Only list the locales the document is available in
        return (Object.entries(doc.slug) as [Locale, string][])
          .filter(([, slug]) => Boolean(slug))
          .map(([locale, slug]) => ({
            loc: `${DOMAIN_URL}/${locale}/${slugPrefix}/${slug}`,
            lastmod: new Date().toISOString(),
          }))
      }
      return getURLs(doc, slugPrefix)
    }
  )
  return urls
}

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const navigation = await getNavigation()
  let urls: ISitemapField[] = []
  navigation.forEach((navItem: any) => {
    if (navItem.slugPrefix && Array.isArray(navItem.categories)) {
      navItem.categories.forEach((category: any) => {
        urls = urls.concat(getURLs(category, navItem.slugPrefix))
      })
    }
  })

  ctx.res.setHeader(
    'Cache-control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )

  ctx.res.setHeader(
    'Netlify-CDN-Cache-Control',
    'public, s-maxage=10, stale-while-revalidate=59'
  )

  return await getServerSideSitemapLegacy(ctx, urls)
}

// eslint-disable-next-line @typescript-eslint/no-empty-function
export default function SitemapIndex() {}
