import { eq } from "drizzle-orm";
import { db } from "..";
import { users, type User } from "../schema";

export async function createUser(name: string): Promise<User> {
  const [result] = await db.insert(users).values({ name: name }).returning();
  return result;
}

export async function getUser(name: string): Promise<User> {
  const [result] = await db.select().from(users).where(eq(users.name, name));
  return result ?? undefined;
}

export async function getUsers(): Promise<User[]> {
  return await db.select().from(users);
}

export async function getUserById(id: string): Promise<User> {
  const [result] = await db.select().from(users).where(eq(users.id, id));
  return result ?? undefined;
}

export async function deleteAllUsers(): Promise<void> {
  await db.delete(users);
}
