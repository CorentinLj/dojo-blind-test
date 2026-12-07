import type { ContextObject } from "./ContextObject";
import type { DisallowsObject } from "./DisallowsObject";

export type CurrentlyPlayingObject = {
    context?: ContextObject;
    timestamp?: number;
    progress_ms?: number;
    is_playing?: boolean;
    item?: ;
    currently_playing_type?: string;
    actions?: DisallowsObject;
};