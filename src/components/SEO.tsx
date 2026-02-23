import React, { useEffect } from 'react';
interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile';
  noindex?: boolean;
}
export function SEO({
  title,
  description = "Access the ultimate digital repository for Ghanaian JHS and SHS past questions with marking schemes.",
  keywords = "BECE, WASSCE, Ghana Past Questions, JHS, SHS, NOV/DEC, CyberSankofa",
  ogImage = "https://cybersankofa.edu.gh/og-image.jpg",
  ogType = "website",
  noindex = false,
}: SEOProps) {
  useEffect(() => {
    // Update Document Title
    const baseTitle = 'CyberSankofa';
    document.title = title.includes(baseTitle) ? title : `${title} | ${baseTitle}`;
    // Helper to update or create meta tags
    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };
    // Standard Meta Tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    // Robots
    if (noindex) {
      updateMetaTag('robots', 'noindex, nofollow');
    } else {
      updateMetaTag('robots', 'index, follow');
    }
    // Open Graph
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', ogImage, true);
    updateMetaTag('og:type', ogType, true);
    updateMetaTag('og:url', window.location.href, true);
    // Twitter
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', ogImage);
    // Structured Data (JSON-LD)
    let scriptTag = document.getElementById('json-ld-schema') as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-schema';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "CyberSankofa Archive",
      "url": "https://cybersankofa.edu.gh",
      "logo": "https://cybersankofa.edu.gh/logo.png",
      "description": "The premier digital archive for Ghanaian JHS (BECE) and SHS (WASSCE) past questions.",
      "sameAs": [
        "https://facebook.com/cybersankofa",
        "https://twitter.com/cybersankofa"
      ],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Accra",
        "addressCountry": "GH"
      }
    };
    scriptTag.text = JSON.stringify(structuredData);
  }, [title, description, keywords, ogImage, ogType, noindex]);
  return null;
}