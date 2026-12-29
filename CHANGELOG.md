Below you can find the changes included in each release.

## 9.21.5

- Upgrade cypress to v16

## 9.21.4

- Bugfix: Default sort column now populated from query params when requesting a report

## 9.21.3

Redis service fixes that address the following issues:

- Missing or uninitialised user configuration fields.
- Unnecessary Redis reads and writes.
- Concurrent operations causing inconsistent state.
- Incorrect handling of stored data and permissions.

## 9.21.2

- Bugfix: Redis reports array is undefined. Fallback to empty array.

## 9.21.1

- Hide owner and author metadata from chart details

## 9.21.0

### Parent-child dashboards filtering

- Filters can now be applied across parent-child dashboards.
- Filters are combined into a single panel and applied to their relevant datasets.
- Shared filters are merged, with validation to ensure compatible configurations.

## 9.20.3

- Bugfix: Error when sorting sections containing numbers

## 9.20.2

- Add blacklist for sentry errors

## 9.20.1

- Hide labels for bar/doughnut charts if not enough space available

## 9.20.0

- Dashboard auditing rules for lists

## 9.19.0

- Dashboard auditing rules for scorecards, scorecard groups and matrix charts

## 9.18.1

- Show doughnut total centrally within ring

## 9.18.0

### Feature: Request a report via a URL

A new GET route has been enabled that automatically requests and views a report/dashboard, without having to manually fill in filters values and request via the filters page. This is the first part of the internal linking feature that will enable links to reports/dashboards to be embedded within datasets that will automatically load.

## 9.17.1

- Bugfix: Dashboard audit rule throwing error when visualisation has no data

## 9.17.0

- Show dashboard metadata as part of chart details

## 9.16.0

- Sticky headings in lists in reports and dashboards: If the tables height is larger than the viewport then the table becomes scrollable with sticky heading columns

## 9.15.0

- Dashboard auditing rules for `line` and `line-timeseries` charts

## 9.14.2

Adding node 26 to supported engines. This unblocks teams to allow them to upgrade to the new LTS version of node.

## 9.14.1

### Accessibility improvements:

- Fixed: Bookmark buttons use inconsistent toggle-button semantics
- Fixed: Optional question not identified as optional
- Fixed: Bookmark buttons have insufficient keyboard focus indicators
- Fixed: "Rows per page" control accessible name does not match visible label
- Fixed: Redundant links on the Download Enabled page lead to the same destination
- Fixed: Excessive and inconsistent heading structure
- Fixed: Improve contextual information for report action buttons

## 9.14.0

### Dashboard Auditing

- Dashboard definition, visualisation and dataset auditing within a dashboard view to highlight errors, warnings and offer reccomendations to dashboards authors.
- Configurable by providing `dashboardAudit: boolean` when initialising DPR services in the app. `dashboardAudit` is false by default.
- Designed to be used as part of DPR tool UI to aid DPD authors to create compliant, accessible and meaningful dashboards.

## 9.13.0

- Show percentage symbols on tables, charts and tooltips

## 9.12.0

- Added `Additional support` help sections

## 9.11.0

### Improved usability of filter inputs

- User-defined hints for all input types. Use `hint: string` on the filter definition in the DPD to provide additional guidance or information to users.
- Updated filter help text to include guidance on how to discover valid values for ambiguous filters.
- Autocomplete: Pressing the Down Arrow key while the input is empty now displays all available options.
- Autocomplete Multi: Added a "Show all options" button that displays all available checkboxes. Then typing into the autocomplete field filters the visible list to matching option(s) only. Added a user-defined `minimumLength` option to control how many characters are required before matching options are shown.
- Date Range: Disabled relative presets are now hidden instead of being displayed in a disabled state.

## 9.10.1

- Removed `DateMapper`

## 9.10.0

### Dashboard charts readiness checks

- Updated integration tests for all chart types to ensure testing covers happy, unhappy, type specfic and edgecase scenarios.
- Updated docs for all chart types to ensure they are correct and complete, including examples demonstrating chart type features and how to use.

### Eslint update to V10

- Replaced `eslintrc` with `eslint.config.js`

## 9.9.0

Replaced all references of "DPR" and "Digital Prisons Reporting" to "HMPPS Datahub" in the library documentation website

## 9.8.0

- Collections selector: Replaced auto submission of collection form with a manual apply collecton submit button.
- Error message for when a user attempts to view a report using a report URL that they have not personally requested. In this case users will have insufficient data from the request to view the report correctly.

## 9.7.1

- Matrix charts with daily granularity now ordered by day on the Y axis

## 9.7.0

- New Dashboard Box plot chart type added to dashboards visualisation set.

## 9.6.0

- "Filters" tags on requested reports in the "My reports" list now include the default applied interactive filters.

### Matrix charts

- Support matrix charts with differing date formats
- Added integration and visual tests for various scenarios
- Speed up playwright install by only installing chromium

## 9.5.0

- Subscriptions: Removed temporary VariantSummaryDefinition types that included the schedule field. Replaced API generated types now the API includes this field.

## 9.4.1

- My Reports Accessibility improvement: Added context to report card actions

## 9.4.0

### Accessibility improvements

