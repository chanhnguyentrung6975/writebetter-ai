import { copyFile, mkdir } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const source = dirname(fileURLToPath(import.meta.resolve("dictionary-en")))
const destination = new URL("../public/english-dictionary/", import.meta.url)
await mkdir(destination, { recursive: true })
for (const filename of ["index.aff", "index.dic", "license"]) {
  await copyFile(join(source, filename), new URL(filename, destination))
}
