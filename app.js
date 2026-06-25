import { readFile, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import express from "express";

const app = express();

const DATA_FILE = path.join("data", "links.json");

// Middleware
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const loadLinks = async () => {
  try {
    const data = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      await writeFile(DATA_FILE, JSON.stringify({}, null, 2), "utf-8");
      return {};
    }

    throw error;
  }
};

const saveLinks = async (links) => {
  await writeFile(DATA_FILE, JSON.stringify(links, null, 2), "utf-8");
};

// Home page
app.get("/", async (req, res) => {
  try {
    const file = await readFile(path.join("views", "index.html"), "utf-8");
    const links = await loadLinks();

    const shortenedUrls = Object.entries(links)
      .map(([shortCode, url]) => {
        const truncatedUrl = url.length > 30 ? `${url.slice(0, 30)}...` : url;

        return `
          <li>
            <a href="/${shortCode}" target="_blank">
              ${req.protocol}://${req.get("host")}/${shortCode}
            </a>
            - ${truncatedUrl}
          </li>
        `;
      })
      .join("");

    const content = file.replace("{{ shortened_urls }}", shortenedUrls);

    res.send(content);
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
});

// Create short URL
app.post("/", async (req, res) => {
  try {
    const { url, shortCode } = req.body;

    if (!url) {
      return res.status(400).send("URL is required");
    }

    const links = await loadLinks();

    const finalShortCode =
      shortCode?.trim() || crypto.randomBytes(4).toString("hex");

    if (links[finalShortCode]) {
      return res.status(400).send("Short code already exists");
    }

    links[finalShortCode] = url;

    await saveLinks(links);

    return res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
});

// Redirect short URL
app.get("/:shortCode", async (req, res) => {
  try {
    const { shortCode } = req.params;

    const links = await loadLinks();

    if (!links[shortCode]) {
      return res.status(404).send("404 Error: Short URL not found");
    }

    return res.redirect(links[shortCode]);
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
