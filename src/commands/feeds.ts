import { FeedAPI } from "../feed-api/rss_feed";
import { readConfig } from "../config";
import { requireArgs } from "./utils";
import { getUser } from "../lib/db/queries/users";
import { createFeed } from "../lib/db/queries/feeds";
import type { Feed, User } from "../lib/db/schema";

export async function handlerAgg(): Promise<void> {
  const url = "https://www.wagslane.dev/index.xml";
  const api = new FeedAPI();
  const feed = await api.fetchFeed(url);
  console.log(JSON.stringify(feed, null, 2));
}

export async function handlerAddFeed(cmdName: string, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 2);
  const [name, url] = args;
  if (!name || !url) {
    throw new Error(`Usage: ${cmdName} <name> <url>`);
  }

  const config = readConfig();
  if (!config.currentUserName) {
    throw new Error("no user logged in; run `login <name>` first");
  }

  const user = await getUser(config.currentUserName);
  if (!user) {
    throw new Error("Account does not exist");
  }

  const feed = await createFeed({ name, url, userId: user.id });
  printFeed(feed, user);
}

function printFeed(feed: Feed, user: User): void {
  console.log({
    feed: {
      id: feed.id,
      name: feed.name,
      url: feed.url,
      created_at: feed.createdAt,
      user: user.name,
    },
  });
}
