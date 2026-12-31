# Calculator: a beginner-friendly tour

This project is a small single-page calculator made with Vite, React, TypeScript, and MUI (Material UI). It supports addition, subtraction, multiplication, and division. The code favors explicit, familiar steps over clever abstractions.

## 1. Get oriented

The files you will spend the most time in are:

| File | What it does |
| --- | --- |
| `src/App.tsx` | The page, calculator state, and button event handlers |
| `src/calculator.ts` | The four arithmetic operations and their input/error checks |
| `src/calculator.test.ts` | Focused tests for arithmetic and edge cases |
| `src/App.css` | Calculator-specific layout, colors, and responsive styles |
| `src/index.css` | A few global page defaults |
| `src/main.tsx` | Creates the React root and renders `App` |
| `index.html` | The HTML shell into which React renders |
| `vite.config.ts` | Vite's development/build configuration |

The app is intentionally split at the simplest useful seam: the arithmetic is a plain TypeScript function, while `App.tsx` handles the screen and user interaction.

## 2. Install and run it locally

Install a current Node.js LTS release, then open a terminal in the project folder and run:

```sh
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in a browser. Changes to source files appear quickly because Vite uses hot module replacement.

Other useful commands:

```sh
npm test       # Run the focused calculator tests once
npm run build  # Type-check and create the production site in dist/
npm run preview # Serve the production build locally
```

`npm run preview` is useful after `npm run build`; it lets you inspect the generated site without deploying it.

## 3. Follow one calculation through the code

1. `App` uses React's `useState` hook to remember the display text, the first number, the pending operator, whether it is waiting for a new number, and any error message.
2. Each MUI `Button` calls a small event handler. For example, a digit button calls `enterDigit('7')`.
3. Pressing an operator saves the displayed number. Pressing another operator after entering a second number first calculates the pending operation, so chains such as `2 + 3 + 4` work left to right.
4. Pressing `=` calls the plain `calculate` function from `src/calculator.ts`.
5. `calculate` rejects invalid numbers, division by zero, and results outside JavaScript's finite-number range. It rounds to 12 significant digits to hide common display artifacts such as `0.1 + 0.2` appearing as `0.30000000000000004`.
6. On an error, the display shows `Error` and the status line explains why. Entering a digit starts a fresh calculation; `Clear` resets every piece of calculator state.

The decimal point is stored as text while the person is typing. This matters because the intermediate input `2.` is meaningful to the user even though converting it to a number would lose the trailing decimal point.

## 4. React and TypeScript, using WPF/C# concepts

- **React component:** `App` is a function that returns a description of the UI (JSX). Think of it as a view whose output is recalculated from its current state.
- **JSX:** The markup-like code in the `return` is TypeScript with XML-like syntax. `{display}` inserts a JavaScript expression into the UI.
- **State:** `useState` is the component's small, local state store. Calling a setter asks React to render again. It is not a mutable field that can be changed in place.
- **Event handlers:** `onClick={clear}` or `onClick={() => enterDigit('7')}` connect user actions to functions, much like wiring a button's `Click` event in WPF.
- **Props:** Values such as `variant="contained"` and `onClick={clear}` are inputs passed to a MUI `Button`, similar in spirit to setting a control's properties.
- **Types:** `Operator` is a union type (`'+' | '-' | '*' | '/'`), so TypeScript prevents unrelated strings from being used as operators. `number | null` says that a stored number can be absent.
- **CSS:** `App.css` styles page structure and calculator keys; `index.css` handles global defaults. CSS Grid lays out the keypad. The `.MuiButton-root` selectors refine MUI's base button styles.
- **MUI:** MUI provides accessible, themeable React controls such as `Button`, `Paper`, and `Typography`. The browser still renders ordinary HTML elements; MUI supplies the React components and their styling behavior.
- **Vite:** Vite is the development server and production bundler. `npm run build` type-checks the app and bundles static files into `dist/`.

This comparison is only a guide: React's render/state model is not exactly the same as WPF's XAML, dependency properties, or binding engine.

## 5. Read and run the tests

`src/calculator.test.ts` checks each operator, a common decimal precision case, division by zero, invalid input, and an overflowing result. The arithmetic function can be tested without rendering a browser UI, which keeps these first tests short and direct.

Run `npm test` after changing the calculation function. If you later change how buttons and display interact, consider adding UI tests as a separate learning step.

## 6. Git and TFS/Azure DevOps terminology

Names and workflows vary by team, but this rough mapping helps:

| Git/GitHub term | Rough TFS/Azure DevOps equivalent |
| --- | --- |
| Repository (repo) | Team Project's source-control repository |
| Commit | A changeset/check-in (Git commits are local until pushed) |
| Branch | A branch |
| Push | Publish local commits to the remote server |
| Pull request (PR) | A pull request/code review before merging |
| Merge | Complete/merge a pull request |
| GitHub Actions | Azure Pipelines or another CI workflow |

Git is distributed: a local commit is saved in your local repository. `git push` sends it to a remote such as GitHub. A pull request is a review/merge proposal, not the same thing as pushing.

## 7. Create a GitHub repository and push

These steps only prepare instructions; no repository is created by this project.

1. Sign in to GitHub and choose **New repository**. Give it a name such as `Calculator`. Choose public or private deliberately.
2. Since this folder already contains project files, do not have GitHub initialize the repository with a README, license, or `.gitignore`; that avoids an unrelated first-commit merge.
3. In a terminal in this folder, initialize Git and make the first commit:

   ```sh
   git init -b main
   git add .
   git commit -m "Create beginner-friendly calculator app"
   ```

4. GitHub shows the new repository's HTTPS or SSH address. Add that address as `origin` (replace the example URL), then push:

   ```sh
   git remote add origin https://github.com/YOUR-ACCOUNT/Calculator.git
   git push -u origin main
   ```

If you already initialized Git, do not repeat `git init`; check `git status` and `git remote -v` first. For authentication, follow GitHub's current instructions for GitHub CLI, browser sign-in, or SSH keys; do not put a password or token in the remote URL.

## 8. Deploy to an Azure Static Web App

For this Vite app, the static build output is `dist/`. Azure Static Web Apps commonly has a Free plan suitable for learning and small projects, but plan limits, regional availability, included features, and prices can change. **Check the current Azure Static Web Apps pricing page and your selected region before creating a resource.** A free plan is not a promise that every associated service or optional feature is free.

1. Push the working code to GitHub and confirm the production build succeeds with `npm run build`.
2. Sign in to the Azure portal. Create a **Static Web App** resource (the portal's wording can change). Select the subscription/resource group and region you want, then select the Free plan if it is currently offered and fits your needs.
3. Choose GitHub as the source and authorize/select the account, repository, and branch. Azure can add a GitHub Actions workflow to build and deploy the app when you push to that branch.
4. For the build configuration, use the Vite values:
   - Build preset: **Custom** (or the closest current option)
   - App location: `/`
   - API location: leave blank (this app has no API)
   - Output location: `dist`
   - Build command, if requested: `npm run build`
5. Review the generated workflow and its repository/branch settings. Wait for the GitHub Actions run to succeed, then open the URL shown for the Static Web App.
6. Later pushes to the configured branch normally trigger another deployment. To stop using the resource, delete it in Azure and verify any related resources or charges in the portal.

Azure's portal and workflow generator may label or arrange these settings differently over time. Follow the current portal prompts and Microsoft's current Static Web Apps documentation if the labels do not match this guide.
