import { doc, getDocFromServer, runTransaction, serverTimestamp, collection } from 'firebase/firestore';
import { auth, db } from './firebase';
import { issueOne, receiveOne } from '../warehouse/stock';

export type WarehouseProduct = {
    name: string;
    description: string;
    quantity: number;
};

function getProductRef(code: string) {
    const productId = `qr-${encodeURIComponent(code)}`;

    if (!code || productId.length > 1500) {
        throw new Error('Netinkamas prekės kodas.');
    }

    return doc(db, 'products', productId);
}

export async function findProductByCode(code: string): Promise<WarehouseProduct | null> {

    const product = await getDocFromServer(getProductRef(code)); //dokumento nuskaitymas
    if (!product.exists()) {
        return null;
    }

    const { name, description, quantity } = product.data();

    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 0) {
        throw new Error('Netinkamas prekės likutis.');
    }

    return {
        name: typeof name === 'string' ? name : code,
        description: typeof description === 'string' ? description : '',
        quantity,
    };
}

export async function receiveExistingProduct(code: string): Promise<number> {
    const employeeId = auth.currentUser?.uid;

    if (!employeeId) {
        throw new Error('Pirmiausia prisijunk.');
    }

    const productRef = getProductRef(code);

    return runTransaction(db, async (transaction) => { //priemimo transakcija
        const product = await transaction.get(productRef);

        if (!product.exists()) {
            throw new Error('Prekė nerasta.');
        }

        const quantity = receiveOne(product.data().quantity);

        transaction.update(productRef, {
            quantity,
            lastReceivedAt: serverTimestamp(),
            lastReceivedBy: employeeId,
        });

        return quantity;
    });
}

export async function registerAndReceiveProduct(
    code: string,
    name: string,
    description: string,
): Promise<void> {
    const employeeId = auth.currentUser?.uid;

    if (!employeeId) {
        throw new Error('Pirmiausia prisijunk.');
    }

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName || !trimmedDescription) {
        throw new Error('Įvesk prekės pavadinimą ir aprašymą.');
    }

    const productRef = getProductRef(code);

    await runTransaction(db, async (transaction) => {
        const existing = await transaction.get(productRef);

        if (existing.exists()) {
            throw new Error('Šis kodas jau registruotas.');
        }

        transaction.set(productRef, { //prekes sukurimas
            code,
            name: trimmedName,
            description: trimmedDescription,
            quantity: receiveOne(0),
            lastReceivedAt: serverTimestamp(),
            lastReceivedBy: employeeId,
        });
    });
}

export async function issueExistingProduct(code: string): Promise<number> {
    const employeeId = auth.currentUser?.uid;

    if (!employeeId) {
        throw new Error('Pirmiausia prisijunk.');
    }

    const productRef = getProductRef(code);
    const issueRef = doc(collection(db, 'issuedProducts'));

    return runTransaction(db, async (transaction) => {
        const product = await transaction.get(productRef);

        if (!product.exists()) {
            throw new Error('Prekė nerasta.');
        }

        const { name, quantity } = product.data();
        const nextQuantity = issueOne(quantity); //tikrina likuti

        if (nextQuantity === null) {
            throw new Error('Prekės likutis lygus nuliui.');
        }

        transaction.update(productRef, {
            quantity: nextQuantity,
            lastIssueId: issueRef.id,
        });

        transaction.set(issueRef, { //update issued product info
            productId: productRef.id,
            code,
            name: typeof name === 'string' ? name : code,
            issuedAt: serverTimestamp(),
            issuedBy: employeeId,
        });

        return nextQuantity;
    });
}