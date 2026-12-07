import type { PagingObject } from "./PagingObject";
import type { SimplifiedChapterObject } from "./SimplifiedChapterObject";

export type PagingSimplifiedChapterObject = (PagingObject & {
    items?: SimplifiedChapterObject[];
});