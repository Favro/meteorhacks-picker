Package.describe({
  name: 'meteorhacks:picker',
  summary: 'Server Side Router for Meteor',
  version: '1.0.4',
  git: 'https://github.com/meteorhacks/picker.git'
});

// path-to-regexp 1.9.0 matches an optional parameter followed by text, or two parameters, within one
// path segment differently from 1.2.1. Favro adds no Picker routes: its only user, meteor-emails, has
// addRoutes turned off in every app.
Npm.depends({
  'path-to-regexp': '1.9.0'
});

Package.onUse(function(api) {
  configurePackage(api);
  api.export(['Picker']);
});

Package.onTest(function(api) {
  configurePackage(api);
  api.use(['tinytest', 'http', 'random'], ['server']);
  api.addFiles([
    'test/instance.js'
  ], ['server']);
});

function configurePackage(api) {
  if(api.versionsFrom) {
    api.versionsFrom('METEOR@3.4');
  }

  api.use(['webapp', 'underscore'], ['server']);
  api.addFiles([
    'lib/implementation.js',
    'lib/instance.js',
  ], ['server']);
}
