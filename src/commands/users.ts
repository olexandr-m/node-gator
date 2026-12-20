import { createUser, getUser, deleteAllUsers, getUsers } from "../lib/db/queries/users";
import { setUser, readConfig } from "../config";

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

export async function handlerUsers(cmdName: string, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 0);

  const config = readConfig();
  const currentUserName = config.currentUserName;
  const allUsers = await getUsers();

  for (const user of allUsers) {
    console.log(`* ${user.name === currentUserName ? `${user.name} (current)` : user.name}`);
  }
}

export async function handlerReset(cmdName: string, ...args: string[]): Promise<void> {
  requireArgs(cmdName, args, 0);

  await deleteAllUsers();
  setUser("");
  console.log(`All users have been deleted`);
}

function requireArgs(action: string, args: string[], count: number): void {
  if (args.length !== count) {
    throw new Error(`usage: ${action} requires ${count} argument(s)`);
  }
}
