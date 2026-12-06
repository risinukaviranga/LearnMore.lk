const chrome = require("selenium-webdriver/chrome");
const {
  Given,
  When,
  Then,
  Before,
  After,
  setDefaultTimeout
} = require("@cucumber/cucumber");

const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

// Allow enough time for Chrome and application operations.
setDefaultTimeout(30000);

let driver;

Before(async function () {
  const options = new chrome.Options();

  // Run Chrome without a visible window in GitHub Actions.
  if (process.env.CI) {
    options.addArguments(
      "--headless=new",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--window-size=1920,1080"
    );
  }

  driver = await new Builder()
    .forBrowser("chrome")
    .setChromeOptions(options)
    .build();

  await driver.manage().window().maximize();
});

After(async function () {
  if (driver) {
    await driver.quit();
  }
});

// Open the application.
Given("the LearnMore.lk application is running", async function () {
  await driver.get("http://localhost:3000");

  await driver.wait(async () => {
    return await driver.executeScript(
      "return document.readyState"
    ) === "complete";
  }, 10000);
});

// Open login page.
Given("I am on the login page", async function () {
  await driver.get("http://localhost:3000/login");

  await driver.wait(
    until.elementLocated(By.name("email")),
    10000
  );
});

// Enter email.
When("I enter email {string}", async function (email) {
  await driver.findElement(By.name("email")).sendKeys(email);
});

// Enter password.
When("I enter password {string}", async function (password) {
  await driver.findElement(By.name("password")).sendKeys(password);
});

// Click login.
When("I click the login button", async function () {
  await driver.findElement(
    By.css('button[type="submit"]')
  ).click();
});

// Leave fields empty.
When("I leave the email and password fields empty", async function () {
  // Both fields remain empty.
});

// Verify successful login.
Then("I should be logged in successfully", async function () {
  await driver.wait(async () => {
    const url = await driver.getCurrentUrl();
    return url.includes("/dashboard");
  }, 15000);

  const heading = await driver.findElement(
    By.xpath("//h1[normalize-space()='Dashboard']")
  );

  assert.strictEqual(await heading.getText(), "Dashboard");
});

// Verify dashboard redirection.
Then("I should be redirected to my dashboard", async function () {
  const currentUrl = await driver.getCurrentUrl();

  assert.ok(
    currentUrl.includes("/dashboard"),
    "User was not redirected to the dashboard"
  );
});

// Verify invalid login message.
Then("I should see a login error", async function () {
  const error = await driver.wait(
    until.elementLocated(
      By.xpath("//*[contains(text(), 'Incorrect email or password.')]")
    ),
    10000
  );

  assert.ok(await error.isDisplayed());
});

// Verify user remains on login page.
Then("I should remain on the login page", async function () {
  const currentUrl = await driver.getCurrentUrl();

  assert.ok(
    currentUrl.includes("/login"),
    "User should remain on the login page"
  );
});

// Verify required field validation.
Then("the required field validation should be displayed", async function () {
  const email = await driver.findElement(By.name("email"));
  const password = await driver.findElement(By.name("password"));

  const emailValid = await email.getAttribute("required");
  const passwordValid = await password.getAttribute("required");

  assert.notStrictEqual(emailValid, null);
  assert.notStrictEqual(passwordValid, null);

  const emailIsValid = await email.getAttribute("value");

  assert.strictEqual(emailIsValid, "");
  assert.strictEqual(
    await email.getAttribute("type"),
    "email"
  );
});

// Verify user is not logged in.
Then("I should not be logged in", async function () {
  const currentUrl = await driver.getCurrentUrl();

  assert.ok(
    !currentUrl.includes("/dashboard"),
    "User should not access the dashboard"
  );
});
