import type { PagingObject } from "./PagingObject";
import type { SimplifiedTrackObject } from "./SimplifiedTrackObject";

export type PagingSimplifiedTrackObject = (PagingObject & {
    items?: SimplifiedTrackObject[];
});