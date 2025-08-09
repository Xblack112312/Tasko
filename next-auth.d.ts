import { JWT } from "next-auth/jwt";
import { AdapterUser } from "next-auth/adapters";

async function jwt({ token, user }: { token: JWT; user?: AdapterUser | any }) {
  if (user) {
    // Only add _id if it's a credentials user (i.e., has _id)
    token.id = user.id
    token.name = user.name;
    token.email = user.email;
  }
  return token;
}
