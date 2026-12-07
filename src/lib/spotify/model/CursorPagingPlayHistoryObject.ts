import type { CursorPagingObject } from "./CursorPagingObject";
import type { PlayHistoryObject } from "./PlayHistoryObject";

export type CursorPagingPlayHistoryObject = (CursorPagingObject & {
    items?: PlayHistoryObject[];
});