- Converted bookmark link to a button. Announce bookmark actions.
- Selected filters given more context for screen readers
- Responsive layout for My reports component
- Report catalogue actions given more context for screen readers, and actions are announced.

## 9.3.1

- Improve accessibility of the data table

## 9.3.0

- Autocomplete filter input reworked to meet accessibility requirements

## 9.2.3

- Fix query param formatting when downloading reports

## 9.2.2

- Removed `@ts-nocheck` declarations from client-side ts files

## 9.2.1

- Parent-child Dashboards: Update docs for dashboard definition

## 9.2.0

- Bookmarks: Bookmarks are mapped in the UI using the report definitions summaries, instead of the report definitions.
- Dashboards Visualisations: Scorecard and Scorecard group integration tests.

## 9.1.0

- Report Catalogue search: Updated search query logic to improve result relevance and accuracy.

## 9.0.1

- Redirect to expired report page when downloading an expired report.

## 9.0.0

- Removed all references to `dataProductDefinitionsPath`.

## 8.7.0

Request access to unauthorised reports:

- If a user is unauthorised to view a product they can "Request access" which will provide information about how to become authorised

## 8.6.0

Sorting summary tables:

- Pass the sort options from the DPD summary field definition to the summary data api as a query parameter. As part of work required to return a sorted summary table

## 8.5.0

Parent-child Dashboards: View partial dashboards

- If any single dashboard request from a parent-child dashboard request succeeds then the dashboard can still be viewed with partial data.
- Visualisations belonging to the failed execution(s) will be blank, with an explanation message.

## 8.4.0

- Subscriptions: In-app notifications
  - Notify when a subscription has succeeded/failed
  - Notify when a subscribed report has refreshed/not refreshed/failed

## 8.3.1

- Render different error message when receiving 403 upon requesting a definition

## 8.3.0

- Removing npm package engine constraint to allow using library with npm 12

## 8.2.2

- Render different error message when receiving 403 upon requesting a report

## 8.2.1

- Save defaults debug logs

## 8.2.0

### Report Catalogue updates

- Performance improvements to speed up and optimise client side js when filtering/searching rows
- Product navigation buttons show and hide correctly, and ignore hidden rows
- Removed old catalogue component and references.

## 8.1.5

- Bugfix: Client side js error related to product collections
- Remove extra logs for save defaults feature flag

## 8.1.3, 8.1.4

- Reports catalogue rollup config

## 8.1.2

- More debugging logs for save defaults feature flag

## 8.1.1

- Improved debugging logs for save defaults feature flag

## 8.1.0

- New reports catalogue component

## 8.0.1

- Debugging logs for save defaults feature flag

## 8.0.0

- Feature: Reports can now be downloaded as Excel (xlsx) as well as csv. The report actions bar offers `Download Excel` and `Download CSV` buttons in place of the single `Download` button.
- Excel type-guesses every value in a csv when the file is opened, so values such as a room number `1.5.2` become dates and `007` loses its leading zeros. Quoting csv fields does not prevent this. The xlsx download gives every cell an explicit type, so text stays text.
- Requires a reporting API built on `hmpps-digital-prison-reporting-lib` 17.5.1 or later, which serves the `/download/xlsx` endpoints.
- `reportingService.downloadSyncReport` / `downloadAsyncReport` and the equivalent `reportingClient` methods take an optional trailing `format` argument, defaulting to `csv`. Existing callers are unaffected.
- The download button id `dpr-button-downloadable` becomes `dpr-button-downloadable-xlsx` and `dpr-button-downloadable-csv` once downloading is permitted. It is unchanged while downloading is still gated behind the request form.
- Jest now resolves the repo's absolute `src/...` imports, matching the `baseUrl` already set in `tsconfig.json`. Without this, any test touching a module that uses one fails to run.

## 7.7.1

- Add E2Es and VRT tests for parent-child dashboards

## 7.7.0

- Reverted Redis version to 5.12.1 as infra cant yet support 6.1.0

## 7.6.0

- Bumped Redis version to 6.1.0

## 7.5.0

- Template handling to not show prisons service url if probation deployment

## 7.4.0

- Subscription mechanics and services

## 7.3.3

- Reinstate migration complete flag

## 7.3.2

- Removed debug logging to migration service. Updated prefix

## 7.3.1

- Added debug logging to migration service

## 7.3.0

- Render parent-child dashboards

## 7.2.0

- Addition of report ID migration service

## 7.1.2

- Bugfix: Render HTML correctly in bookmark descriptions

## 7.1.1

- Update docs with example stacked bar chart

## 7.1.0

- Dashboards: Enable HTML rendering in descriptions, section descriptions and visualisation descriptions
- Feature: Truncate component - replaces old show more component with better handling of HTML truncation and less bugs

## 7.0.2

- Bug fix: Better handling of undefined data in dashboard creation

## 7.0.0

### Upgrade to MoJ Frontend v9 and Gov UK Frontend v6

**This is a major release and contains breaking changes.**

Largely, this involves updating to the new GOV.UK responsive type scale and colours.

For more information, the relevant release notes can be found here:

- https://github.com/ministryofjustice/moj-frontend/releases/tag/v9.0.0
- https://github.com/alphagov/govuk-frontend/releases/tag/v6.0.0

