// Every public asset URL goes through the deploy base (e.g. /YOUR-REPO-NAME/).
const BASE = import.meta.env.BASE_URL
export const asset = (p) => `${BASE}${String(p).replace(/^\//, '')}`
