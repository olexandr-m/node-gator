import { FeedAPI } from "../feed-api/rss_feed";
import { readConfig } from "../config";
import { requireArgs } from "./utils";
import { getUser, getUserById } from "../lib/db/queries/users";
import { createFeed, getFeeds } from "../lib/db/queries/feeds";
import { createFeedFollow } from "../lib/db/queries/feed-follows";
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
  await createFeedFollow(user.id, feed.id);
  printFeed(feed, user);
}

export async function handlerFeeds(cmdName: string, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 0);

  const feeds = await getFeeds();
  if (feeds.length === 0) {
    console.log("There is no feeds yet.");
    return;
  }

  for (const feed of feeds) {
    const user = await getUserById(feed.userId);
    printFeed(feed, user);
  }
}

function printFeed(feed: Feed, user: User) {
  console.log(`* ID:            ${feed.id}`);
  console.log(`* Created:       ${feed.createdAt}`);
  console.log(`* Updated:       ${feed.updatedAt}`);
  console.log(`* name:          ${feed.name}`);
  console.log(`* URL:           ${feed.url}`);
  console.log(`* User:          ${user?.name}`);
}
