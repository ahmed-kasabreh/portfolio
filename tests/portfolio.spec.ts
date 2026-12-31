
import { test, expect } from "@playwright/test";

// Test 1: Homepage
test("homepage loads successfully", async ({ page }) => {
  const response = await page.goto("/");

  expect(response?.status()).toBe(200);

  await expect(page).toHaveTitle(
    /Ahmed Adnan Al Kasabreh/
  );

  await expect(
    page.getByRole("heading", {
      name: "Building software that solves real problems.",
    })
  ).toBeVisible();

  await expect(
    page.getByRole("heading", {
      name: "Ahmed Adnan Al Kasabreh",
      exact: true,
    })
  ).toBeVisible();
});

// Test 2: Navigation
test("navigation links work", async ({ page }) => {
  await page.goto("/");

  const navigation = page.getByRole("navigation", {
    name: "Main navigation",
  });

  await navigation.getByRole("link", {
    name: "About",
    exact: true,
  }).click();

  await expect(page).toHaveURL(/#about$/);

  await navigation.getByRole("link", {
    name: "Projects",
    exact: true,
  }).click();

  await expect(page).toHaveURL(/#projects$/);

  await navigation.getByRole("link", {
    name: "Contact",
    exact: true,
  }).click();

  await expect(page).toHaveURL(/#contact$/);
});

// Test 3: CV integration
test("CV opens successfully", async ({ page }) => {
  await page.goto("/");

  const popupPromise = page.waitForEvent("popup");

  await page.getByRole("link", {
    name: "View CV",
    exact: true,
  }).click();

  const cvPage = await popupPromise;

  await expect(cvPage).toHaveURL(/\/cv\.html$/);

  await expect(
    cvPage.getByRole("heading", {
      name: "Ahmed Adnan Al Kasabreh",
      exact: true,
    })
  ).toBeVisible();

  await expect(
    cvPage.getByRole("heading", {
      name: "Education",
      exact: true,
    })
  ).toBeVisible();

  await expect(
    cvPage.getByRole("button", {
      name: "Download CV / Save as PDF",
    })
  ).toBeVisible();
});

// Test 4: Project cards
test("project cards are displayed", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      name: "ProofTwin",
      exact: true,
    })
  ).toBeVisible();

  await expect(
    page.getByRole("heading", {
      name: "Developer Portfolio",
      exact: true,
    })
  ).toBeVisible();

  await expect(
    page.getByRole("link", {
      name: "View Source Code",
    })
  ).toHaveAttribute(
    "href",
    "https://github.com/ahmed-kasabreh/portfolio"
  );
});

// Test 5: Mobile responsiveness
test("mobile layout has no horizontal overflow", async ({
  page,
}) => {
  for (const width of [320, 363, 390, 430]) {
    await page.setViewportSize({
      width,
      height: 844,
    });

    await page.goto("/");

    await page.evaluate(() => document.fonts.ready);

    const dimensions = await page.evaluate(() => ({
      pageWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));

    expect(
      dimensions.pageWidth,
      `Horizontal overflow at ${width}px`
    ).toBeLessThanOrEqual(dimensions.viewportWidth);

    await expect(
      page.getByRole("link", {
        name: "Explore Projects",
        exact: true,
      })
    ).toBeVisible();
  }
});

// Test 6: Social media preview
test("social media metadata and image are valid", async ({
  page,
  request,
}) => {
  await page.goto("/");

  await expect(
    page.locator('meta[property="og:title"]')
  ).toHaveAttribute(
    "content",
    /Ahmed Adnan Al Kasabreh/
  );

  await expect(
    page.locator('meta[property="og:description"]')
  ).toHaveAttribute("content", /software engineering/i);

  const imageTag = page.locator(
    'meta[property="og:image"]'
  ).first();

  await expect(imageTag).toHaveAttribute(
    "content",
    /opengraph-image/
  );

  await expect(
    page.locator('meta[name="twitter:card"]')
  ).toHaveAttribute("content", "summary_large_image");

  const imageUrl = await imageTag.getAttribute("content");

  if (!imageUrl) {
    throw new Error("Open Graph image URL is missing");
  }

  const parsedUrl = new URL(imageUrl, page.url());

  const response = await request.get(
    parsedUrl.pathname + parsedUrl.search
  );

  expect(response.status()).toBe(200);

  expect(response.headers()["content-type"]).toContain(
    "image/png"
  );

  const image = await response.body();

  expect(image.length).toBeGreaterThan(24);

  expect(
    image.subarray(0, 8).toString("hex")
  ).toBe("89504e470d0a1a0a");

  expect(image.readUInt32BE(16)).toBe(1200);
  expect(image.readUInt32BE(20)).toBe(630);
});

// Test 7: Contact information
test("contact and GitHub links are correct", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("link", {
      name: "GitHub Profile",
      exact: true,
    })
  ).toHaveAttribute(
    "href",
    "https://github.com/ahmed-kasabreh"
  );

  await expect(
    page.getByRole("link", {
      name: "ahmedkasabreh20@gmail.com",
      exact: true,
    })
  ).toHaveAttribute(
    "href",
    "mailto:ahmedkasabreh20@gmail.com"
  );
});

// Test 8: Runtime errors
test("homepage has no uncaught JavaScript errors", async ({
  page,
}) => {
  const errors: string[] = [];

  page.on("pageerror", (error) => {
    errors.push(error.message);
  });

  await page.goto("/", {
    waitUntil: "load",
  });

  await page.getByRole("link", {
    name: "Explore Projects",
    exact: true,
  }).click();

  await expect(page).toHaveURL(/#projects$/);

  await expect(
    page.getByRole("heading", {
      name: "Engineering Projects",
      exact: true,
    })
  ).toBeVisible();

  expect(errors).toEqual([]);
});
