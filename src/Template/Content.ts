import { Template } from './Template';
import * as path from 'path';

export class Content implements Template {
    private seed: string;
    private from: string;

    constructor(seed: string, from: string) {
        this.seed = seed;
        this.from = from;
    }

    resolve(param: string): string {
        const regex = new RegExp(this.from, 'g');
        return this.seed.replace(regex, param);
    }
} 