import { getJsonLd } from '@/lib/seo';

const JsonLd = () => {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(getJsonLd()) }}
        />
    );
};

export default JsonLd;
