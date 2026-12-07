import type { TrackObject } from "./TrackObject";
import type { ContextObject } from "./ContextObject";

export type PlayHistoryObject = {
    track?: (TrackObject);
    played_at?: string;
    context?: (ContextObject);
};