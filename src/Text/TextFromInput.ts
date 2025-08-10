import { Text } from './Text';
import * as vscode from 'vscode';

export class TextFromInput implements Text {
    private prompt: string;
    private placeholder: string;

    constructor(prompt: string, placeholder: string) {
        this.prompt = prompt;
        this.placeholder = placeholder;
    }

    async fetch(): Promise<string> {
        const fileName = await vscode.window.showInputBox({
            prompt: this.prompt,
            placeHolder: this.placeholder,
        });

        if (!fileName) {
            throw Error("no input");
        }

        return fileName;
    }
}