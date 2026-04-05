import { db } from "../../db/index.js";
import { tenants } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export const getTenantByDomain = async (domain: string) => {
  const [tenant] = await db
    .select()
    .from(tenants)
    .where(eq(tenants.domain, domain))
    .limit(1);
    
  return tenant;
};
