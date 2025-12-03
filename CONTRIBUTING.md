# Contributing to @omnidyon/ngx-seo-meta

Thank you for considering contributing to this project!  
All contributions are welcome — code, documentation, tests, ideas, and bug reports.

This document outlines guidelines to help keep the process smooth and productive.

---

## 📌 Before You Begin

- Review the [Code of Conduct](./CODE_OF_CONDUCT.md).
- Ensure you are working on an issue or discussion when contributing new features.
- For major changes, open an issue first to discuss your proposal.

---

## 🛠 Development Setup

1. Fork the repository
2. Clone your fork

   ```bash
   git clone https://github.com/<your-username>/ngx-seo-meta
   cd ngx-seo-meta
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
4. Build the library:

   ```bash
   npm run build ngx-seo-meta
   ```
5. Run tests:
    ```bash
    npm test
    ```

# How to Contribute
### 1. Reporting Bugs

Submit an issue with:

- A clear description
- Steps to reproduce
- Expected vs actual behavior
- Angular version + library version
- Minimal reproduction (if possible)

### 2. Submitting Improvements

If you want to add:

- New SEO metadata types
- Router metadata extraction
- Performance enhancements
- Additional API options

Open an issue describing:
- What you want to add
- Why it’s useful
- Any potential breaking changes

### 3. Pull Requests

PR Requirements:

- Follow the existing code style
- Add tests if applicable
- Update documentation when behavior changes
- Keep PRs focused and minimal

**Commit Message Convention:**
This project uses Conventional Commits:

Examples:
```pgsql
feat: add support for twitter card tags
fix: correct path normalization with trailing slash
chore: update build pipeline
docs: improve README usage examples
```

**Submitting the PR:**
```bash
git checkout -b feat/my-new-feature
# make changes
git commit -m "feat: describe the new feature"
git push origin feat/my-new-feature
```
Open a pull request on GitHub and link any related issues.

## Testing
Tests are located alongside source files.
Use:
```bash
npm test
```
Contributions should not reduce test coverage.

## Publishing (Maintainers Only)

Publishing is automated via GitHub Actions + npm OIDC.

To release:

1. Bump version in:
```bash
projects/seo-meta/package.json
```

2. Commit:
```bash
git commit -am "chore(release): v0.x.x"
```

3. Tag and push:
```bash
git tag v0.x.x
git push origin main --follow-tags
git push origin v0.x.x
```

The GitHub Action will build and publish to npm.