// Eleventy config — builds src/ templates into public/ (alongside the
// hand-managed css/ images/ script/ scss/ dirs, which Eleventy never touches).
export default function (eleventyConfig) {
  // Rebuild when the Sass output (built separately) changes, so `eleventy --serve` reloads.
  eleventyConfig.addWatchTarget("public/css/");
  eleventyConfig.addWatchTarget("public/script/");

  // Footer copyright year at build time, in Japan time (JST). script.js refreshes it
  // in the browser with the same rule, so it rolls over at 00:00 JST on Jan 1.
  eleventyConfig.addGlobalData("copyrightYear", () =>
    new Intl.DateTimeFormat("en", { timeZone: "Asia/Tokyo", year: "numeric" }).format(new Date()),
  );

  return {
    dir: {
      input: "src",
      output: "public",
      includes: "_includes",
      data: "_data",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    templateFormats: ["njk"],
  };
}
