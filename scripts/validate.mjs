import { chromium } from "playwright";
import { strict as assert } from "node:assert";
import { readFileSync, mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";

const data = JSON.parse(readFileSync("src/data.json", "utf8"));
assert.equal(data.months.length, 18);
assert.equal(data.months[9][1], 987765.37);
assert.equal(data.prf[0].total, 72529);
assert.equal(data.prf[0].fatal, 5210);
assert.equal(
  data.segments.reduce((sum, [, n]) => sum + n, 0),
  1000,
);
for (const slice of data.prf) {
  assert.equal(new Set(slice.rows.map(([uf]) => uf)).size, 27);
  assert.equal(
    slice.rows.reduce((s, [, n]) => s + n, 0),
    slice.total,
  );
  assert.equal(
    slice.rows.reduce((s, [, , n]) => s + n, 0),
    slice.fatal,
  );
  assert.ok(slice.rows.every(([, n, f]) => f >= 0 && f <= n && f / n <= 0.3));
}
for (const [uf, n, f] of data.prf[0].rows) {
  const parts = data.prf
    .slice(1)
    .map((s) => s.rows.find((row) => row[0] === uf));
  assert.equal(parts[0][1] + parts[1][1], n);
  assert.equal(parts[0][2] + parts[1][2], f);
}
const dir = "output/playwright";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || undefined,
});
try {
  for (const width of [320, 390, 768, 1024, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 930 },
      locale: "pt-BR",
      javaScriptEnabled: false,
    });
    await page.goto(pathToFileURL("dist/index.html").href);
    const screen = async () => {
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "Overflow at " + width,
      );
    };
    await screen();
    assert.equal(await page.locator("article").count(), 3);
    assert.equal(await page.locator("script").count(), 0);
    assert.ok(
      await page.evaluate(() =>
        Array.from(document.links).every(
          (a) =>
            !a.hash ||
            a.protocol !== "file:" ||
            document.getElementById(a.hash.slice(1)),
        ),
      ),
    );
    assert.equal(await page.locator(".column strong:visible").count(), 1);
    await page.screenshot({ path: dir + "/" + width + ".png", fullPage: true });
    if (width === 1440) {
      await page.screenshot({
        path: dir + "/hero.png",
        clip: {
          x: 0,
          y: 0,
          width,
          height: Math.ceil(
            (await page.locator(".hero").boundingBox()).y +
              (await page.locator(".hero").boundingBox()).height,
          ),
        },
      });
    }
    await page.locator(".column").first().click();
    assert.match(
      await page.locator(".column strong:visible").innerText(),
      /234\.223,40/,
    );
    await page.keyboard.press("ArrowRight");
    assert.match(
      await page.locator(".column strong:visible").innerText(),
      /359\.198,85/,
    );
    await page.getByText("Junção direta", { exact: true }).click();
    assert.match(await page.locator(".number:visible").innerText(), /500/);
    await page.getByText("Jan–jun", { exact: true }).click();
    assert.match(await page.locator(".ranking:visible").innerText(), /34\.779/);
    await page.getByText("Jul–dez", { exact: true }).click();
    assert.match(await page.locator(".ranking:visible").innerText(), /37\.750/);
    await page.locator("summary").nth(1).click();
    assert.match(await page.locator("details[open]").innerText(), /retenção/);
    await screen();
    console.log(width, "px · navegação, controles e layout aprovados");
    await page.goto(pathToFileURL("dist/pedro-netto.html").href);
    await screen();
    assert.equal(await page.locator("script").count(), 0);
    assert.ok(
      (
        await page.getByText("Currículo em PDF").getAttribute("href")
      ).startsWith("https://github.com/"),
    );
    assert.equal(await page.locator(".column strong:visible").count(), 1);
    await page.close();
  }
} finally {
  await browser.close();
}
