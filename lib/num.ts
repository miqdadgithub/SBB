/** Western digits in English, Arabic-Indic digits (٢٬٤٨٠) in Arabic: Intl defaults "ar" to Western. */
export const num = (locale: string, n: number, options?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(locale, { ...options, ...(locale === "ar" && { numberingSystem: "arab" }) }).format(n);
