import { readFile, writeFile, mkdir } from "node:fs/promises";
const metadata = JSON.parse(await readFile("src/data/seo.json", "utf8"));
const html = await readFile("dist/index.html", "utf8");
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
for (const [route, entry] of Object.entries(metadata)) {
  const canonical = "https://zenvixtechnologies.in" + route;
  const page = html
    .replace(
      /<title>.*?<\/title>/,
      "<title>" + escape(entry.title) + "</title>",
    )
    .replace(
      /(<meta name="description" content=")[^"]*(")/,
      "$1" + escape(entry.description) + "$2",
    )
    .replace(
      /(<meta property="og:title" content=")[^"]*(")/,
      "$1" + escape(entry.title) + "$2",
    )
    .replace(
      /(<meta property="og:description" content=")[^"]*(")/,
      "$1" + escape(entry.description) + "$2",
    )
    .replace(
      /(<meta property="og:url" content=")[^"]*(")/,
      "$1" + canonical + "$2",
    )
    .replace(/(<link rel="canonical" href=")[^"]*(")/, "$1" + canonical + "$2");
  const directory = "dist" + route;
  await mkdir(directory, { recursive: true });
  await writeFile(directory.replace(/\/$/, "") + "/index.html", page);
  if (route !== "/") await writeFile("dist" + route + ".html", page);
}
