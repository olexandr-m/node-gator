import { getPostsForUser } from "../lib/db/queries/posts";
import { type User } from "../lib/db/schema";

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]) {
  let limit = 2;

  if (args.length > 0) {
    const parsedLimit = parseInt(args[0], 10);
    if (Number.isNaN(parsedLimit) || parsedLimit <= 0) {
      throw new Error(`usage: ${cmdName} [limit]`);
    }
    limit = parsedLimit;
  }

  const userPosts = await getPostsForUser(user.id, limit);

  if (userPosts.length === 0) {
    console.log("No posts found. Follow some feeds and run 'agg' first!");
    return;
  }

  console.log(`Found ${userPosts.length} posts for ${user.name}:\n`);
  for (const post of userPosts) {
    console.log(`--- ${post.title} ---`);
    console.log(`Feed: ${post.feedName}`);
    console.log(`Published: ${post.publishedAt ? post.publishedAt.toLocaleString() : "Unknown"}`);
    console.log(`URL: ${post.url}`);
    if (post.description) {
      console.log(`Description: ${post.description.slice(0, 150)}...`);
    }
    console.log();
  }
}
