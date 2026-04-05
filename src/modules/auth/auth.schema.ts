import { z } from "zod";

export const VerifyDomainBodySchema = z.object({
  domain: z.string().describe("The origin domain from window.location.host, e.g. 'localhost:3000'. Example: 'localhost:3000'"),
});

export const TenantSchema = z.object({
  companyId: z.string().describe("The public unique ID of the company/tenant"),
  companyName: z.string().describe("The display name of the tenant"),
  logo: z.string().nullable().describe("The URL of the company logo"),
  domain: z.string().describe("The verified domain registered in the system"),
});

export const VerifyDomainResponseSchema = z.object({
  token: z.string().describe("Signed JWT token to be used as Authorization: Bearer <token> in subsequent requests"),
  tenant: TenantSchema,
}).describe("Successful domain verification and token issuance. Example: { token: '...', tenant: { domain: 'localhost:3000', ... } }");

export const ErrorResponseSchema = z.object({
  error: z.string().describe("Error message details"),
}).describe("Standard error response");
