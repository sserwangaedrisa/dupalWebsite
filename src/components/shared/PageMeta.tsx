import { useEffect } from "react";
import { SITE } from "../../lib/site";

interface PageMetaProps {
  title: string;
  description?: string;
  /** Route path for the canonical URL, e.g. "/products". */
  path?: string;
}

function setMeta(
  selector: string,
  attr: "name" | "property",
  key: string,
  content: string,
) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Per-page <title>, meta description, Open Graph and canonical URL. */
export function PageMeta({ title, description, path = "/" }: PageMetaProps) {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE.brand.legalName}`;
    const desc =
      description ??
      "Quality plywood, marine boards, block boards and decorative boards from Bwaise, Kampala, Uganda. Wholesale, retail and international supply.";
    document.title = fullTitle;
    setMeta('meta[name="description"]', "name", "description", desc);
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      desc,
    );
    setMeta(
      'meta[property="og:url"]',
      "property",
      "og:url",
      `${window.location.origin}${path}`,
    );

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${path}`;
  }, [title, description, path]);

  return null;
}
