import { FeedAPI } from "../feed-api/rss_feed";

export async function handlerAgg(): Promise<void> {
  const url = "https://www.wagslane.dev/index.xml";
  const api = new FeedAPI();
  const feed = await api.fetchFeed(url);
  console.log(JSON.stringify(feed, null, 2));
}
