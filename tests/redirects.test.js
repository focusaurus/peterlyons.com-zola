import fs from "node:fs";
import test from "node:test";
import { request, testRedirects } from "./utils.js";

function setup() {
  const redirects = fs.readFileSync(
    `static/_redirects`,
    "utf-8"
  );
  console.log("setup running");
  redirects.split("\n").forEach(line => {
    if (!line.trim() || line.startsWith("#")) {
      return;
    }
    const [from, to] = line.split(/\s/);
    test(`RSS redirect ${from} to ${to}`, async () => {
      const req = await request();
      await req
        .get(from)
        .expect(301)
        .expect("location", to);
    });
  });
}
console.log("redirects", testRedirects);
if (testRedirects) {
  setup();
}
