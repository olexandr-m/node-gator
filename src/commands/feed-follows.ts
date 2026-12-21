import { requireArgs } from "./utils";
import { getFeedByUrl } from "../lib/db/queries/feeds";
import { createFeedFollow, getFeedFollowsForUser } from "../lib/db/queries/feed-follows";
import { readConfig } from "../config";
import { getUser } from "../lib/db/queries/users";
import type { User } from "../lib/db/schema";

export async function handlerFollow(cmdName: string, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 1);

  const url = args[0];
  const feed = await getFeedByUrl(url);
  if (!feed) {
    throw new Error(`Feed not found for URL: ${url}`);
  }

  const config = readConfig();
  if (!config.currentUserName) {
    throw new Error("no user logged in; run `login <name>` first");
  }

  const user = await getUser(config.currentUserName);
  if (!user) {
    throw new Error("Account does not exist");
  }

  const follow = await createFeedFollow(user.id, feed.id);
  console.log(`* Feed: ${follow.feedName}`);
  console.log(`* User: ${follow.userName}`);
}

export async function handlerFollowing(cmdName: string, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 0);

  const config = readConfig();
  if (!config.currentUserName) {
    throw new Error("no user logged in; run `login <name>` first");
  }

  const user = await getUser(config.currentUserName);
  if (!user) {
    throw new Error("Account does not exist");
  }

  const follows = await getFeedFollowsForUser(user.id);
  if (follows.length === 0) {
    console.log("Not following any feeds.");
    return;
  }

  for (const follow of follows) {
    console.log(`* ${follow.feedName}`);
  }
}
