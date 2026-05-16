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
    if (typeof document === 'undefined' || typeof window === 'undefined') return;
    const baseTitle = 'CyberSankofa';
    const isHome = title.toLowerCase() === 'home' || title === 'CyberSankofa';
    const fullTitle = isHome ? `CyberSankofa | Free BECE & WASSCE Archive` : `${title} | ${baseTitle}`;
    document.title = fullTitle;
    // Truncate descriptions for SEO stability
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
    // Sync theme color meta
    const isDark = document.documentElement.classList.contains('dark');
    updateMetaTag('name', 'theme-color', isDark ? '#020617' : '#3b82f6');
    // Core Tags
    updateMetaTag('name', 'description', finalDescription);
    updateMetaTag('name', 'keywords', keywords);
    updateMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    // OG Tags
    updateMetaTag('property', 'og:title', fullTitle);
    updateMetaTag('property', 'og:description', finalDescription);
    updateMetaTag('property', 'og:image', ogImage);
    updateMetaTag('property', 'og:type', ogType);
    updateMetaTag('property', 'og:url', window.location.href);
    // Twitter Tags
    updateMetaTag('name', 'twitter:title', fullTitle);
    updateMetaTag('name', 'twitter:description', finalDescription);
    updateMetaTag('name', 'twitter:image', ogImage);
    // Canonical
    updateLinkTag('canonical', window.location.href.split('?')[0]);
    // JSON-LD Schema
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
      "name": "CyberSankofa Archive",
      "url": "https://cybersankofa.edu.gh",
      "logo": "https://cybersankofa.edu.gh/logo.png",
      "description": "Ghana's premier digital repository for BECE and WASSCE prep.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Accra",
        "addressCountry": "GH"
      }
    };
    scriptTag.text = JSON.stringify(structuredData);
    return () => {
      // Cleanup page-specific script to prevent metadata pollution
      const tag = document.getElementById(scriptId);
      if (tag) tag.remove();
    };
  }, [title, description, keywords, ogImage, ogType, noindex]);
  return null;
}