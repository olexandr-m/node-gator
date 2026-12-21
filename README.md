# Gator

Gator is a CLI RSS feed aggregator built with TypeScript, Node.js, PostgreSQL, and Drizzle ORM. It allows multiple users to subscribe to RSS feeds, fetch new posts in the background, and browse recent articles from the terminal.

## Requirements

- Node.js (v18+)
- PostgreSQL (v14+)

## Setup

1. Clone the repository and install dependencies:

```bash
git clone https://github.com<your-username>/<your-repo-name>.git
cd <your-repo-name>
npm install
```

2. Create a `.gatorconfig.json` file in your home directory (`~/.gatorconfig.json`) with your PostgreSQL connection string:

```json
{
  "db_url": "postgres://username:password@localhost:5432/gator?sslmode=disable"
}
```

3. Make sure your PostgreSQL database is created, then run the migrations:

```bash
npx drizzle-kit migrate
```

## Usage

Run commands with `npm run start <command> [args]`.

### Users

- `npm run start register <username>` - Create a new user and log in
- `npm run start login <username>` - Switch to an existing user
- `npm run start users` - List all users

### Feeds

- `npm run start addfeed "<name>" "<url>"` - Add a feed and follow it
- `npm run start feeds` - List all feeds
- `npm run start follow "<url>"` - Follow an existing feed
- `npm run start unfollow "<url>"` - Unfollow a feed
- `npm run start following` - List feeds the current user follows

### Aggregating and Browsing

- `npm run start agg <interval>` - Fetch feeds on a loop (e.g., `10s`, `1m`, `1h`). Press `Ctrl+C` to stop.
- `npm run start browse [limit]` - View recent posts from followed feeds (defaults to 2).
