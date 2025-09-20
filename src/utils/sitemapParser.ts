import axios from "axios";
import xml2js from "xml2js";

export const getSitemapUrls = async (sitemapUrl: string): Promise<string[]> => {
  try {
    const { data } = await axios.get(sitemapUrl);

    const result = await xml2js.parseStringPromise(data);
    const urls: string[] = result.urlset.url.map((u: any) => u.loc[0]);

    return urls;
  } catch (error: any) {
    console.error("Error fetching sitemap:", error.message);
    return [];
  }
};
