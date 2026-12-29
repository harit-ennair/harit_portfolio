import { readFileSync } from "node:fs";
import { join } from "node:path";

/** The spoken text of a demo video, read from its caption file at build time. */
export function getTranscript(captions: string): string {
  return readFileSync(join(process.cwd(), "public", captions), "utf8")
    .split(/\r?\n/)
    .filter((line) => line && line !== "WEBVTT" && !line.includes("-->"))
    .join(" ");
}
