// Every public asset URL goes through Vite's deploy base.
const BASE = import.meta.env.BASE_URL
export const asset = (p) => `${BASE}${String(p).replace(/^\//, '')}`
