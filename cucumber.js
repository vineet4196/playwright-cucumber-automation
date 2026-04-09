module.exports = {
  default: {
    paths: [
      'tests/ui/features/**/*.feature',
      'tests/api/features/**/*.feature'
    ],

    // 🔥 THIS is the important fix
    requireModule: [
      'ts-node/register',
      'tsconfig-paths/register'
    ],

    require: [
      'tests/world/**/*.ts',
      'tests/hooks/**/*.ts',
      'tests/ui/step-definitions/**/*.ts',
      'tests/api/step-definitions/**/*.ts'
    ],

    format: [
      'progress',
      'summary',
      'json:reports/report.json',
      'html:reports/report.html'
    ],

   parallel: 2,
   retry: 2,
    publishQuiet: true
  }
};