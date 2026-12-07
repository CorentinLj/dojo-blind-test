import type { PagingObject } from "./PagingObject";
import type { SavedShowObject } from "./SavedShowObject";

export type PagingSavedShowObject = (PagingObject & {
    items?: SavedShowObject[];
});