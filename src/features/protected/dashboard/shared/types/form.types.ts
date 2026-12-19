export type FileItem = { name: string; file?: File };

/** url is empty when the image only exists as a name (no preview yet). */
export type ImageItem = FileItem & { id: string; url: string };
