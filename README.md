# templ (Templates Local) - VS Code Extension

## Description

**templ (Templates Local)** is a convenient extension for Visual Studio Code that automates the process of creating source files based on templates. With this extension, you can easily organize templates in a local `.templates` folder within a module containing similar components and generate a set of source files for new classes or modules with just a few commands.

## Features

- **Create `.templates` folder:** The extension automatically creates a `.templates` folder in the local directory of a module containing similar components.
- **Use templates:** You can store source file templates in the `.templates` folder.
- **Generate source files:** Using the extension's command, you can input the name of a new class, and it will generate a set of source files based on the templates.
- **Convenience and speed:** Simplifies the process of creating new classes, modules, or other structures, saving you time.

## Usage

### Case 1: Creating source files for a new class or module
This case is used when you want to create a new set of source files for a class by manually specifying its name.

#### Step 1: Setting up templates
1. Navigate to the module folder containing similar components.
2. Run the command `templ: create templ folder`.
3. A `.templates` folder will appear in the current module directory.
4. Add the template files you want to use for generating source files to this folder.

#### Step 2: Generating source files
1. Open the command palette in VS Code (`Ctrl+Shift+P`) and run the command `templ: create sources`.
2. Enter the name of the new class or module.
3. The extension will automatically create a set of files based on the templates in the `.templates` folder.

---

### Case 2: Creating source files based on a focus file
This case is used when you want to generate source files using an existing file as a "focus".

1. Open the file you want to use as the "focus" (e.g., `MyComponent.js`).
2. Open the command palette in VS Code (`Ctrl+Shift+P`) and run the command `templ: create sources from focus`.
3. The extension will automatically create a set of files based on the templates in the `.templates` folder, using the name of the focus file (e.g., `MyComponent`) for the new files.

---

### Example
If the `.templates` folder contains the following files:
- `class.template.js`
- `class.template.css`

And you input the name of the new class `MyComponent`, the extension will create the following files:
- `MyComponent.js`
- `MyComponent.css`

## Commands

- `templ: create templ folder` — Creates a `.templates` folder in the local module directory.
- `templ: create sources` — Generates source files based on templates.

## Requirements

- Visual Studio Code version 1.60 or higher.
- Node.js (if required for template functionality).

## License

The extension is distributed under the MIT license. You are free to use, modify, and distribute it.

---

With **templ (Templates Local)**, you can significantly speed up your