import cron from "node-cron";
import { scrapeEventbrite } from "./scraper/eventbrite.js";

cron.schedule("0 */6 * * *", () => {
  scrapeEventbrite();
});
