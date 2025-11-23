# MyWorkspace

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Added: Angular Material

This workspace now includes optional Angular Material support used by the demo and the dynamic-forms library examples.

- Installed packages: `@angular/material`, `@angular/cdk`, `@angular/animations` (major version aligned with the workspace Angular version).
- The Material prebuilt theme is added to the CLI `styles` array so it is included globally.

If you clone this repo and want to enable Material locally, run:

```bash
npm install
# (if Material not already installed locally)
npm install @angular/material @angular/cdk @angular/animations --save
ng add @angular/material
```

Recommended manual checks after running `ng add`:

- Confirm the theme is present in `angular.json` under the app `styles` array (the repo already adds it).
- Ensure `BrowserAnimationsModule` (or zone-less alternative) is provided to the app. The demo uses `importProvidersFrom(BrowserAnimationsModule)` in `projects/demo/src/app/app.config.ts`.

Notes:

- The dynamic-forms library components were updated to use Angular Material components (e.g. `mat-form-field`, `mat-select`, `mat-radio-button`, `mat-checkbox`, `mat-datepicker`, `mat-button`). If you use the library without Material installed, components will fall back to native styling. Install Material to get the full Material look-and-feel.
- If you prefer a custom theme, replace the prebuilt theme with your SCSS-based theme and configure it in the global styles.
