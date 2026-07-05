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
  description = "Franko Passco is Ghana's premier academic repository. Access the ultimate digital collection of JHS and SHS past questions (passco) with official marking schemes.",
  keywords = "Franko Passco, passco, BECE, WASSCE, Ghana Past Questions, JHS, SHS, NOV/DEC, exam prep Ghana",
  ogImage = "https://franko-passco.edu.gh/og-banner.jpg",
  ogType = "website",
  noindex = false,
}: SEOProps) {
  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const baseTitle = 'Franko Passco';
    const isHome = title.toLowerCase() === 'home' || title === 'Franko Passco';
    const fullTitle = isHome ? `${baseTitle} | Ghana's Academic Archive` : `${title} | ${baseTitle}`;
    document.title = fullTitle;
    const finalDescription = description.length > 160 ? description.substring(0, 157) + "..." : description;
    const updateMetaTag = (attr: string, name: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };
    const updateLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };
    const isDark = document.documentElement.classList.contains('dark');
    updateMetaTag('name', 'theme-color', isDark ? '#020617' : '#3b82f6');
    updateMetaTag('name', 'description', finalDescription);
    updateMetaTag('name', 'keywords', keywords);
    updateMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    updateMetaTag('property', 'og:title', fullTitle);
    updateMetaTag('property', 'og:description', finalDescription);
    updateMetaTag('property', 'og:image', ogImage);
    updateMetaTag('property', 'og:type', ogType);
    updateMetaTag('property', 'og:url', window.location.href);
    updateMetaTag('name', 'twitter:title', fullTitle);
    updateMetaTag('name', 'twitter:description', finalDescription);
    updateMetaTag('name', 'twitter:image', ogImage);
    updateLinkTag('canonical', window.location.href.split('?')[0]);
    const scriptId = 'json-ld-schema-core';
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
      "name": "Franko Passco Archive",
      "url": "https://franko-passco.edu.gh",
      "logo": "https://franko-passco.edu.gh/logo.png",
      "description": "Ghana's premier digital repository for BECE and WASSCE examination papers.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Accra",
        "addressCountry": "GH"
      }
    };
    scriptTag.text = JSON.stringify(structuredData);
    return () => {
      const tag = document.getElementById(scriptId);
      if (tag) tag.remove();
    };
  }, [title, description, keywords, ogImage, ogType, noindex]);
  return null;
}