import type { PagingObject } from "./PagingObject";
import type { TrackObject } from "./TrackObject";

export type PagingTrackObject = (PagingObject & {
    items?: TrackObject[];
});