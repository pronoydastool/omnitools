import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  type?: string;
}

export default function SEO({ 
  title, 
  description, 
  keywords,
  canonical,
  type = 'website'
}: SEOProps) {
  const siteName = "CELEBPS Toolixa";
  
  // Default homepage title as requested
  const isHomepage = !title;
  const fullTitle = isHomepage 
    ? "CELEBPS - Science, Math, AI & Programming Learning Platform" 
    : `${title} | ${siteName}`;
    
  const defaultDesc = "Toolixa by CELEBPS is an innovative science, math, AI and programming calculating platform. Everything you need, in one place.";
  const fullDescription = description || defaultDesc;
  
  const defaultKeywords = "science, math, AI, programming, education, tools, CELEBPS, calculators, converters";
  const fullKeywords = keywords ? `${keywords}, ${defaultKeywords}` : defaultKeywords;
  
  const siteUrl = "https://celebps.com"; // Replace with your actual domain
  const canonicalUrl = canonical ? `${siteUrl}${canonical}` : siteUrl;

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={fullKeywords} />
      {canonical && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={`${siteUrl}/og-image.png`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={`${siteUrl}/og-image.png`} />
      
      {/* Structured Data (JSON-LD) */}
      {isHomepage && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": siteName,
            "url": siteUrl,
            "description": defaultDesc,
            "publisher": {
              "@type": "Organization",
              "name": "CELEBPS"
            }
          })}
        </script>
      )}
    </Helmet>
  );
}
