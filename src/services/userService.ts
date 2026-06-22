import { prisma } from "./db";
import { sendEmail } from "./notificationService";

// Registers a new account. A user must have a unique email.
export async function registerAccount(email: string, name?: string) {
  if (!email.includes("@")) {
    throw new Error("A valid email is required to register.");
  }
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new Error("An account with this email already exists.");
  }
  const user = await prisma.user.create({ data: { email, name } });
  await sendEmail(email, "Welcome", "Your account is ready.");
  return user;
}

export async function findUser(id: string) {
  return prisma.user.findUnique({ where: { id } });
}
