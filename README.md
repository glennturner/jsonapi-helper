# jsonapi-helper

A vanilla JS package to help process returned JSONAPI-formatted JSON. Use when:

- You need to have `included` objects folded into relationships or attributes.

- You want to unwrap objects for easier access.

## Usage

Process a successful standard JSONAPI response:

> processedJSON = processSuccess(jsonObj, opts)

Valid opts include:

- `attr_includes`: Embed included objects in related objects. An existing attribute of the same name is preserved, including an explicit `null`.
- `merge_attrs`: moves embedded objects to the parent element. This goes against the JSONAPI object structure, but reads cleaner.
- `recursive`: This opt causes any nested objects to have their attributes, relations, 
  and included objects processed just like the root object.

Process a generic error response:

> processedJSON = processErrors(jsonObj)

## Installation

> npm i jsonapi-helper

## Tests

Tests are implemented via `mocha`

> npm test

## Changelog

### [1.1.2] - 2020-07-10

- Improved recursive array handling.

### [1.1.1] - 2020-06-28

- Updated poi handling for v12.

### [1.1.0] - 2020-06-27

- Added optional recursion. This will be set to be the default in a future update.

- Added preliminary mocha tests.

### [1.0.0] - 2019-11-20

- Initial release version.

## Author

Glenn Turner
http://peccaui.com
developer@peccaui.com
