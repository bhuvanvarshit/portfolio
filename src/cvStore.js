/*
  Keeps an uploaded CV in this browser (IndexedDB), so the Download CV button can use it.
  It is saved only on the device that uploaded it. Other visitors get the PDF that is
  published with the site (public/resume/...). Every call can fail (private windows,
  blocked storage), so callers wrap them in try/catch.
*/
const DB_NAME = 'portfolio';
const STORE = 'files';
const KEY = 'cv';

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run(mode, action) {
  const db = await openDb();
  try {
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const request = action(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(request ? request.result : undefined);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export const saveCv = (file) => run('readwrite', (s) => s.put({ blob: file, name: file.name }, KEY));
export const loadCv = () => run('readonly', (s) => s.get(KEY));
export const clearCv = () => run('readwrite', (s) => s.delete(KEY));
