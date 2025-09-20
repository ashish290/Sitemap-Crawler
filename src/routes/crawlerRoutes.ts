import express from "express";
import {
  getIncomingLinks,
  getOutgoingLinks,
  getTopLinkedPages,
  startCrawl,
  buildLinks,
} from "../controllers/crawlerController.js";

const router = express.Router();

router.post("/outgoing", getOutgoingLinks);
router.post("/incoming", getIncomingLinks);
router.post("/top", getTopLinkedPages);
router.post("/crawl", startCrawl);
router.post("/build-links", buildLinks);

export default router;
