
import puppeteer from "puppeteer";
import Event from "../models/Event.js";

export const scrapeEventbrite = async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto("https://www.eventbrite.com.au/d/australia--sydney/events/");

  const events = await page.evaluate(() =>
    Array.from(document.querySelectorAll("a.event-card")).map(e => ({
      title: e.innerText,
      url: e.href
    }))
  );

  for (const e of events) {
    const exists = await Event.findOne({ sourceUrl: e.url });
    if (!exists) {
      await Event.create({
        title: e.title,
        sourceUrl: e.url,
        source: "Eventbrite",
        lastScrapedAt: new Date()
      });
    }
  }

  await browser.close();
};
