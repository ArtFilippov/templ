import { CacheResult, Text } from './Text';
import * as path from 'path';
import * as fs from 'fs/promises';

export class FocusFile implements Text {
    private focus: Text;

    constructor(focus: Text) {
        this.focus = focus;
    }

    @CacheResult
    async fetch(): Promise<string> {
        const focusPath: string = await this.focus.fetch();

        try {
            const stats = await fs.stat(focusPath);

            if (!stats.isFile()) {
                throw new Error(`Expected a file, but got a directory: ${focusPath}`);
            }

            return focusPath;
        } catch (error) {
            const nodeError = error as NodeJS.ErrnoException;
            if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
                throw new Error(`Path does not exist: ${focusPath}`);
            }
            throw error;
        }
    }
}