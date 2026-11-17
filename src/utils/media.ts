import type { AstroGlobal } from "astro";

type FileValue =
	| {
			src?: string;
			url?: string;
			provider?: string;
			meta?: Record<string, unknown>;
	  }
	| null
	| undefined;

/** Resolve a public URL for an EmDash `file` field (media library or external). */
export function fileUrl(Astro: AstroGlobal, file: FileValue): string | undefined {
	if (!file) return undefined;
	const storageKey = typeof file.meta?.storageKey === "string" ? file.meta.storageKey : undefined;
	if (storageKey) return Astro.locals.emdash?.getPublicMediaUrl?.(storageKey);
	if (file.provider === "external") return file.src;
	return file.url;
}
