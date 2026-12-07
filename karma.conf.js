module.exports = function (config) {
  config.set({
    frameworks: ['jasmine'],
    reporters: ['progress', 'junit'],
    junitReporter: {
      outputDir: 'reports/junit',
      outputFile: 'junit-report.xml',
      useBrowserName: false
    },
    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};
