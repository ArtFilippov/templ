import { Source } from './Source';
import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

export class File implements Source {
    private way: string;
    private content: string;

    constructor(way: string, content: string) {
        this.way = way;
        this.content = content;
    }

    save(): void {
        console.log('trying to save file: %s', this.way)
        fs.writeFileSync(this.way, this.content);
        vscode.window.showInformationMessage(`File "${this.way}" created successfully".`);
    }
}