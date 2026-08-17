import { mkdir, rename } from "node:fs/promises";
import path from "node:path";

const outputRoot = path.resolve("dist/client");
const routes = ["med", "client-communications", "medical-workflow"];

for (const route of routes) {
  const routeDirectory = path.join(outputRoot, route);
  await mkdir(routeDirectory, { recursive: true });
  await rename(
    path.join(outputRoot, `${route}.html`),
    path.join(routeDirectory, "index.html"),
  );
}
