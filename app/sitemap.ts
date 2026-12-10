import type { MetadataRoute } from 'next';
import { GENERAL_INFO, PROJECTS } from '@/lib/data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    return [
        {
            url: GENERAL_INFO.siteUrl,
            lastModified,
            changeFrequency: 'weekly',
            priority: 1,
        },
        ...PROJECTS.map((project) => ({
            url: `${GENERAL_INFO.siteUrl}/projects/${project.slug}/`,
            lastModified,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
    ];
}
