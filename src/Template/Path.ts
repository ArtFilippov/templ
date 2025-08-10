import { Template } from './Template';
import * as path from 'path';

export class Path implements Template {
    private seed: string

    constructor(seed: string) {
        this.seed = seed;
    }

    resolve(param: string): string {
        const ext = path.extname(this.seed);
        const dir = path.dirname(this.seed);
        return path.join(dir, `${param}${ext}`);
    }
} 