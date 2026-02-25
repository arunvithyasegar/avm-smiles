import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title: string;
    description: string;
    keywords?: string;
    url?: string;
    image?: string;
}

export const SEO: React.FC<SEOProps> = ({
    title,
    description,
    keywords = "AVMSmiles, Dental Clinic, Aligners, Orthodontics, Smile Design, Dental Implants",
    url = "https://www.avmsmiles.in",
    image = "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop"
}) => {
    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title} | AVMSmiles</title>
            <meta name="title" content={`${title} | AVMSmiles`} />
            <meta name="description" content={description} />
            <link rel="icon" type="image/webp" href="/favicon.webp" />
            <link rel="shortcut icon" type="image/webp" href="/favicon.webp" />
            {keywords && <meta name="keywords" content={keywords} />}

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={`${title} | AVMSmiles`} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={url} />
            <meta property="twitter:title" content={`${title} | AVMSmiles`} />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content={image} />
        </Helmet>
    );
};
