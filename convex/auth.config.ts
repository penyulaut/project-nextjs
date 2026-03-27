import { AuthConfig } from "convex/server";

const clerkIssuer = process.env.CLERK_JWT_ISSUER_DOMAIN;

if (!clerkIssuer) {
  throw new Error(
    "Missing CLERK_JWT_ISSUER_DOMAIN environment variable.\n" +
      "Set CLERK_JWT_ISSUER_DOMAIN in your .env.local to your Clerk JWT issuer domain (see https://docs.convex.dev/auth/clerk).",
  );
}

export default {
  providers: [
    {
      domain: clerkIssuer,
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
