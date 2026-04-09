# Playwright Cucumber Automation Framework

A test automation framework that uses Playwright browser automation and Cucumber for writing tests in simple, readable format.

## What This Project Does

This framework automates testing of web applications and APIs using Behavior-Driven Development (BDD). Tests are written in a format called Gherkin that anyone can read - not just programmers. It handles both:
- **API Testing**: Testing backend services and APIs
- **UI Testing**: Testing web browser interactions

Built with TypeScript so the code is type-safe and catches errors early.

---

## Quick Start Guide

### 1. Install Requirements

First, make sure you have Node.js installed on your computer. Download it from [nodejs.org](https://nodejs.org/).

Then, open your terminal and run:

```bash
# Install all dependencies
npm install

# Download browser files needed by Playwright
npx playwright install
```

### 2. Set Up Your Environment (Optional)

Create a `.env` file in the project root folder if it doesn't exist:

```
BASE_URL=https://www.gametwist.com/
API_BASE_URL=https://petstore.swagger.io
HEADLESS=true
```

- `BASE_URL`: Where your web app is hosted
- `API_BASE_URL`: Where your API is hosted
- `HEADLESS=true`: Run browser tests without opening a browser window

### 3. Run Tests

```bash
# Run all tests
npm test

# Run only API tests
npx cucumber-js --require-module ts-node/register --require tests/**/*.ts --tags "@api"

# Run only UI tests
npx cucumber-js --require-module ts-node/register --require tests/**/*.ts --tags "@ui"

# Run specific test suite (like pet tests only)
npx cucumber-js --require-module ts-node/register --require tests/**/*.ts --tags "@pet"
```

### 4. Check Test Results

After running tests, check the reports:
- **HTML Report**: Open `reports/report.html` in your browser (pretty visuals)
- **JSON Report**: Open `reports/report.json` in a text editor (computer-readable format)

---

## What Gets Tested

### Pet API Tests

These tests verify that the Pet Store API works correctly:

✓ **Create a New Pet** - Can add a new pet to the database
✓ **Get Pet by ID** - Can retrieve a pet using its ID
✓ **Update Pet** - Can change pet information (like name)
✓ **Delete Pet** - Can remove a pet from the database
✓ **Invalid ID Handling** - Returns proper error (404) when ID doesn't exist

**Status Codes Verified:**
- `200`: Success (pet created, retrieved, or updated)
- `404`: Not found (when pet doesn't exist)

### Store/Order API Tests

These tests verify ordering functionality:

✓ **Place a New Order** - Can create a pet order
✓ **Get Order by ID** - Can retrieve an order
✓ **Delete Order** - Can cancel an order
✓ **Order Not Found** - Returns error (404) when order doesn't exist

**Status Codes Verified:**
- `200`: Order was created/found/deleted successfully
- `404`: Order wasn't found in the system

### UI Tests (Login)

Tests for user login workflow (currently set up but empty, ready for your tests):
- Login page element locations
- Login button functionality
- Error message handling

---

## How the Code is Organized

### Main Folders Explained

```
├── src/                          # Code that supports testing
│   ├── api/                      # Everything related to API testing
│   └── ui/                       # Everything related to website testing
│
├── tests/                        # Test files
│   ├── api/                      # API test scenarios
│   ├── ui/                       # Website test scenarios
│   ├── hooks/                    # Setup and cleanup for tests
│   ├── utils/                    # Helper functions
│   └── world/                    # Shared data between test steps
│
└── reports/                      # Test results get saved here
```

---

## File-by-File Breakdown

### Configuration Files (Root Level)

| File | Purpose |
|------|---------|
| `package.json` | Lists all the tools needed for this project |
| `tsconfig.json` | TypeScript compiler settings |
| `cucumber.js` | How Cucumber runs the tests (parallel mode, reporters, etc.) |
| `.env` | Your secret settings (API URLs, credentials) |

### API Testing Code (`src/api/`)

**clients/apiClient.ts**
- The main worker that sends HTTP requests
- Handles GET, POST, PUT, DELETE commands
- Records request/response information for debugging

**endpoints/pet.ts & store.ts**
- Contains the exact URLs for API calls
- Example: `/v2/pet/{petId}`, `/v2/store/order`

**models/** (apiResponse.model.ts, pet.model.ts, store.model.ts)
- Define what data looks like
- `pet.model.ts`: Defines structure of a pet (id, name, photoUrls, etc.)
- `store.model.ts`: Defines structure of an order
- `apiResponse.model.ts`: Wraps API responses in a standard format

**payloads/createNewPet.ts & createOrder.ts**
- Pre-made test data builders
- Instead of creating test data manually each time, these create it for you
- Saves time and keeps test data consistent

**services/petService.ts & storeService.ts**
- Higher-level functions that use apiClient
- `petService.ts`: Has methods like `createPet()`, `getPetById()`, `deletePet()`
- `storeService.ts`: Has methods like `placeOrder()`, `getOrderById()`

### UI Testing Code (`src/ui/`)

**pages/basePage.ts**
- Base class with common functions all pages share
- Methods like clicking buttons, filling forms, navigating to URLs
- Currently empty - ready for you to add methods

**pages/loginPage.ts**
- Specific to the login page
- Contains selectors for username field, password field, login button
- Methods like `login(username, password)`

### Test Scenarios (`tests/api/features/`)

**pet.feature & store.feature**
- Written in Gherkin language (looks like English, not code)
- Describes what the test does in steps

Example from pet.feature:
```
Given I create a new pet
Then response status should be 200
And response should contain valid pet data
```

This reads like: "Given I create a new pet, then I expect status 200 and valid data back"

### Test Implementation (`tests/api/step-definitions/`)

**pet.steps.ts & store.steps.ts**
- The code that actually runs those Gherkin steps
- When Cucumber reads "I create a new pet", it runs the code in pet.steps.ts
- Uses `Given`, `When`, `Then` decorators to match steps

### Test Infrastructure

**tests/hooks/hooks.ts**
- Runs setup code before each test (Before hook)
- Runs cleanup code after each test (After hook)
- Currently sets up API context for `@api` tagged tests

**tests/world/world.ts**
- Shared container for all test data
- Stores things like `petId`, `apiResponse`, services
- One copy per test scenario - data doesn't leak between tests

**tests/utils/env.ts**
- Reads your `.env` file
- Makes configuration available everywhere in tests

**tests/utils/stringUtils.ts**
- Helper functions (currently just `safeStringify()`)
- Safely converts objects to JSON strings for logging

### Reports

**reports/report.html**
- Pretty visual report of test results
- Shows which tests passed/failed
- Includes timing information
- Open in any browser

**reports/report.json**
- Machine-readable test results
- Used by CI/CD systems (GitHub Actions, Jenkins, etc.)
- Imported by other tools for dashboards

---

## Key Concepts Explained

### Tags

Tests are organized with tags (like `@api`, `@pet`, `@store`, `@ui`):
- Run only pet tests: `--tags "@pet"`
- Run only API tests: `--tags "@api"`
- Combine tags: `--tags "@api and @pet"`

### Parallel Execution

Tests run 2 at a time by default (set in cucumber.js). This makes testing faster.

### Auto-Retry

Failed tests automatically retry 2 times. Helps with flaky tests that sometimes fail randomly.

### Path Aliases

TypeScript is set up to use shortcuts:
- `@api/*` instead of `src/api/*`
- `@utils/*` instead of `tests/utils/*`
- `@world/*` instead of `tests/world/*`

Makes imports cleaner: `import { CustomWorld } from '@world/world'`

---

## Adding New Tests

### To Add an API Test:

1. Create feature file: `tests/api/features/mytest.feature`
2. Write Gherkin steps
3. Create step definitions: `tests/api/step-definitions/mytest.steps.ts`
4. Create service (if needed): `src/api/services/myService.ts`
5. Run: `npm test`

### To Add a UI Test:

1. Create feature file: `tests/ui/features/mytest.feature`
2. Create page object: `src/ui/pages/myPage.ts`
3. Create step definitions: `tests/ui/step-definitions/mytest.steps.ts`
4. Add hooks for browser setup (if needed)
5. Run: `npm test`

---

## Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| "Module not found" errors | Run `npm install` again |
| Playwright browsers missing | Run `npx playwright install` |
| Tests timeout | Check if app is actually running at the URL |
| 404 errors in API tests | Verify `API_BASE_URL` in `.env` file |
| Tests pass locally but fail in CI | Compare Node.js versions between local and CI |

---

## Tech Stack Used

- **TypeScript**: Language for type safety
- **Playwright**: Browser automation
- **Cucumber**: Test framework and BDD runner
- **Gherkin**: Language for writing readable tests
- **ts-node**: Runs TypeScript directly
- **dotenv**: Reads `.env` configuration files

---

## Tips for Writing Good Tests

1. **Keep tests simple**: One scenario = one thing to test
2. **Use meaningful step names**: "I login as admin" > "I click button"
3. **Reuse services**: Don't duplicate API calls - use petService, storeService
4. **Test data builders**: Use CreateNewPet instead of hardcoding test data
5. **Clear assertions**: Test what matters (status codes, key data, not UI nitpicks)

---

## Running Tests in Debug Mode

If you want to step through code while debugging:

1. Open VS Code
2. Go to Debug tab (left sidebar)
3. Select "Debug Cucumber Tests"
4. Click the play button or press F5
5. Tests will start and pause at breakpoints

Set breakpoints by clicking line numbers in your step definition files.

---

## Execution Result
<img width="1530" height="793" alt="image" src="https://github.com/user-attachments/assets/3b672bee-cc4f-492d-b048-b9d945d88ac1" />
<img width="1566" height="677" alt="image" src="https://github.com/user-attachments/assets/302222e3-b6e6-4f0c-a974-92ecb7b3bc33" />
<img width="806" height="462" alt="image" src="https://github.com/user-attachments/assets/cc71a6a7-316f-4896-89b9-8f73b9b2ee31" />




