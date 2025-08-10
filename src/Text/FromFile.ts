import { Text } from './Text';
import * as fs from 'fs';

export class FromFile implements Text {
    private way: string;

    constructor(way: string) {
        this.way = way;
    }

    async fetch(): Promise<string> {
        const content = await fs.promises.readFile(this.way, 'utf-8');
        return content;
    }
}