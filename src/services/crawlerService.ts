import axios from "axios";
import * as cheerio from "cheerio";
import Page, { Pages } from "../models/Page.js";

export const crawlPage = async (pageUrl: string): Promise<Pages | null> => {
  try {
    console.log(`Crawling: ${pageUrl}`);

    const { data: html } = await axios.get(pageUrl, { timeout: 10000 });

    const data = cheerio.load(html);

    const links: string[] = [];
    data("a").each((_, el) => {
      const href = data(el).attr("href");
      if (href && href !== "#") {
        links.push(href.trim());
      }
    });

    const outgoingLinks = [...new Set(links)];

    const page = await Page.findOneAndUpdate(
      { url: pageUrl },
      { url: pageUrl, outgoingLinks },
      { upsert: true, new: true }
    );

    return page;
  } catch (error: any) {
    console.error(`Error crawling ${pageUrl}:`, error.message);
    return null;
  }
};

export const buildIncomingLinks = async (): Promise<void> => {
  const pages = await Page.find({});

  for (const page of pages) {
    page.incomingLinks = [];
  }

  for (const page of pages) {
    for (const link of page.outgoingLinks) {
      const linkedPage = await Page.findOne({ url: link });
      if (linkedPage) {
        linkedPage.incomingLinks.push(page.url);
        await linkedPage.save();
      }
    }
  }

  console.log("Incoming links built successfully!");
};
