import { db } from "..";
import { eq } from "drizzle-orm";
import { feeds, type Feed, type NewFeed } from "../schema";

export async function createFeed(feed: NewFeed): Promise<Feed> {
  const [result] = await db.insert(feeds).values(feed).returning();
  if (!result) {
    throw new Error(`failed to create feed: ${feed.name}`);
  }
  return result;
}

export async function getFeeds(): Promise<Feed[]> {
  return await db.select().from(feeds);
}

export async function getFeedByUrl(url: string): Promise<Feed | undefined> {
  const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
  return result;
}
