import type { ImageMetadata } from "astro";

/**
 * Gallery photos are plain files in src/assets/gallery/<category>/.
 * The folder name is the category id (see src/content/categories.yaml) and
 * the file name, without extension, becomes the caption.
 * Files are sorted by name, so prefix them with numbers to control order.
 */
const files = import.meta.glob<ImageMetadata>(
	"/src/assets/gallery/*/*.{jpg,jpeg,png,webp,avif}",
	{ eager: true, import: "default" },
);

export interface GalleryPhoto {
	image: ImageMetadata;
	category: string;
	caption: string;
}

export const photos: GalleryPhoto[] = Object.entries(files)
	.sort(([a], [b]) => a.localeCompare(b, "pl", { numeric: true }))
	.map(([path, image]) => {
		const [category, filename] = path.split("/").slice(-2);
		const caption = filename
			.replace(/\.[^.]+$/, "")
			.replace(/^\d+[-_ ]*/, "")
			.replace(/[-_]+/g, " ")
			.trim();
		return { image, category, caption };
	});
