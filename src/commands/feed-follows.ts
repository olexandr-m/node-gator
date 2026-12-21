import { requireArgs } from "./utils";
import { getFeedByUrl } from "../lib/db/queries/feeds";
import { createFeedFollow, getFeedFollowsForUser, deleteFeedFollow } from "../lib/db/queries/feed-follows";
import type { User } from "../lib/db/schema";

export async function handlerFollow(cmdName: string, user: User, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 1);

  const url = args[0];
  const feed = await getFeedByUrl(url);
  if (!feed) {
    throw new Error(`Feed not found for URL: ${url}`);
  }

  const follow = await createFeedFollow(user.id, feed.id);
  console.log(`* Feed: ${follow.feedName}`);
  console.log(`* User: ${follow.userName}`);
}

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 0);

  const follows = await getFeedFollowsForUser(user.id);
  if (follows.length === 0) {
    console.log("Not following any feeds.");
    return;
  }

  for (const follow of follows) {
    console.log(`* ${follow.feedName}`);
  }
}

export async function handlerUnFollow(cmdName: string, user: User, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 1);

  const url = args[0];
  const feed = await getFeedByUrl(url);
  if (!feed) {
    throw new Error(`Feed not found for URL: ${url}`);
  }

  await deleteFeedFollow(user.id, feed.id);

  console.log(`Feed ${feed.name} was unfollowed`);
}
