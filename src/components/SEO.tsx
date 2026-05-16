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
  ogImage = "https://cybersankofa.edu.gh/og-banner.jpg",
  ogType = "website",
  noindex = false,
}: SEOProps) {
  useEffect(() => {
    // Update Document Title
    const baseTitle = 'CyberSankofa';
    const fullTitle = title.includes(baseTitle) ? title : `${title} | ${baseTitle}`;
    document.title = fullTitle;
    // Helper to update or create meta tags
    const updateMetaTag = (attr: string, name: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };
    // Helper to manage singleton link tags (e.g. canonical)
    const updateLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };
    // Update Tags
    updateMetaTag('name', 'description', description);
    updateMetaTag('name', 'keywords', keywords);
    updateMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    updateMetaTag('property', 'og:title', fullTitle);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:image', ogImage);
    updateMetaTag('property', 'og:type', ogType);
    updateMetaTag('property', 'og:url', window.location.href);
    updateMetaTag('name', 'twitter:title', fullTitle);
    updateMetaTag('name', 'twitter:description', description);
    updateMetaTag('name', 'twitter:image', ogImage);
    updateLinkTag('canonical', window.location.href.split('?')[0]);
    // Structured Data Management
    const scriptId = 'json-ld-schema';
    let scriptTag = document.getElementById(scriptId) as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = scriptId;
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "CyberSankofa Archive",
      "url": "https://cybersankofa.edu.gh",
      "logo": "https://cybersankofa.edu.gh/logo.png",
      "description": "Ghana's premier digital repository for BECE and WASSCE examination prep.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Accra",
        "addressCountry": "GH"
      }
    };
    scriptTag.text = JSON.stringify(structuredData);
    // Cleanup logic for script tags specifically to prevent head bloating during SPA navigation
    return () => {
      // We keep standard meta tags as they are usually small and updated next mount
      // But we can clean up the schema if needed, though update logic handles it
    };
  }, [title, description, keywords, ogImage, ogType, noindex]);
  return null;
}