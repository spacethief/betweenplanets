import { load } from "js-yaml";

function titleFromSlug(slug) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function setPageNavigation(items, collectionName) {
  items.forEach((item, index) => {
    const previous = items[index - 1];
    const next = items[index + 1];

    if (!item.data.title) {
      item.data.title = titleFromSlug(item.fileSlug);
    }

    item.data.page = item.data.page || {};
    item.data.page.collection = collectionName;
    item.data.page.previous = previous
      ? { url: previous.url, title: previous.data.title }
      : null;
    item.data.page.next = next
      ? { url: next.url, title: next.data.title }
      : null;
  });
}

export default function (eleventyConfig) {
  // Jekyll excludes drafts from the built site
  eleventyConfig.ignores.add("src/_drafts");

  // Jekyll exposes front matter on `page`; mirror it for the unchanged Liquid templates.
  // `page.date` and `page.url` are Eleventy-computed and intentionally left alone.
  const jekyllPageKeys = [
    "album", "alt", "artstation", "book", "bookslug", "caption", "class",
    "featured", "image", "kofi", "song", "source", "tags", "title",
  ];
  for (let i = 1; i <= 9; i++) {
    jekyllPageKeys.push(`alt0${i}`, `image0${i}`);
  }
  for (const key of jekyllPageKeys) {
    eleventyConfig.addGlobalData(`eleventyComputed.page.${key}`, () => (data) =>
      key === "title" ? data.title || titleFromSlug(data.page.fileSlug) : data[key],
    );
  }

  // Data formats
  eleventyConfig.addDataExtension("yml, yaml", (contents) => load(contents));

  // Collections
  eleventyConfig.addCollection("animation", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/animation/*.md");
    items.sort((a, b) => a.date - b.date);
    setPageNavigation(items, "animation");
    return items;
  });
  eleventyConfig.addCollection("art", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/art/*.md");
    items.sort((a, b) => a.date - b.date);
    setPageNavigation(items, "art");
    return items;
  });
  eleventyConfig.addCollection("comics", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/comics/*.md");
    items.sort((a, b) => a.date - b.date);
    setPageNavigation(items, "comics");
    return items;
  });
  eleventyConfig.addCollection("fullcomics", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/comics_full/*.md");
    items.sort((a, b) => a.date - b.date);
    setPageNavigation(items, "fullcomics");
    return items;
  });
  eleventyConfig.addCollection("mobilecomics", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/comics_mobile/*.md");
    items.sort((a, b) => a.date - b.date);
    setPageNavigation(items, "mobilecomics");
    return items;
  });
  eleventyConfig.addCollection("music", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/music/*.md");
    items.sort((a, b) => a.date - b.date);
    setPageNavigation(items, "music");
    return items;
  });
  eleventyConfig.addCollection("stories", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/stories/*.md");
    items.sort((a, b) => a.date - b.date);
    setPageNavigation(items, "stories");
    return items;
  });

  // Copy a whole folder
  eleventyConfig.addPassthroughCopy("src/assets");

  // Copy individual files
  eleventyConfig.addPassthroughCopy("src/CNAME");
  eleventyConfig.addPassthroughCopy("src/favicon.ico");
  eleventyConfig.addPassthroughCopy("src/site-featured.jpg");

  // Aliases
  eleventyConfig.addLayoutAlias("default", "default.html");
  eleventyConfig.addLayoutAlias("art-single", "art_single.html");
  eleventyConfig.addLayoutAlias("book_cover", "book_cover.html");
  eleventyConfig.addLayoutAlias("book", "book.html");
  eleventyConfig.addLayoutAlias("comic_full", "comic_full.html");
  eleventyConfig.addLayoutAlias("gallery", "gallery.html");
  eleventyConfig.addLayoutAlias("story", "story.html");
  eleventyConfig.addLayoutAlias("theater", "theater.html");

  // Liquid
  eleventyConfig.setLiquidOptions({
    dynamicPartials: false,  // allows unquoted filenames
    jekyllInclude: true      // enables the include.param syntax
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts"
    }
  };
}
