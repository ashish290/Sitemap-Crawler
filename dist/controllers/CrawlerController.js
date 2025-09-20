import Page from "../models/Page.js";
import { crawlPage, buildIncomingLinks } from "../services/crawlerService.js";
export const getOutgoingLinks = async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) {
            return res.status(400).json({ error: "URL is required" });
        }
        const page = await Page.findOne({ url });
        if (!page)
            return res.status(404).json({ error: "Page not found" });
        res.json({
            success: true,
            data: {
                url: page.url,
                outgoingLinks: page.outgoingLinks,
                totalCount: page.outgoingLinks.length,
            },
        });
    }
    catch (error) {
        console.log(`getOutgoingLinks Error: ${error}`);
        return res.status(500).json({ error: "Something went wrong" });
    }
};
export const getIncomingLinks = async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) {
            return res.status(400).json({ error: "URL is required" });
        }
        const page = await Page.findOne({ url });
        if (!page)
            return res.status(404).json({ error: "Page not found" });
        res.json({
            success: true,
            data: {
                url: page.url,
                incomingLinks: page.incomingLinks,
                count: page.incomingLinks.length,
            },
        });
    }
    catch (error) {
        console.log(`getIncomingLinks Error: ${error}`);
        return res.status(500).json({ error: "Something went wrong" });
    }
};
export const getTopLinkedPages = async (req, res) => {
    try {
        const { n } = req.body;
        if (!n) {
            return res.status(400).json({ error: "not input" });
        }
        const pages = await Page.find({})
            .sort({ "incomingLinks.length": -1 })
            .limit(n);
        res.json({
            success: true,
            data: pages.map((p) => ({
                url: p.url,
                incomingCount: p.incomingLinks.length,
            })),
        });
    }
    catch (error) {
        console.log(`getTopLinkedPages Error: ${error}`);
        return res.status(500).json({ error: "Something went wrong" });
    }
};
export const startCrawl = async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) {
            return res.status(400).json({ error: "URL is required" });
        }
        crawlPage(url)
            .then(() => {
            console.log(`Crawled: ${url}`);
        })
            .catch((error) => {
            console.error(`Crawl failed for ${url}:`, error);
        });
        res.json({
            success: true,
            message: "Crawling started",
            data: { url, status: "started" },
        });
    }
    catch (error) {
        console.log(`startCrawl Error: ${error}`);
        return res.status(500).json({ error: "Something went wrong" });
    }
};
export const buildLinks = async (req, res) => {
    try {
        await buildIncomingLinks();
        res.json({
            success: true,
            message: "Incoming links built successfully",
        });
    }
    catch (error) {
        console.log(`buildLinks Error: ${error}`);
        return res.status(500).json({ error: "Something went wrong" });
    }
};
