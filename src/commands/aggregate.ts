import { getNextFeedToFetch, markFeedFetched } from "../lib/db/queries/feeds";
import { FeedAPI } from "../feed-api/rss_feed";
import { parseDuration } from "./utils";
import { requireArgs } from "./utils";
import { createPost } from "../lib/db/queries/posts";

const feedAPI = new FeedAPI();

export async function handlerAgg(cmdName: string, ...args: string[]) {
  requireArgs(cmdName, args, 1);

  const durationStr = args[0];
  const timeBetweenRequests = parseDuration(durationStr);

  console.log(`Collecting feeds every ${durationStr}...`);

  scrapeFeeds().catch(handleError);

  const interval = setInterval(() => {
    scrapeFeeds().catch(handleError);
  }, timeBetweenRequests);

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(interval);
      resolve();
    });
  });
}

async function scrapeFeeds() {
  const feed = await getNextFeedToFetch();
  if (!feed) {
    console.log("No feeds to fetch.");
    return;
  }

  console.log(`Fetching feed: ${feed.name} (${feed.url})`);
  await markFeedFetched(feed.id);

  const rssFeed = await feedAPI.fetchFeed(feed.url);

  for (const item of rssFeed.channel.item) {
    await createPost({
      title: item.title,
      url: item.link,
      description: item.description,
      publishedAt: parsePublishedDate(item.pubDate),
      feedId: feed.id,
    });
  }

  console.log(`Saved posts from ${feed.name}`);
}

function handleError(err: unknown) {
  console.error("Error scraping feeds:", err instanceof Error ? err.message : err);
}

function parsePublishedDate(dateStr?: string): Date | null {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
