import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../dist/client/", import.meta.url);

async function readRoute(route) {
  return readFile(new URL(`${route}/index.html`, outputRoot), "utf8");
}

test("exports short neutral survey routes", async () => {
  const [communications, medical] = await Promise.all([
    readFile(new URL("index.html", outputRoot), "utf8"),
    readRoute("med"),
  ]);

  assert.match(communications, /Название компании/);
  assert.match(communications, /Обязательное поле/);
  assert.match(communications, /клиентскими коммуникациями/);
  assert.match(medical, /Название клиники или медицинской организации/);
  assert.match(medical, /процесса медицинского приёма/);
  assert.doesNotMatch(communications, /персональные контакты/);
  assert.doesNotMatch(communications, /единственное поле со свободным ответом/i);
  assert.doesNotMatch(communications, /Конфиденциальная диагностика/);
  assert.doesNotMatch(communications, /Проверьте, что ответили/);
});

test("uses root GitHub Pages asset paths", async () => {
  const communications = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(communications, /\/_next\/static\//);
  assert.doesNotMatch(communications, /\/form\/_next\//);
});
