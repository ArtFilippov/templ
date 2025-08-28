import { CacheResult, Text } from './Text';
import * as path from 'path';
import * as fs from 'fs';

export class FocusDir implements Text {
    private focus: Text

    constructor(focus: Text) {
        this.focus = focus;
    }

    @CacheResult
    async fetch(): Promise<string> {
        const focusPath: string = await this.focus.fetch();
        const isDirectory = fs.statSync(focusPath).isDirectory();
        const targetPath = isDirectory ? focusPath : path.dirname(focusPath);
        return targetPath;
    }
}