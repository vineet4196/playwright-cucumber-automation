## Commands for first time setup

**1. Create package.json with default values**

`npm init -y`

**2. Execute below commands to install required package for setup framework**

`npm install -D @playwright/test typescript ts-node @cucumber/cucumber allure-commandline allure-cucumberjs  @types/node`

**3. Install dotenv dependency required for storing senstive information**

`npm install dotenv`

**4. Initialize playwright**

`npx playwright install`

**5. Create Typescript config**

`npx tsc --init`

**6. Replace content of tsconfig.json with below json**

```
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],

    "rootDir": "./src",
    "outDir": "./dist",

    "strict": true,

    "esModuleInterop": true,
    "resolveJsonModule": true,

    "types": ["node"],

    "baseUrl": "./",
    "paths": {
      "@pages/*": ["src/pages/*"],
      "@api/*": ["src/api/*"],
      "@utils/*": ["src/utils/*"],
      "@support/*": ["src/support/*"],
      "@steps/*": ["src/steps/*"]
    },

    "skipLibCheck": true
  },
  "include": ["src/**/*.ts", "features/**/*.ts"],
  "exclude": ["node_modules"]
}
```

## tsconfig.json explanation

```
{
  "compilerOptions": {
    
    // Target modern JS features while staying compatible with Node.js runtime
    "target": "ES2020",

    // Use CommonJS because Cucumber + ts-node works best with it (avoids ESM issues)
    "module": "commonjs",

    // Include standard JS libraries for ES2020
    "lib": ["ES2020"],

    // Root folder of your source code (keeps structure clean)
    "rootDir": "./src",

    // Compiled JS output will go here (useful if you build project)
    "outDir": "./dist",

    // Enable strict type checking (prevents runtime bugs)
    "strict": true,

    // Allows default imports from CommonJS modules.Allows clean imports (import x from 'x')
    "esModuleInterop": true,

    // Allows importing JSON files
    "resolveJsonModule": true,

    // Adds Node.js types (process.env, __dirname etc.)
    "types": ["node"],

    // Defines the root directory for module resolution. With this scalable imports (import LoginPage from '@pages/LoginPage'). Without this need to use (import LoginPage from '../../pages/LoginPage';)
    "baseUrl": "./",

    // Custom path aliases to avoid messy relative imports (scalable structure)
    "paths": {
      "@pages/*": ["src/pages/*"],       // Page Object classes
      "@api/*": ["src/api/*"],           // API clients and services
      "@utils/*": ["src/utils/*"],       // Helpers and utilities
      "@support/*": ["src/support/*"],   // World, hooks, config
      "@steps/*": ["src/steps/*"]        // Step definitions
    },

    // Skips type checking of external libraries (faster compilation)
    "skipLibCheck": true
  },

  // Include all source + step files
  "include": ["src/**/*.ts", "features/**/*.ts"],

  // Exclude unnecessary folders
  "exclude": ["node_modules"]
}
```