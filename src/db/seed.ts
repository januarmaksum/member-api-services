import { db } from "./index.js";
import { tenants, pages } from "./schema.js";
import testSample from "./sample.json" with { type: "json" };
import * as dotenv from "dotenv";

dotenv.config();

const RUN_SEED = async () => {
  try {
    console.log("Seeding database...");

    // Insert mock tenant
    const [tenant] = await db.insert(tenants).values({
      companyId: "PWS-001",
      companyName: "PWS Member Default",
      logo: "https://pws.id/assets/logo-dark.png",
      domain: "localhost:3000",
    }).returning();
    
    console.log("Created Tenant:", tenant.domain);

    // Insert mock pages for this tenant
    const pagesToInsert = [
      {
        tenantId: tenant.id,
        slug: "home",
        config: testSample // using sample.json for home
      },
      {
        tenantId: tenant.id,
        slug: "about",
        config: {
          templateId: "TemplateA",
          slots: [
            { slotId: "content", components: [{ id: "c1", type: "TestBlock", props: { text: "About Us" } }]}
          ]
        }
      },
      {
        tenantId: tenant.id,
        slug: "contact",
        config: {
          templateId: "TemplateA",
          slots: [
            { slotId: "content", components: [{ id: "form", type: "TestBlock", props: { text: "Contact Form Placeholder" } }]}
          ]
        }
      }
    ];

    await db.insert(pages).values(pagesToInsert);
    console.log("Created pages: home, about, contact.");
    
    console.log("Seeding done.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

RUN_SEED();
