import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';
import { Focus } from './Text/Focus';
import { FocusDir } from './Text/FocusDir';
import { FocusFile } from './Text/FocusFile';
import { TextFromInput } from './Text/TextFromInput';
import { File } from './Source/File';
import { FromFile } from './Text/FromFile';
import { Content } from './Template/Content';
import { Path } from './Template/Path';
import { PureFileName } from './Text/PureFileName';

export function activate(context: vscode.ExtensionContext) {

    console.log('Congratulations, your extension "templ" is now active!');

    const createFromTemplateCommand = vscode.commands.registerCommand('templ.newSrc', async () => {
        try {
            const dir: string = await new FocusDir(
                new Focus()
            ).fetch();

            const name: string = await new TextFromInput(
                'Enter the name of the Class to create',
                'Class'
            ).fetch();

            const files = fs.readdirSync(path.join(dir, '.templates'));
            files.forEach(async (file) => {
                const filePath = path.join(dir, '.templates', file);
                if (fs.statSync(filePath).isFile()) {
                    new File(
                        new Path(
                            path.join(dir, file)
                        ).resolve(name),
                        new Content(
                            await new FromFile(
                                path.join(dir, '.templates', file)
                            ).fetch(),
                            await new PureFileName(
                                file
                            ).fetch()
                        ).resolve(name)
                    ).save();
                }
            });
        } catch (error) {
            if (error instanceof Error) {
                vscode.window.showErrorMessage(`Failed to create file: ${error.message}`);
            } else {
                vscode.window.showErrorMessage(`Failed to create file: unknown`);
            }
        }
    });

    context.subscriptions.push(createFromTemplateCommand);


    const createTemplatesDir = vscode.commands.registerCommand('templ.templates', async () => {
        try {
            const dir: string = path.join(
                await new FocusDir(
                    new Focus()
                ).fetch(),
                '.templates'
            );

            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir);
            }
        } catch (error) {
            if (error instanceof Error) {
                vscode.window.showErrorMessage(`Failed to create .templates: ${error.message}`);
            } else {
                vscode.window.showErrorMessage(`Failed to create .templates: unknown`);
            }
        }
    });

    const fromFocus = vscode.commands.registerCommand('templ.fromFocus', async () => {
        try {
            const focus = new Focus();

            const focusFileNoExt: string = await new PureFileName(
                await new FocusFile(
                    focus
                ).fetch()
            ).fetch();

            const dir: string = await new FocusDir(
                focus
            ).fetch();

            const name: string = await new TextFromInput(
                'Enter the name of the Class to create',
                'Class'
            ).fetch();

            const files = fs.readdirSync(dir);
            files.forEach(async (file) => {
                const filePath = path.join(dir, file);
                const fileNoExt = await new PureFileName(file).fetch();
                if (fileNoExt === focusFileNoExt && fs.statSync(filePath).isFile()) {
                    new File(
                        new Path(
                            path.join(dir, file)
                        ).resolve(name),
                        new Content(
                            await new FromFile(
                                path.join(dir, file)
                            ).fetch(),
                            fileNoExt
                        ).resolve(name)
                    ).save();
                }
            });
        } catch (error) {
            if (error instanceof Error) {
                vscode.window.showErrorMessage(`Failed to create file: ${error.message}`);
            } else {
                vscode.window.showErrorMessage(`Failed to create file: unknown`);
            }
        }
    });

    context.subscriptions.push(fromFocus);
}

// This method is called when your extension is deactivated
export function deactivate() { }
