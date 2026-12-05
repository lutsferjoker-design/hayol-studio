export interface SavedImage {
  id: string;
  title: string;
  prompt: string;
  svg: string;
  createdAt: string;
  model: string;
  source: 'ai-draw' | 'catalog' | 'manual';
}

const DATABASE_NAME = 'stickman-studio-gallery';
const STORE_NAME = 'images';
const DATABASE_VERSION = 1;

function openGalleryDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt');
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Rasmlar bazasini ochib bo‘lmadi.'));
    request.onblocked = () => reject(new Error('Rasmlar bazasi boshqa ochiq sahifa tomonidan bloklangan.'));
  });
}

async function runGalleryRequest<T>(operation: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await openGalleryDatabase();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction(STORE_NAME, 'readwrite');
      const request = operation(transaction.objectStore(STORE_NAME));
      let result: T;
      request.onsuccess = () => { result = request.result; };
      request.onerror = () => reject(request.error ?? new Error('Rasm galereyasi so‘rovi bajarilmadi.'));
      transaction.oncomplete = () => resolve(result);
      transaction.onerror = () => reject(transaction.error ?? new Error('Rasm galereyasiga yozib bo‘lmadi.'));
      transaction.onabort = () => reject(transaction.error ?? new Error('Rasm galereyasi amali bekor qilindi.'));
    });
  } finally {
    database.close();
  }
}

export async function listSavedImages(): Promise<SavedImage[]> {
  const records = await runGalleryRequest<SavedImage[]>((store) => store.getAll());
  return records.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function saveImageToGallery(
  image: Omit<SavedImage, 'id' | 'createdAt'>
): Promise<IDBValidKey> {
  const record: SavedImage = {
    ...image,
    id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    createdAt: new Date().toISOString(),
  };
  return runGalleryRequest<IDBValidKey>((store) => store.add(record));
}

export function deleteSavedImage(id: string): Promise<undefined> {
  return runGalleryRequest<undefined>((store) => store.delete(id));
}
