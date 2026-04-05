import { z } from "zod";

// Basic component schema without z.lazy to avoid serialization crashes in Swagger UI
export const ComponentConfigSchema = z.object({
  id: z.string().describe("Unique identifier (e.g., 'logo-1')"),
  type: z.string().describe("Component type (e.g., 'TestBlock', 'SlideBanner')"),
  props: z.record(z.string(), z.any()).describe("JSON properties for the component"),
  children: z.array(z.any()).optional().describe("Optional nested child components"),
}).describe("Configuration for a single UI component");

export const SlotConfigSchema = z.object({
  slotId: z.string().describe("Slot identifier (e.g., 'header', 'content', 'sidebar', 'footer')"),
  components: z.array(ComponentConfigSchema).describe("List of components in this slot"),
}).describe("Configuration for a specific template slot");

export const PageConfigSchema = z.object({
  templateId: z.string().describe("Template layout ID (e.g., 'TemplateA')"),
  slots: z.array(SlotConfigSchema).describe("Map of components per slot"),
  meta: z.object({
    title: z.string().optional().describe("SEO Page Title"),
    theme: z.string().optional().describe("Theme identifier"),
  }).optional(),
}).describe("The full page configuration sent to the frontend for rendering. Example: { templateId: 'TemplateA', slots: [...] }");
