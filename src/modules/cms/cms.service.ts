import { db } from "../../db/index.js";
import { pages } from "../../db/schema.js";
import { eq, and } from "drizzle-orm";

export const getPageConfig = async (tenantId: number, slug: string) => {
  const [page] = await db
    .select()
    .from(pages)
    .where(and(eq(pages.tenantId, tenantId), eq(pages.slug, slug)))
    .limit(1);
    
  return page;
};
