import fs from "fs";
import path from "path";

export function loadTextFile(filePath: string) {
  const content = fs.readFileSync(filePath, "utf-8");

  return {
    fileName: path.basename(filePath),
    content,
  };
}