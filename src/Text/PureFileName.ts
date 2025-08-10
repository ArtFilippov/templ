import { Text } from './Text';

export class PureFileName implements Text {
    private way: string

    constructor(way: string) {
        this.way = way;
    }

    async fetch(): Promise<string> {
        const nameExt = this.way.split('/').pop() || this.way.split('\\').pop();
        const name = nameExt?.split('.').slice(0, -1).join('.');
        if (!name) {
            throw Error("Can not extract the name");
        }
        return name;
    }
}