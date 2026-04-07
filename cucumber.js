module.exports = {
  default: {
    //  Feature files (UI + API)
    paths: [
      'tests/ui/features/**/*.feature',
      'tests/api/features/**/*.feature'
    ],

    require: [
      // MUST be first
      'ts-node/register',
      'tsconfig-paths/register',

      // Shared context
      'tests/world/**/*.ts',

      // Hooks
      'tests/hooks/**/*.ts',

      // Step definitions
      'tests/ui/step-definitions/**/*.ts',
      'tests/api/step-definitions/**/*.ts'
    ],

    format: [
      'progress',
      'allure-cucumberjs/reporter'
    ],

    parallel: 4,
    retry: 2,

    publishQuiet: true,

    formatOptions: {
      snippetInterface: 'async-await'
    }
  }
};