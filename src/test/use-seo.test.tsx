import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { useSEO, SEO_PAGES } from "@/hooks/useSEO";

const SeoTestComponent = () => {
  useSEO(SEO_PAGES.about);
  return <div>About SEO Test</div>;
};

describe("useSEO", () => {
  it("updates document title and meta description for the active route", () => {
    render(<SeoTestComponent />);

    expect(document.title).toBe(SEO_PAGES.about.title);
    const descMeta = document.querySelector('meta[name="description"]');
    expect(descMeta?.getAttribute("content")).toBe(SEO_PAGES.about.description);
  });
});
