import { defineRouting } from "next-intl/routing";

// Italian joins when its translation exists: add "it" here and messages/it.json.
export const routing = defineRouting({ locales: ["en", "ar"], defaultLocale: "en" });
