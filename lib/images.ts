import fs from "node:fs";
import path from "node:path";

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"] as const;

export function getPublicImage(
  directory: "host" | "guests",
  slug: string,
): string | null {
  const publicDir = path.join(process.cwd(), "public", directory);

  for (const ext of IMAGE_EXTENSIONS) {
    const fileName = `${slug}${ext}`;
    const filePath = path.join(publicDir, fileName);
    if (fs.existsSync(filePath)) {
      return `/${directory}/${fileName}`;
    }
  }

  return null;
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
