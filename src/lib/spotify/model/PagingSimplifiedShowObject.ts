import type { PagingObject } from "./PagingObject";
import type { SimplifiedShowObject } from "./SimplifiedShowObject";

export type PagingSimplifiedShowObject = (PagingObject & {
    items?: SimplifiedShowObject[];
});