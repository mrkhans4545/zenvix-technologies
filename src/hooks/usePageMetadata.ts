import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import metadata from "../data/seo.json";

export function usePageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const entry = metadata[path as keyof typeof metadata] ?? metadata["/"];
    const url = "https://zenvixtechnologies.in" + path;
    document.title = entry.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", entry.description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", entry.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", entry.description);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", url);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
}
