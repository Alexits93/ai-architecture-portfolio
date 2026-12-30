import fs from "node:fs";
import { describe, it, expect, vi, afterEach } from "vitest";
import { OG_IMAGE_SIZE } from "@/consts";
import { generateOgImage, renderOgSvg } from "./og-image";

describe("generateOgImage", () => {
  // The fs spy replaces a real module function, so restore it for the next test.
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns a valid PNG buffer", async () => {
    const buffer = await generateOgImage("Test Title", "Test Description");

    expect(Buffer.isBuffer(buffer)).toBe(true);
    expect(buffer.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  });

  // A character without a glyph maps to .notdef, so every letter draws the same box.
  it("draws distinct bold glyphs for distinct title characters", async () => {
    expect(await renderOgSvg("H", "x")).not.toBe(await renderOgSvg("I", "x"));
  });

  it("draws distinct regular glyphs for distinct description characters", async () => {
    expect(await renderOgSvg("x", "H")).not.toBe(await renderOgSvg("x", "I"));
  });

  // A shared link shows whose site it leads to: the logo on every image, a byline where one is given.
  it("draws the logo, and the byline when one is given", async () => {
    const withoutByline = await renderOgSvg("x", "y");
    expect(withoutByline).toContain("data:image/svg+xml;base64,");
    expect(await renderOgSvg("x", "y", "H")).not.toBe(withoutByline);
  });

  it("rejects when a font file is unparsable", async () => {
    vi.spyOn(fs, "readFileSync").mockReturnValue(Buffer.from("not a font"));

    await expect(generateOgImage("Title", "Description")).rejects.toThrow();
  });
});

describe("renderOgSvg layout", () => {
  // Satori defaults to content-box, so width 100% plus padding pushed wrapped text past the right edge.
  it("keeps every box inside the canvas width", async () => {
    const svg = await renderOgSvg(
      "Title",
      "A description long enough to wrap onto a second line of the image.",
    );
    const rightEdges = [
      ...svg.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g),
    ].map(([, x, width]) => Number(x) + Number(width));

    expect(rightEdges.length).toBeGreaterThan(0);
    expect(Math.max(...rightEdges)).toBeLessThanOrEqual(OG_IMAGE_SIZE.width);
  });
});