## 6.8.3

- Bugfix: Fix My reports validation - sortData undefined

## 6.8.2

- Bugfix: Fixed remove action on viewed reports

## 6.8.1

- Improvements to error logging output for dashboard validation

## 6.8.0

- Dashboards visualisation definition: Removed constraint requiring dataset column id of `ts` for timeseries charts. Instead reads the `type` field on the Dashboards visualisation column definition to identify the ts column ID where the type is `timestamp`.

## 6.7.1

- Bugfix: Retrieving fields without a filter set not longer throws an error

## 6.7.0

- My reports validation on addition and retrieval of report state

## 6.6.5

- move chokidar to dev dependencies

## 6.6.4

- Update prettier config to format nunjucks files
- Run prettier against entire codebase for consistent formatting

## 6.6.3

- Updated batch of table IDs to check for expiry state to 200 from 50.

## 6.6.2

- Update some dependencies to fix vulnerabilities
- Remove cypress-xpath as not needed

## 6.6.1

- Bugfix: Debug logs for summary tables data order issue

## 6.6.0

- My Reports: Automatically remove stale reports

## 6.5.0

- Show applied filters within dashboard details

## 6.4.1

- Bugfix: Statics options should not be normalized before query

## 6.4.0

- `autocompletemulti` validates against `minSelected` and `maxSelected` filter definition fields

## 6.3.3

- Bugfix: CSRF token not sent correctly in remove action

## 6.3.2

- Setup pre-commit hooks (runs locally and on CI environment)
- Formatted codebase to remove trailing whitespace and extra end of file lines

## 6.3.1

- Bugfix: CSRF token not sent correctly in remove action

## 6.3.0

- New input: `autocompletemulti` - A multiselect with autocomplete/search functionality

## 6.2.3

- Bugfix: CSRF token not sent correctly in remove action

## 6.2.2

- Bugfix: Filter out relative-duration query from requests

## 6.2.2

- Bugfix: Remove button post missing csrf.
- Bugfix: Polling page not rendering finished state
- Style fix: Interactive reset & save using correct font

## 6.2.1

- Bugfix: Normalize columns for download in query to always be an array

## 6.2.0

- Dynamic loading: Remove button on my reports does not trigger a page reload
- Dynamic loading: Status update on polling paga does not trigger a page reload
- Validation: Ensure static option values are correct before request

## 6.1.3

- Improve type checking of report actions

## 6.1.2

- Bugfix: Count error response bypassing expired response

## 6.1.1

- Bugfix: Error handler not recognising status correctly for some responses

## 6.1.0

- Batching table IDs into size‑limited chunks to make paginated API calls to expire check endpoint and aggregating the results.

## 6.0.3

- Bugfix: string.replace causing template error when name/variantName is undefined

## 6.0.2

- Bugfix: Fix to tableId is sent with query to dashboard status endpoint
- Use API date format when generating heatmaps

## 6.0.1

### My reports component updates:

- My reports empty state
- Updates actions order so remove is after main actions
- Fixed styling issues
- Fixed redirect URL after remove to return to the correct/current tab

## 6.0.0

### New My Reports component

- Replaces `UserReports` component
- Enables dynamic reloading of component - no full page reload when report status updates
- Improved polling and expiry checks of reports

