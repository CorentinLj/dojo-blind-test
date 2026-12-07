import type { AudiobookBase } from "./AudiobookBase";
import type { PagingSimplifiedChapterObject } from "./PagingSimplifiedChapterObject";

export type AudiobookObject = (AudiobookBase & {
    chapters: (PagingSimplifiedChapterObject);
});