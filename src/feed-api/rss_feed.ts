import { XMLParser } from "fast-xml-parser";
import { RSSFeed, RSSItem } from "./types";

export class FeedAPI {
  async fetchFeed(feedURL: string): Promise<RSSFeed> {
    const response = await fetch(feedURL, {
      headers: { "User-Agent": "gator" },
    });
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }

    const rawText = await response.text();
    const parser = new XMLParser({ processEntities: false });
    const channel = parser.parse(rawText).rss?.channel;

    this.validateChannel(channel);

    return {
      channel: {
        title: channel.title,
        link: channel.link,
        description: channel.description,
        item: this.extractItems(channel),
      },
    };
  }

  private validateChannel(channel: any): void {
    if (!channel) {
      throw new Error("Invalid RSS feed: missing channel element");
    }

    if (!channel.title || !channel.link || !channel.description) {
      throw new Error("Invalid RSS feed: channel is missing title, link, or description");
    }
  }

  private extractItems(channel: any): RSSItem[] {
    let items = [];

    if (channel.item) {
      items = Array.isArray(channel.item) ? channel.item : [channel.item];
    }

    const rssItems: RSSItem[] = [];

    for (const item of items) {
      if (item.title && item.link && item.description && item.pubDate) {
        rssItems.push({
          title: item.title,
          link: item.link,
          description: item.description,
          pubDate: item.pubDate,
        });
      }
    }

    return rssItems;
  }
}
