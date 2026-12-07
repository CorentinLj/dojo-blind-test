import type { TrackObject } from "./TrackObject";
import type { EpisodeObject } from "./EpisodeObject";

export type QueueObject = {
    currently_playing?: (TrackObject | EpisodeObject);
    queue?: (TrackObject | EpisodeObject)[];
};