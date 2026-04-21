# Playwright Framework

This project is a Playwright framework designed for automated testing of web applications. It provides a structured approach to writing tests using TypeScript and Playwright.

## Project Structure

```
playwright-framework
├── src
│   ├── tests
│   │   ├── example.spec.ts       # Sample test case using Playwright
│   │   └── pages
│   │       └── basePage.ts       # Base class for page objects
│   └── config
│       └── playwright.config.ts   # Configuration for Playwright
├── package.json                   # npm configuration file
├── tsconfig.json                  # TypeScript configuration file
├── playwright.config.ts            # Global Playwright configuration
└── README.md                      # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd playwright-framework
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the tests:**
   ```
   npx playwright test
   ```

## Usage

- The `src/tests/example.spec.ts` file contains example test cases. You can add your own test scenarios by creating new `.spec.ts` files in the `tests` directory.
- The `src/tests/pages/basePage.ts` file provides a base class for creating page objects. Extend this class to create specific page objects for your application.
- Modify the `src/config/playwright.config.ts` file to customize Playwright settings according to your testing needs.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.