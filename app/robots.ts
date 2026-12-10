import type { MetadataRoute } from 'next';
import { GENERAL_INFO } from '@/lib/data';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
            },
        ],
        sitemap: `${GENERAL_INFO.siteUrl}/sitemap.xml`,
        host: GENERAL_INFO.siteUrl,
    };
}
