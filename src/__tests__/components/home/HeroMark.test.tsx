import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import HeroMark from "@/components/home/HeroMark";

function mockReducedMotion(matches: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
}

describe("HeroMark", () => {
  beforeEach(() => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() =>
      Promise.resolve(),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("plays once as a muted, inline, decorative video that does not loop", () => {
    mockReducedMotion(false);
    const { container } = render(<HeroMark />);
    const video = container.querySelector("video");

    expect(video).not.toBeNull();
    expect(video?.autoplay).toBe(true);
    expect(video?.muted).toBe(true);
    expect(video?.loop).toBe(false);
    expect(video?.hasAttribute("playsinline")).toBe(true);
    expect(video?.getAttribute("aria-hidden")).toBe("true");
    expect(video?.getAttribute("poster")).toBe(
      "/logos/wayalabs-mark-hero-poster.webp",
    );
    expect(video?.getAttribute("width")).toBe("424");
    expect(video?.getAttribute("height")).toBe("376");
    expect(
      Array.from(container.querySelectorAll("source")).map((s) =>
        s.getAttribute("type"),
      ),
    ).toEqual(["video/mp4", "video/webm"]);
  });

  it("shows the static final-frame poster when reduced motion is preferred", () => {
    mockReducedMotion(true);
    const { container } = render(<HeroMark />);

    expect(container.querySelector("video")).toBeNull();
    const img = container.querySelector("img");
    expect(img?.getAttribute("src")).toBe(
      "/logos/wayalabs-mark-hero-poster.webp",
    );
    expect(img?.getAttribute("aria-hidden")).toBe("true");
  });
});
