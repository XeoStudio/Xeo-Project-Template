_# Xeo-Project-Template

<p align="center">
  <img src="https://raw.githubusercontent.com/xeo-studio/Xeo-Project-Template/main/assets/logo.png" alt="Xeo-Project-Template Logo" width="150"/>
</p>

<p align="center">
  A powerful and customizable CLI tool for scaffolding new projects with modern best practices. Built by **xeo studio**.
</p>

---

## Overview

**Xeo-Project-Template** is a command-line interface (CLI) tool designed to streamline the process of starting new software projects. It provides a collection of pre-configured templates for various project types, allowing developers to bypass the tedious setup and focus on what matters: coding.

Whether you're building a Node.js API, a React frontend, or a Python backend, this tool ensures your project starts with a solid foundation, including essential configuration files, directory structures, and boilerplate code.

## Features

- **Interactive CLI:** An easy-to-use interactive interface to guide you through project creation.
- **Multiple Templates:** Out-of-the-box support for common project types:
  - `node-api`: A basic Node.js API with Express.
  - *More templates coming soon!* (e.g., React App, Python/Flask, etc.)
- **Customizable:** Easily extendable to add your own custom project templates.
- **Best Practices:** Scaffolds projects with recommended configurations like `.gitignore`, `README.md`, and more.

## Installation

To use `Xeo-Project-Template`, you need to have Node.js and npm installed. You can then install the tool globally via npm:

```bash
npm install -g xeo-project-template
```

## Usage

Using the tool is simple. Just run the `create` command:

```bash
xeo-template create <project-name>
```

If you don't provide a project name, the tool will prompt you for one.

### Interactive Mode

1.  **Run the command:**
    ```bash
    xeo-template create
    ```

2.  **Enter the project name:**
    ```
    ? Enter the project name: my-new-app
    ```

3.  **Select a template:**
    ```
    ? Select a project template:
    ❯ node-api - Basic Node.js API structure with Express
    ```

The tool will then create a new directory with the specified project name and scaffold the project based on your selected template.

## Contributing

Contributions are welcome! If you have ideas for new features, templates, or improvements, please open an issue or submit a pull request on our [GitHub repository](https://github.com/xeo-studio/Xeo-Project-Template).

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

*Copyright (c) 2025 xeo studio. All rights reserved.*_
