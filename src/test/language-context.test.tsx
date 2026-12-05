import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { LanguageProvider, useLanguage, useSiteData } from "@/contexts/LanguageContext";

const TestConsumer = () => {
  const { language, setLanguage, t } = useLanguage();
  const { settings } = useSiteData();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="temple-name">{settings.temple_name_en}</span>
      <span data-testid="fallback-key">{t("non_existent_key_xyz")}</span>
      <button onClick={() => setLanguage("ta")}>Switch to Tamil</button>
    </div>
  );
};

describe("LanguageContext", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("defaults to English and persists language switching to localStorage", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Offline"));

    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>,
    );

    expect(screen.getByTestId("lang").textContent).toBe("en");
    expect(screen.getByTestId("temple-name").textContent).toBe("Manniththalai Sivan Kovil");
    expect(screen.getByTestId("fallback-key").textContent).toBe("non_existent_key_xyz");

    fireEvent.click(screen.getByText("Switch to Tamil"));

    await waitFor(() => {
      expect(screen.getByTestId("lang").textContent).toBe("ta");
    });
    expect(localStorage.getItem("shiva_aalayam_lang")).toBe("ta");
  });

  it("hydrates dynamic translations and settings from /api/site-data.php when available", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        settings: { temple_name_en: "Hydrated Kovil Name" },
        translations: {
          en: { non_existent_key_xyz: "Dynamic English Value" },
          ta: { non_existent_key_xyz: "தமிழ் மதிப்பு" },
        },
        sections: [],
        navigation: [],
        seo: {},
        gallery: { albums: [], items: [] },
        events: [],
        recent_blog: [],
      }),
    } as Response);

    render(
      <LanguageProvider>
        <TestConsumer />
      </LanguageProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId("temple-name").textContent).toBe("Hydrated Kovil Name");
      expect(screen.getByTestId("fallback-key").textContent).toBe("Dynamic English Value");
    });
  });
});
