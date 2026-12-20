export function requireArgs(action: string, args: string[], count: number): void {
  if (args.length !== count) {
    throw new Error(`usage: ${action} requires ${count} argument(s)`);
  }
}
