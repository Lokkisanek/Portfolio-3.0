import type { Metadata } from 'next';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';

export const SITE_NAME = 'Matyas Odehnal';
export const SITE_TITLE = 'Matyas Odehnal — Full-Stack Developer';
export const SITE_DESCRIPTION =
    'Portfolio of Matyas Odehnal, a full-stack developer from Třebíč, Czech Republic. Web apps, client websites, React, Next.js, PHP, smart home & hardware. Free 20-minute consultation.';

export const SITE_KEYWORDS = [
    'Matyas Odehnal',
    'Matyáš Odehnal',
    'full-stack developer',
    'web developer Czech Republic',
    'web developer Třebíč',
    'React developer',
    'Next.js developer',
    'PHP developer',
    'portfolio',
    'freelance web developer',
    'website development',
    'Lokkisanek',
];

export const OG_IMAGE = '/projects/thumbnail/skyblockhub.app_.png';

export const siteMetadata: Metadata = {
    metadataBase: new URL(GENERAL_INFO.siteUrl),
    title: {
        default: SITE_TITLE,
        template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    keywords: SITE_KEYWORDS,
    authors: [{ name: SITE_NAME, url: GENERAL_INFO.siteUrl }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    alternates: {
        canonical: '/',
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: GENERAL_INFO.siteUrl,
        siteName: SITE_NAME,
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [
            {
                url: OG_IMAGE,
                width: 1200,
                height: 630,
                alt: `${SITE_NAME} — Full-Stack Developer Portfolio`,
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [OG_IMAGE],
    },
    category: 'technology',
    verification: {
        google: 'googleb73ec97d9cf6ea95',
    },
};

export function projectMetadata(project: {
    title: string;
    description: string;
    techStack: string[];
    slug: string;
    thumbnail: string;
    liveUrl?: string;
}): Metadata {
    const description = project.description.trim().replace(/\s+/g, ' ');
    const title = `${project.title} — ${project.techStack.slice(0, 3).join(', ')}`;
    const url = `${GENERAL_INFO.siteUrl}/projects/${project.slug}/`;

    return {
        title,
        description,
        alternates: { canonical: `/projects/${project.slug}/` },
        openGraph: {
            type: 'article',
            url,
            title,
            description,
            images: [
                {
                    url: project.thumbnail,
                    alt: `${project.title} project preview`,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [project.thumbnail],
        },
    };
}

export function getJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': `${GENERAL_INFO.siteUrl}/#website`,
                url: GENERAL_INFO.siteUrl,
                name: SITE_TITLE,
                description: SITE_DESCRIPTION,
                inLanguage: 'en',
                publisher: { '@id': `${GENERAL_INFO.siteUrl}/#person` },
            },
            {
                '@type': 'Person',
                '@id': `${GENERAL_INFO.siteUrl}/#person`,
                name: SITE_NAME,
                url: GENERAL_INFO.siteUrl,
                email: GENERAL_INFO.email,
                jobTitle: 'Full-Stack Developer',
                knowsAbout: [
                    'Web Development',
                    'React',
                    'Next.js',
                    'TypeScript',
                    'PHP',
                    'Smart Home',
                ],
                sameAs: SOCIAL_LINKS.map((link) => link.url),
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Třebíč',
                    addressCountry: 'CZ',
                },
            },
            {
                '@type': 'ProfilePage',
                '@id': `${GENERAL_INFO.siteUrl}/#profilepage`,
                url: GENERAL_INFO.siteUrl,
                name: SITE_TITLE,
                description: SITE_DESCRIPTION,
                mainEntity: { '@id': `${GENERAL_INFO.siteUrl}/#person` },
                isPartOf: { '@id': `${GENERAL_INFO.siteUrl}/#website` },
            },
        ],
    };
}
