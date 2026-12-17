export function receiveOne(quantity: number): number {
    if (!Number.isSafeInteger(quantity) || quantity < 0 || quantity >= Number.MAX_SAFE_INTEGER) {
        throw new Error('Netinkamas prekės likutis.');
    }

    return quantity + 1;
}

export function issueOne(quantity: number): number | null {
    if (!Number.isSafeInteger(quantity) || quantity < 0) {
        throw new Error('Netinkamas prekės likutis.');
    }

    return quantity === 0 ? null : quantity - 1;
}