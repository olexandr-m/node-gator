import { createUser, getUser } from "../lib/db/queries/users";
import { setUser } from "../config";

export async function handlerLogin(cmdName: string, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 1);
  const username = args[0];

  const user = await getUser(username);
  if (!user) {
    throw new Error("Account does not exist");
  }

  setUser(username);
  console.log(`User set to ${username}`);
}

export async function handlerRegister(cmdName: string, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 1);
  const username = args[0];

  const user = await createUser(username);
  setUser(user.name);
  console.log(`User ${user.name} was created`);
}

function requireArgs(action: string, args: string[], count: number): void {
  if (args.length !== count) {
    throw new Error(`usage: ${action} requires ${count} argument(s)`);
  }
}
