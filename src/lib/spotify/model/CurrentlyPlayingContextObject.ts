import type { DeviceObject } from "./DeviceObject";
import type { ContextObject } from "./ContextObject";
import type { TrackObject } from "./TrackObject";
import type { EpisodeObject } from "./EpisodeObject";
import type { DisallowsObject } from "./DisallowsObject";

export type CurrentlyPlayingContextObject = {
    device?: (DeviceObject);
    repeat_state?: string;
    shuffle_state?: boolean;
    context?: (ContextObject);
    timestamp?: number;
    progress_ms?: number;
    is_playing?: boolean;
    item?: (TrackObject | EpisodeObject);
    currently_playing_type?: string;
    actions?: (DisallowsObject);
};