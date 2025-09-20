import axios from "axios";
import xml2js from "xml2js";
export const getSitemapUrls = async (sitemapUrl) => {
    try {
        const { data } = await axios.get(sitemapUrl);
        const result = await xml2js.parseStringPromise(data);
        const urls = result.urlset.url.map((u) => u.loc[0]);
        return urls;
    }
    catch (error) {
        console.error("Error fetching sitemap:", error.message);
        return [];
    }
};
