
# **Simple** E2E test suite with Cypress

[![cypress-example](https://img.shields.io/endpoint?url=https://dashboard.cypress.io/badge/detailed/urshkd&style=flat&logo=cypress)](https://cloud.cypress.io/projects/urshkd/runs) :point_left: click here to see test results on Cypress dashboard

> **application under test:** https://demo.realworld.show/
>
> **API:** https://api.realworld.show/api

:woman_student: :man_student: Want to master Cypress test automation? Our hands-on training at **[BigByte Academy](https://bigbyte.academy)** will guide you step-by-step through the process of writing robust tests and help you gain the confidence to tackle any automation project.

## :goal_net: Goals

- keep it simple - no unnecessary 'custom' abstractions/functions/utils/helpers (use what Cypress provides)
- tests are easily readable
- project is easily understandable even to people without previous JS or Cypress knowledge
- [use shortcuts](https://docs.cypress.io/api/cypress-api/custom-commands#Skip-your-UI-as-much-as-possible) to avoid repeating/testing the same UI actions over and over again
- keep tests independent from each other

![image](https://user-images.githubusercontent.com/48861601/110022516-af6f2400-7d34-11eb-8b13-f21789331cb3.png)

## :gear: Setup

Prerequisites:
- Node.js 22 (22.13.0 or newer within the 22.x release line)
- npm
- Google Chrome (if running tests in Chrome)

1. `git clone https://github.com/helenanull/cypress-example.git`
2. cd to `cypress-example` folder and run `npm ci`

## :heavy_check_mark: Run tests

- Cypress test runner (cypress __open__):
    - **`npm run cy:open:web`** - desktop view
    - **`npm run cy:open:mob`** - mobile view

- Cypress __headless mode__ (cypress run):
    - **`npm run cy:run:web`** - desktop view
    - **`npm run cy:run:mob`** - mobile view

- ESLint:
    - `npm run lint` - check for linting errors
    - `npm run lint:fix` - automatically fix linting errors where possible

## :bulb: Information

:information_source: _You don't need CircleCI or a Cypress Cloud account to run tests locally. The `.circleci` folder contains configuration for CI to run tests automatically on every push and once a week on the main branch._

#### :test_tube: Tests

:file_folder: Tests are located in `cypress/e2e` folder

:file_folder: Custom commands are located in `cypress/support` folder (`.cmd.js` suffix)

:file_folder: Selectors (CSS selectors) are located in `cypress/selectors` folder - __not__ using page object model (POM) design pattern but keeping selectors (only selectors) separately [Read more](#grey_question-qa)

:file_folder: Fixtures (mocked API responses) are located in `cypress/fixtures` folder

#### :hammer_and_wrench: Configuration

Config files:

1. `cypress.config.js` - Main config file where default behavior of Cypress can be modified. [More info](https://docs.cypress.io/app/references/configuration)
2. `eslint.config.mjs` - ESLint configuration to keep the code consistent and follow Cypress best practices.
3. `.circleci/config.yml` - CI configuration for running ESLint and Cypress tests.

This test suite is supporting multiple viewports (mobile and desktop).

One solution is to use [cy.viewport()](https://docs.cypress.io/api/commands/viewport) command inside the test to change the viewports, but if we want to run the whole test suite with a different viewport, we can set it before launching tests.

In `cypress.config.js` we have a `device` parameter and in `setupNodeEvents` we decide viewport width and height based on that device value.

- `web` - 1266 x 768
- `mob` - 360 x 780

This allows us to run the same tests on different viewports without having to duplicate tests or change the viewport inside each test.

Keep in mind that running tests on a mobile viewport is not the same as testing on a real mobile device.

#### :key: Authentication and test data

Instead of registering a new user and logging in from UI before each test, we use `cy.register()` custom command.

This command:
- creates a new user via API
- gets the authentication token from API response
- sets the token in local storage before loading the application
- returns the generated username and email so we can use them in our tests

If we only want to create a user without logging in (for example, in login test), we can use `cy.register(false)`.

Same approach is used for creating articles. Instead of creating an article from UI every time we want to test editing, deleting or commenting on an article, we can use `cy.createArticle()`.

#### :electric_plug: API and mocking

In some tests we use `cy.request()` to create test data and set up preconditions.

We also use `cy.intercept()` to:
- wait for specific API requests instead of using hardcoded waiting times
- verify API request and response data
- mock API responses when we want to test specific scenarios

#### :arrows_counterclockwise: Continuous Integration (CI)

This project uses CircleCI and Cypress Cloud.

- ESLint runs before Cypress tests
- if ESLint fails, Cypress tests will not start
- tests are running in Chrome headless mode
- tests are running in parallel (2 machines)
- test results are recorded in Cypress Cloud
- tests are running automatically on every push and once a week on the main branch

#### :diamond_shape_with_a_dot_inside: IDE setup and recommended extensions

- [VS Code](https://code.visualstudio.com/download) with following extensions:
    - [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) - to keep your code tidy
    - [Add Only](https://marketplace.visualstudio.com/items?itemName=ub1que.add-only) - enables to add/remove `.only` with one click
    - [Mocha snippets](https://marketplace.visualstudio.com/items?itemName=spoonscen.es6-mocha-snippets)

## :grey_question: Q&A

1. Why keep selectors separately (not hard-coded to tests)
    - **tests are much more readable** - CSS selectors are by design hard to read - even if we add data-test attributes. We might need a 2nd child or want to verify that a selector is a child of another element, like `.class2 > ul:nth-child(2)`.
    - in large projects, we might need to re-use the same selectors. Example: in login test, we want to verify that login was successful and for that, we check the navigation links in header. But the same links are also used in header test.
    - selector and test logic is separated - when selector is updated, we just need to update 1 selector file and not multiple tests.
    - we don't need to create a separate function for each UI action when Cypress already provides commands like `cy.get()`, `.click()` and `.type()`.

2. Is it still E2E test if we use APIs instead of UI?
    - functionality that we want to cover from UI should be tested from UI **once**. There is no reason to repeat the same UI actions over and over again in each test. [Edit article example](cypress/e2e/article.cy.js). We need to be careful not to leave 'gaps' though - tests are faster, more stable and independent with this approach, **test suite is still E2E**.

      Example: Application/website has a bug where login button is not working - this means that settings (and other tests) would still pass since we log in programmatically but login test would fail, because we actually click on the button like users do.

3. Why not use Page Object Model (POM)?
    - Cypress already provides commands that are easily readable and understandable. There is no need to wrap every Cypress command into another function.
    - keeping selectors separately gives us the possibility to re-use selectors without hiding test logic behind multiple layers of functions.
    - custom commands are useful when we need to re-use a set of actions (for example, creating a user via API), but not every `.click()` or `.type()` needs its own function.

## :link: Links

1. https://www.youtube.com/watch?v=5XQOK0v_YRE&ab_channel=OKG%21
2. https://docs.cypress.io/app/core-concepts/best-practices
3. https://docs.cypress.io/api/cypress-api/custom-commands#Best-Practices
4. https://docs.cypress.io/app/core-concepts/retry-ability
5. https://docs.cypress.io/api/commands/intercept
