import { registerAccount, findUser } from "../services/userService";

export const UserQuery = {
  user: (_: unknown, args: { id: string }) => findUser(args.id),
};

export const UserMutation = {
  registerUser: (_: unknown, args: { email: string; name?: string }) => registerAccount(args.email, args.name),
};
