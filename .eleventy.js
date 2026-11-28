import { load } from "js-yaml";

export default function (eleventyConfig) {
  // Data formats
  eleventyConfig.addDataExtension("yml, yaml", (contents) => load(contents));

  // Collections
  eleventyConfig.addCollection("animation", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/animation/*.md");
    items.sort((a, b) => a.date - b.date);
    items.forEach((item, index) => {
      item.data.previous = items[index - 1] || null;
      item.data.next = items[index + 1] || null;
    });
    return items;
  });
  eleventyConfig.addCollection("art", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/art/*.md");
    items.sort((a, b) => a.date - b.date);
    items.forEach((item, index) => {
      item.data.previous = items[index - 1] || null;
      item.data.next = items[index + 1] || null;
    });
    return items;
  });
  eleventyConfig.addCollection("comics", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/comics/*.md");
    items.sort((a, b) => a.date - b.date);
    items.forEach((item, index) => {
      item.data.previous = items[index - 1] || null;
      item.data.next = items[index + 1] || null;
    });
    return items;
  });
  eleventyConfig.addCollection("comics_full", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/comics_full/*.md");
    items.sort((a, b) => a.date - b.date);
    items.forEach((item, index) => {
      item.data.previous = items[index - 1] || null;
      item.data.next = items[index + 1] || null;
    });
    return items;
  });
  eleventyConfig.addCollection("comics_mobile", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/comics_mobile/*.md");
    items.sort((a, b) => a.date - b.date);
    items.forEach((item, index) => {
      item.data.previous = items[index - 1] || null;
      item.data.next = items[index + 1] || null;
    });
    return items;
  });
  eleventyConfig.addCollection("music", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/music/*.md");
    items.sort((a, b) => a.date - b.date);
    items.forEach((item, index) => {
      item.data.previous = items[index - 1] || null;
      item.data.next = items[index + 1] || null;
    });
    return items;
  });
  eleventyConfig.addCollection("stories", (collectionApi) => {
    const items = collectionApi.getFilteredByGlob("src/stories/*.md");
    items.sort((a, b) => a.date - b.date);
    items.forEach((item, index) => {
      item.data.previous = items[index - 1] || null;
      item.data.next = items[index + 1] || null;
    });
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
  eleventyConfig.addLayoutAlias("art-single", "art-single.html");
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