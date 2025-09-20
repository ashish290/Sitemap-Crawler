import mongoose from "mongoose";
import dotenv from "dotenv";
import { getSitemapUrls } from "./utils/sitemapParser";
import { crawlPage, buildIncomingLinks } from "./services/crawlerService";
dotenv.config();
const runCrawler = async () => {
    try {
        await mongoose.connect(process.env.MongoURI);
        console.log("MongoDB connected, starting crawler...");
        const sitemapUrls = await getSitemapUrls("https://www.edzy.ai/sitemap.xml");
        console.log(`Found ${sitemapUrls.length} URLs in sitemap.`);
        for (const url of sitemapUrls) {
            await crawlPage(url);
        }
        await buildIncomingLinks();
        console.log("Crawling complete!");
        mongoose.disconnect();
    }
    catch (error) {
        console.error("Crawler error:", error.message);
        mongoose.disconnect();
    }
};
runCrawler();
