export interface Text {
    fetch(): Promise<string>
}

export function CacheResult(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    const cacheKey: symbol = Symbol(`__cache_${propertyKey}`);

    descriptor.value = async function (this: { [key: symbol]: any }, ...args: any[]) {
        if (!this[cacheKey]) {
            this[cacheKey] = await originalMethod.apply(this, args);
        }
        return this[cacheKey];
    };

    return descriptor;
}