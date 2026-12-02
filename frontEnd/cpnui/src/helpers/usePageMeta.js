import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = import.meta.env.VITE_SITE_URL;
const DEFAULT_IMAGE = `${SITE_URL}/cpnBanner.png`;

function updateMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function updateCanonical(href) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function usePageMeta({ title, description, image = DEFAULT_IMAGE } = {}) {
  const { pathname } = useLocation();
  const imageUrl = new URL(image, `${SITE_URL}/`).href;
  const canonicalUrl = new URL(pathname, `${SITE_URL}/`).href;

  useEffect(() => {
    if (title && description) {
      document.title = title;
      updateMeta('name', 'description', description);
      updateMeta('property', 'og:title', title);
      updateMeta('property', 'og:description', description);
      updateMeta('property', 'og:type', 'website');
      updateMeta('property', 'og:image', imageUrl);
      updateMeta('property', 'og:url', canonicalUrl);
      updateMeta('name', 'twitter:card', 'summary_large_image');
      updateMeta('name', 'twitter:title', title);
      updateMeta('name', 'twitter:description', description);
      updateMeta('name', 'twitter:image', imageUrl);
    }
    updateCanonical(canonicalUrl);
  }, [title, description, imageUrl, canonicalUrl]);
}

export default usePageMeta;
