import { CacheResult, Text } from './Text';
import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

export class Focus implements Text {

    constructor() {
    }

    @CacheResult
    async fetch(): Promise<string> {
        const selectedFiles = vscode.window.activeTextEditor
            ? [vscode.window.activeTextEditor.document.uri]
            : vscode.workspace.workspaceFolders;
        if (!selectedFiles || selectedFiles.length === 0) {
            throw Error('No folder or file is selected.');
        }
        const selectedUriOrFolder = selectedFiles[0];
        let path: string;
        if ('fsPath' in selectedUriOrFolder) {
            path = selectedUriOrFolder.fsPath;
        } else {
            path = selectedUriOrFolder.uri.fsPath;
        }
        return path;
    }
}