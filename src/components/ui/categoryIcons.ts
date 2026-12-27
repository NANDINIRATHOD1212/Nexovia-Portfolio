import { Bot, Cloud, MonitorSmartphone, Workflow, type LucideIcon } from "lucide-react";
import type { CategoryId } from "@/content/services";

export const categoryIcons: Record<CategoryId, LucideIcon> = {
  ai: Bot,
  automation: Workflow,
  development: MonitorSmartphone,
  "business-technology": Cloud,
};