<strong>NOTE:</strong> To those who are explicitly using the user reports component and have embedded this component directly into their html, you will need to update your integration of this component to the new component if you wish to update and use this version. [See here](https://ministryofjustice.github.io/hmpps-digital-prison-reporting-frontend/components/reports-list/) for integration instructions

### Updated process for expired reports

#### Checking for expired reports

New batch expired check endpoint integration

- The API is hit on initialisation of the My Reports component at which point a timestamp in ms is stored in a session
- The ts is checked every time the component is initialised (on page load)
- If enough time has passed since the last check the the API is hit again.
- Duration is currently set at 30 mins
- Only reports in a FINISHED state are sent to the API.

### Bug fixing and optimisation

- Improved error handling
- Refactored and updated report status resolution
- Removed code duplication around query summaries

#### Loading an expired report

If a report has expired and it is loaded the results endpoint is expected to return a 404

- the report state is updated to EXPIRED status
- the user is redirected to the status page
- the user can select refresh report which goes to the request page

## 5.11.2

- Error summaries: details are open to view by default

## 5.11.1

- Summary-section template: don't show totals in section heading

## 5.11.0

- Dashboards: Enable links in dashboard lists

## 5.10.13

- Removed debug logs

## 5.10.12

- Standardised button link styling
- More Debug logs for investigating issue with personalisation
- Styling fix - padding on date filters

## 5.10.9, 5.10.10, 5.10.11

- Debug logs for investigating issue with personalisation

## 5.10.8

- Bugfix: Autocomplete personalisation & refresh link

## 5.10.7

- Bugfix: Autocomplete setting incorrect default value

## 5.10.6

- Bugfix: Dashboard filters missing
- Bugfix: Multiple Autocomplete inputs in one form add to same selected filter chip

## 5.10.5

- Bugfix: Autocomplete sending the display value to query instead of actual value

## 5.10.4

- Bugfix: Fixed console errors when loading bar charts using partial datasets

## 5.10.3

- Bugfix: Dashboard filters missing

## 5.10.2

- Updated vulnerable deps

## 5.10.1

- Bugfix: Date filters sending UI date format (DD/MM/YYYY) to BE instead of API (YYYY-MM-DD)

## 5.10.0

- Feature update: Download filtered dataset
- Filters update: Server side input validation for all filter forms
- Filters update: Reset button are post requests
- Bugfix: US formatted dates (MM/DD/YYYY) fixed to correct format (DD/MM/YYYY)
- Bugfix: Request correct data on first load

## 5.9.0

- Decreased polling frequency from 1s -> 3s for /status endpoint when polling for report status
- Add usage of slsa action - defend vs supply chain attacks
- use min-release-age in npmrc
- Replace unapproved action in publish GHA
- Improve handling of nestedBaseUrl - all nested routes are handled and setup in middleware
- Create in-memory "session" of running a report to more easily handle relevant vars for the running report
- Cypress tests by default test at root instead of a nested route
- Add extra tests to test nested routes
- Update docs

## 5.8.7

- Bug fix: Ensure summary table headers are unique
- Interactive Report bug fix: The totals count on interactive reports shows correct totals.
- Bug fix: Fixed url encoding issue on query params with special chars
- Default sort direction is always Ascending for both interactive and async sort, unless specified in the DPD.

## 5.8.6

- Update github actions so that we're pinned to SHA hashes, replace some now unauthorised actions with simple scripts

## 5.8.5

- remove final remaining jest tests apart from some specific ones left, use centralised checka11y, improve cypress tests

## 5.8.4

- Columns bug fix - Added normalization for query params to ensure consistent string[] output across environments when applying filters.

## 5.8.3

- Columns bug fix - Added normalization for query params to ensure consistent string[] output across environments when applying columns.

## 5.8.2

- fix 404 on download form
- fix 404 when clicking enable download twice

## 5.8.1

- removing a whole bunch of tests that were already covered by our existing ones
- fixing a label
- fixing a test controller
- added new test route+controller for report heading and new test for it

## 5.8.0

- Feature Config: Enable/disable feedack form requirement before download. Default: false/disabled

## 5.7.4

- BugFix: Fixed collections redirect on the `/dpr` route, where upon changing collection the redirect went to `/`.
  - `initCatalogue` function now accepts an optional `req` param.
  - <b>Do I need to update this function?</b>
    - If the collections service is enabled
    - and you have manually implemented the report catalogue
    - and the catalogue is not at the root `/`
    - otherwise, no.

## 5.7.3

- BugFix: Fix component path issue

## 5.7.2

- BugFix: Fix layout path for new routes
- Type fixes

## 5.7.1

- BugFix: nestedBaseUrl was resolving to string "undefined" and appearing in URL's as `/undefined/dpr/...`. This fix ensures it resolved to undefined if not set.

## 5.7.0

- Service Integration: new predefined routes for Report Catalogue & User reports list
- Multiselect input: only display show/hide all items if they are hidden by scroll
- Update to integration docs

## 5.6.1

- List-section bugfix - ensure that section title columns are always part of the downloaded data

## 5.6.0

- Multiselect inputs: Addition of show/hide all select items toggle

## 5.5.0

- Make client-side JS output be ESM based, not CJS, and ensure the default import has all dependencies bundled, with an optional `/slim` import for unbundled
- Update `redis` to 5.11.0
- List template: Support wrapping of long column names

## 5.4.0

- List-section reports: Addition of section actions - prev, next, Return to top & Go to end
- Additional visual regression tests and behaviour tests for dashboard charts
- Fix sort by date on list-section reports
- Update line chart docs
- Remove jest-based component tests and migrate any test cases missing to cypress
- Remove unneeded code around flags that aren't used, remove+migrate more jest tests to cypress
- Remove unused row-section code
- Bump various dependencies (`axe-core`, `del`, `lint-staged`, `zod`, `concurrently`, `wait-on`)

## 5.3.0

- Update 2 eslint libs, override minimatch and ajv to resolve security issues
- Remove unneeded jest tests
- Add visual regression tests for dashboards
- Remove deprecated non-route based report list code
- Fix an issue where dashboards were erroring when there was no data
- Bump rollup and other dev dependencies

## 5.2.4 - Requires minimum BE library version [10.0.1](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-lib/blob/main/CHANGELOG.md#1001)

- Enable the new streaming download for sync reports and disable the legacy non-streaming version.

## 5.2.3

- Fix flipt interval not being set meaning flags not updating
- Update `tar` and some `eslint` based dependencies
- Update lint-staged
- Update mock data used for tests
- Override `minimatch` in `@sentry/node` and `glob` to resolve security issues in non-dev dependencies

## 5.2.2

- Fix bookmark link: missing csrfToken in fetch

## 5.2.1

- Fix bookmark styling causing csp issue

## 5.2.0

- Refactor bookmark links to use not use iconography.

## 5.1.0

- Make use of @flipt-io/flipt-client-js instead of @flipt-io/flipt, use evaluation api instead of flags management api

## 5.0.2

- Fix types issues

## 5.0.1

- Fix docs build

## 5.0.0

**This is a major release and contains breaking changes to imports.**

Only specific functions are now available to be imported normally, and can all be found either at root level, e.g.:

`import { initCatalogue } from '@ministryofjustice/hmpps-digital-prison-reporting-frontend'`

or at one level down, e.g.:

`import { initCatalogue } from '@ministryofjustice/hmpps-digital-prison-reporting-frontend/catalogueUtils'`

If your app build does not tree-shake, it is recommended to use the latter format.

The full set of exports are available to view in the [rollup config file](./rollup.config.ts) - see `exports` in the `publishPkg`. Both CJS and ESM exports are provided, along with types.

There are also now two type-only exports:

`/api` - this is a re-export of the types generated by OpenAPI of the backend, in the state it was in at the time of library release.

`/extraLocals` - this is an export of all the variables that the library _can_ inject into Express' [res.locals property](https://expressjs.com/en/api.html#res.locals). If you want to make these available to your app, you should do this via [declaration merging](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#merging-namespaces). For example:

```typescript
import { ExtraLocals } from '@ministryofjustice/hmpps-digital-prison-reporting-frontend/extraLocals'
declare namespace Express {
  interface Locals extends ExtraLocals {}
}
```

You will then be able to get type inference on the injected `locals`.

**The ability to import our internal functions to get a list of reports and render them synchronously has been removed.** The (deprecated) documentation for this is available [here](https://ministryofjustice.github.io/hmpps-digital-prison-reporting-frontend/integration-guides/integrating-the-fe/#render-report-as-list) so that you can find what needs to be changed. You should instead request a report either via href or the catalogue component.

## 4.32.1

- Remove PII from logs

## 4.32.0 - Requires minimum BE library version [9.11.20](https://github.com/ministryofjustice/hmpps-digital-prison-reporting-lib/blob/main/CHANGELOG.md#91120)

- Enable the new streaming download for async reports and disable the legacy non-streaming version.

## 4.31.0

- Updated Dashboard docs

## 4.30.1

- Remove autoprefixer as a dependency as it is unused

## 4.30.0

- Feature flagged all dashboard viz options apart from List

## 4.29.4

- Fix min-width issues on table cells on print

## 4.29.3

- Remove no-wrap on table headings on print

## 4.29.2

- Removed references to loading helper which has been deleted

## 4.29.1

- Dashboards - Bugfix: Fix line-timeseries chart when multiple datasets provided with unequal datapoints.
- Dashboards: Bar Charts: remove extra space in horizonal bar chart.
- Dependency updates

## 4.29.0

- Refactored report templating:
  - improved accessibility through removing dependency on nesting tables to produce reports
  - improved UI elements in report templates
  - improved Int tests for report templates

## 4.28.8

- Replaced superagent with native nodejs http for the streaming calls as superagent was automatically unzipping and consuming the entire stream.

## 4.28.7

- Replaced superagent with native nodejs http for the streaming calls as superagent was automatically unzipping and consuming the entire stream.

## 4.28.6

- Fixed issue with streaming request not being sent.

## 4.28.5

- Use JSON.stringify in setFeatures function to print the flags as `Object.entries` is causing Flag to be an unknown type in the hosting apps.
- Remove jQuery as a dependency as it was not being used

## 4.28.4

- Added logs around 'streamingDownloadEnabled' Flipt flag and also added STREAMING_DOWNLOAD_ENABLED env variable as an alternative check as Flipt flag is not being read.

## 4.28.3

- Conditionally enable streaming for async report downloads based on the 'streamingDownloadEnabled' Flipt flag.

## 4.28.2

- Bugfix: fix async sorting
- Updated integration docs

## 4.28.1

- Bump dependencies:
  - diff
  - tar
- Fix sourcemapping and ensure client side code is sourcemapped too
- Change client .mjs files to .ts files and ensure they're transpiled
- Ensure sourcemapping is working correctly when running local test-app so stack traces are easy to follow

## 4.28.0

- Don't minify library output code so that apps can decide or not to minify their source

## 4.27.0

- Update various dependencies:
  - jest-html-reporter
  - redis
  - jest
  - cypress-multi-reporters
  - ts-jest
- Replace ts-node with tsx
- Improve error fallthrough by always passing `error` to `next` in request handlers where we have `catch` clauses
- Use sentry's `captureException` where we catch exceptions and display an error page so that apps using Sentry still get this error logged

## 4.26.8

- Updated integration docs

## 4.26.7

- Bugfix: stop false showing as blank in reports

## 4.26.6

- Bugfix: Extra checks around word count to prevent error

## 4.26.5

- Bugfix: Scroll gradient shows when report data of screen and is side scrollable

## 4.26.4

- Updated print styling to be more clean and concise, with a view to save ink and paper.

## 4.26.3

- Increased padding on table cells to create more distance between values to help differentiate them.
- Removed word wrap on table head columns
- Added min-width to cells with long strings to make them more readable.
- Zebra stripes on rows
- Add dependabot configuration
- Remove body-parser as it was unneeded and bump superagent

## 4.26.2

- Reposition report scroll bar to the top of report to improve usability
- Reset selected page to first when interactive filters are applied

## 4.26.1

- Remove sort query from child report requests
- debug logs for dashboard visualisations

## 4.26.0

- Update save defaults link styling to a secondary button
- Add security GHA from the template to bring in line with what the template does
- Height issue fix for bar chart and matrix chart
- Ensure that we don't print "undefined" if no data is sent for a cell in a data table
- Update to node24 and make tsconfig target ES2024

## 4.25.1

- Fix accidental revert of service initialisation

## 4.25.0

- Update esbuild
- Remove old unneeded config and libs being used in it
- Add more tests

## 4.24.0

- Add ability to use feature flags
- Bump govuk-frontend in package.json - this is a noop as the package-lock already had it at 5.13.0, just to ensure it's kept on latest

## 4.23.2

- Bump sub-dependencies (`tmp`, `on-headers`, `serve`, `brace-expansion`, `js-yaml`) to fix security issues

## 4.23.1

- Bump express 5.1.0 -> 5.2.0

## 4.23.0

- Fix homepage bookmark buttons
- Change DELETE to POST in form for requested-reports and recently-viewed
- Cycle colours in charts
- Fix validation for null filter
- Bump glob to fix security issue, remove semantic-release and related @semantic-release libs as no longer used

## 4.22.5

- Bug fix: fix dashboard filter validation

## 4.22.4

- Bug fix: Fix remove actions in higher envs
- Bug fix: Bookmarking on the homepage

## 4.22.3

- Bug fix: Bookmarking from a report

## 4.22.2

- Bug fix: fix default sort direction for sync reports.

## 4.22.1

- Bug fix: Autocomplete to show display labels instead of values.

## 4.22.0

- Remove 'View report'/'View dashboard' button on polling page when report/dashboard has finished loading to avoid potential race condition

## 4.21.1

- Fix small typing issue

## 4.21.0

- Dashboard visualisations: Horizontal bar chart support

## 4.20.2

- Bug Fix: Parent child report: child report page size issue fixed.

## 4.20.1

- Fix for query params not being sent properly when using child reports

## 4.20.0

- Run a dashboard synchronously
- Added unhappy path tests for failure modes
- Integrated `@ministryofjustice/hmpps-npm-script-allowlist`

## 4.19.0

- Dashboard visualisation definition: Support for filters rows by null value
- Bugfix: remove sort filters when requesting a dashboard
- Bugfix: Dashboard data pagesize set to max

## 4.18.3

- Bugfix: Fix dashboard filters csrf token issue.

## 4.18.2

- Bugfix: Pagination & totals count: totals count was incorrect.

## 4.18.1

- Bugfix: Interactive filter: preset date range selection failed BE validation.

## 4.18.0

- Conditional interactive filters based on pre-filter values
- Hide disabled report actions

## 4.17.5

- Fix small type issue

## 4.17.2

- Strict typing enabled
- Configurable services refactor

## 4.17.1

- Scorecard tests

## v4.17.0

- Service feature: Starter packs & Product collections: filter report catalogue by product collections

## v4.16.1

- Update docs to remove pluralisations from definitions

## v4.16.0

- Dashboard visualisations: Scorecards & scorecard groups + documentation
- Dashboard visualisations: Custom bucket definition for data scoring + documentation
- Filter ordering

## v4.15.2

- Fix type errors

## v4.15.1

- Bug fix for persisting column selection when applying filters.
- Bug fix for persisting multiselect values when applying column sort in interactive report

## v4.15.0

- Dashboard visualisation addition: Matrix timeseries chart.
- Bug fix for incorrect dataProductDefinitionPath in dashboard status polling

## v4.14.0

- Stop bundling imports to give consumers the option to bundle or not
- Give all default exports also a named export so that compilation of the code doesn't discard them as imports aren't bundled anymore

## v4.13.23

- Bug fix for saving date-range as user defaults

## v4.13.22

- More temporary logging
- Bug fix for datatable columns no updating when applying columns
- Bug fix for single column showing no data

## v4.13.21

- Add some temporary logging to help diagnose an issue

## v4.13.20

- Fix a CSRF token missing

## v4.13.19

- Make missing reports unable to be bookmarked

## v4.13.18

- Fix small bug passing the wrong params into `DefinitionUtils.getReportSummary`

## v4.13.17

- Fix missing csrf token in apply columns post
- Small css fix for parent-child template

## v4.13.16

- Fix for various performance issues when many DPDs are present

## v4.13.15

- Fixed a bug where adding/removing a bookmark would break due to click events not being handled correctly
- Fixed a bug with setting user defaults

## v4.13.14

- Bug fix for error thrown when a single multi-select value is saved + tests

## v4.13.13

- When a single mult-iselect value is selected it is returned as a `string` and not `string[]`. Caused the `forEach` to throw an error
- Fix styling issue with save defaults button

## v4.13.12

- Missing csrf token apply and save forms
- Fix sort
- Fix typo

## v4.13.11

- Add logging to try and diagnose a performance issue

## v4.13.10

- Update dev docs for dashboards
- On initial load, dashboards weren't applying the default filter values to the request query.
- Show request details on dashboard heading

## v4.13.9

- Fix typing issue
- Fix import issue

## v4.13.8

- Merge differing package.jsons in publishing/ folder and in base and only use one in base
- Fix couple issues with `getFilters` call in dashboard utils and `setAsRecentlyViewed` where incorrect parameters were being sent

## v4.13.7

- Add ability to save interactive filters as defaults
- Update content on the request missing report form
- Use standard server-side validation and POST for missing report form, introduce use of [Zod (a validation library)](https://github.com/colinhacks/zod)
- Fix bug where default path for missing reports was not being sent

## v4.13.6

- Fix typing issues

## v4.13.5

- Change bookmark element from a div to a button and use `click` event instead of `change` to improve accessibility (this change introduced a bug when adding/removing a bookmark which is fixed in 4.13.15)
- Convert interactive filter form submission from get to post
- Remove page size from dashboard requests as a full dataset is required for the visualisations
- Fix dashboard bookmarks
- Remove "Value for" in list vis if no timestamp is provided
- Tidying up the various network mocks added as a result of the changes in v4.13.1
- Deleting mock code that is now unused
- Improving cypress tests
- Updating docs
- Update dev docs
- Remove jest tests which are now better covered with cypress ones, add some more cypress tests
- Bump tar-fs due to dependency issue

## v4.13.4

- Fix dependencies

## v4.13.3

- No changes

## v4.13.2

- No changes

## v4.13.1

- Remove a bunch of mock code being used to test the library, and use cypress tests to drive library code using network level mocks
- Fix a couple of typing and accessibility issues
- Fix to bug whereby the date format was incorrect for the date values of interactive selected filters
- Fix various typing issues surfaced by enabling strictmode during dev, add new guardrails where types surfaced issues
- Remove logging json in view for multiselect
- Fix multiselect selected filter bug - clicking selected filter did not remove the checks in multiselect
- Update the publish Github Action to support OIDC auth

## v4.13.0

- Add ability to save user defined sort values as defaults
- Refactor sync cypress tests

## v4.12.4

- Fix download sort bug in sync, fix typing issue

## v4.12.3

- Fix download sort bug where it was defaulting back to DPD sort

## v4.12.2

- Queryparams for sort were defaulting to DPD value, so set them to requested ones

## v4.12.1

- Ensure missing report API client is initialised, fix a test

## v4.12.0

- Library integration update: Define a bespoke dpr user context in `res.locals` to interact with the platform, to ensure all integrating services provide all the required configuration, and leave the `locals.user` context to the discretion of the intergrating service. Services updating to this version will need to update their `populateCurrentUser` middleware to accomodate this change. See the <a href="https://ministryofjustice.github.io/hmpps-digital-prison-reporting-frontend/integration-guides/integrating-the-platform/#setup-the-dpr-user-in-locals" target="_blank">integration docs</a> for instructions.

## v4.11.6

- Download Bugfix: Column mismatch with screen and downloaded data
- Accessibility fixes
- Increased behaviour testing coverage

## v4.11.0

- Improvements to the test application + docs on how to run locally
- Accessibility fixes
- Enable platform routes to be nested within services routing structure

## v4.10.1

- Make the UI sort to the default sort direction if present in the DPD
- Fix more build artifact issues, make the test app build on top of the lib more like a normal app would

## v4.9.1

- Bugfix for chart imports

## v4.9.0

- User can save the values of a filters form to automatically pre-fill filter values for sub-sequent report requests of the same report
- Bugfix for css and js exports

## v4.8.1

- Small bugfix for docs publishing

## v4.8.0

- Bugfixes for build issues
- More routes refactoring to conform to new pattern

## v4.7.0

- Refactored build system to use ESBuild as per the template instead of Gulp
- Refactored routes - added journeys to routes folder, implemented new routing pattern that groups together files by feature, rather than type
- Catalogue missing reports
- Missing reports are shown in the catalogue and tagged as missing.
- Uses the `isMissing` flag in the DPD to determine its status
- New catalogue filters to toggle the show/hide of missing reports
- New catalogue filters to toggle show/hide of live reports
- Refactored catalogue filters class
- Added filter for catalogue to filter the list by report type
- Fixed variant name issue on submitted page.
- Fixed H3 accessibility issue

## v4.6.4

- Bugfix: show all dataset as list fixed

## v4.6.3

- Update express to 5.1.0
- Update docs for dashboards

## v4.6.2

- Reset filters button re-positioned

## v4.6.1

- Selected filters are shown on the request filter page
- Interactive filter values are shown in the users viewed report list

## v4.5.1

### Bug fixes and UI styling/content updates

- Removed secondary reset button
- More descriptive report action buttons
- Consistant labeking of filters and columns

## v4.5.0

- New template builder: `row-section`.
- FE component docs update.

## v4.4.5

- Bookmarking bugfix: Use variant ID + report ID to create unique bookmark key
- Various style updates.

## v4.4.2

- Design tweaks
- Catalogue listing totals

## v4.4.1

- bugfix: automatic bookmarking doesn't fall over when no config is provided

## v4.4.0

### Security review

- Updated npm packages. Fixed vulnerabilities

### UI Styling updates

- UI styling more inline with existing styles and patterns:
  - Updated filters sections to better align with existing filters component
  - Updated report totals to better align with existing totals component
  - Moved reset filters button on async filters to be next to filters

### Docs

- More examples of template types.

## v4.3.0

- `parent-child-section` report template.

## v4.2.6

### Bugfixes

- User reports listing page components not found
- Bookmarks capped at 6

## v4.2.5

### DPR Platform integration process

- Integration process for embedding the DPR platform into DPS's
- Configurable platform features
- Configurable definitions path
- Integration process docs

### Documentation Updates:

- new/updated component docs
- Updated Lib integration docs
- Improved IA and styling.

## v4.1.26

- BugFix: Parent child template fixed.

## v4.1.24

- Improvements to the documentation application.

## v4.1.23

- Embedded reports integration:
  - Fixed path issues with moj and dpr sass imports
  - Fixed lib dependecy issues.
  - Updated integration docs to outline process for services using bundlers

- Embedded reports actions:
  - Fixed copy button to include full url

- Dashboard visualisations: Support for line chart visualisation type

## v4.1.16

- Embedded reports integration: Moved all.js to root of lib folder: `dpr/all.js`

## v4.1.15

- Async reports: Bugfix: Fix request when Select/radio input value is None.

## v4.1.14

- Embedded reports: Streamlined integration process. Removed need to add individual dpr dependencies to project. Follows same init pattern as moj and govuk libs.

## v4.1.13

- Bugfix: Dashboard description is optional

## v4.1.12

- Bugfix: Relative daterange updating filters correctly
- Bugfix: Print feature displaying all columns for large reports

## v4.1.11

- Multiselect updates: Selected filter for multiselect shortened. Scrollbar when many select options

## v4.1.10

Embedded reports

- Bugfix: variant name instead of variant ID in report heading
- Bugfix: Print feature - filters removed, urls in links removed

Interactive async reports

- bugfix: initial report load uses correct query
- bugfix: min and max constraints applied to api request when filter is removed
- bugfix: reset button

## v4.1.9

- Dashbaord request filters
- Change to call a difference execution cancellation endpoint for dashboards to support dashboards running on other data sources apart from Redshift.

## v4.1.8

- Change to call a different status endpoint for dashboards in order to support dashboards running on other data sources apart from Redshift.

## v4.1.7

- Bugfix: filters default to initial values if all filters are removed. fixed
- Bugfix: Error when no default value provided in multiselect filter.

## v4.1.6

- Bugfix: daterange query param issue on initial load
- Bugfix: daterange required bug - input was always mandatory.
- Bugfix: daterange validation message

## v4.1.5

- Bugfix: Run correct query on initial report load

## v4.1.4

- Bugfix: Embedded report list: use `dataProductDefinitionsPath` if provided, otherwise use `definitionsPath`

## v4.1.3

- Bugfix: multi-select filter: fix `join(',') error when query param is a string
- Bugfix: multi-select filter: removing all checkboxes and applying sets the values to default. Fixed

## v4.1.1

- Bugfix: multi-select filter throws error when initial value is undefined in the definition.

## v4.1.0

- Embedded Report filters component has been replaced with DPR app component & processes
- Filter inputs update: Improved validation for checkboxes, radio and select inputs
- Filter inputs update: Radio and select options include 'None' when input is not mandatory/required
- Bugfix: multiselect query parameters work properly

## v4.0.2

- bugfix: Embedded reports datepicker date formatting

## v4.0.1

- Updated nunjucks filter name

## v4.0.0

- Updated dashboard definition
- Updated dashboard visualisation defininition

## v3.32.9

Update to MoJ v3.

## v3.32.8

Consolidate package dependencies.

## v3.24.0

- Section header and footer summary.
- Listless template.

## v3.23.3

Fix HTML tags interfering with Show More component.

## v3.20.0

- Section summaries.

## v3.18.0

- Header and footer page summaries.

## v3.17.0

- Consolidated report requests.

## v3.16.0

- Sectioned list template.
- Icon action list in sync data table.
- Removed redundant dropdown action list and component buttons.

## v3.15.3

- Single component for choosing columns in both journeys.
- Async column section now has loading spinner and "X of Y shown" summary.
- Optional hint on non-mandatory filters.

## v3.15.1 - v3.15.2

- Bookmarking

## v3.14.2

- Make async sorting options mandatory
- Update documentation for Google fonts

## v3.14.1

Abort status updates

## v3.14.0

Added:

- Text filter type.
- Mandatory filter validation.
- Filter text pattern validation.

## v3.9.0

Added Search component.

## v3.7.10

Add definition path to Report List utility methods.

## v3.7.8

Ensure no CSS adversely effects consumer projects

## v3.7.7

Isolate component SASS so that it does not interfere with consumers' site styles.

## v3.7.6

Update integration documentation to avoid Chrome security warnings about inline scripts.

## v3.7.5

Update GovUK dependency.

## v3.7.4

Fix formatting in List Report documentation.

## v3.7.2

Fixed Issue #83 - Inline style violates Content Security Policy directive.

## v3.7.1

Updated publish action to avoid writing to main.

## v3.7.0

Support more word wrapping options, and more field types.

## v3.6.0

- Updated loading state on table view.
- Menu card loading state.
- Total Results count displayed on report list.

## v3.5.7

Avoid reformatting dates that are the product of a formula.

## v3.5.6

Add accessibility testing to CICD and fix highlighted issues.

## v3.5.4

Report List improvements

## v3.5.3

Added changelog.
