import type { PlaylistUserObject } from "./PlaylistUserObject";
import type { TrackObject } from "./TrackObject";
import type { EpisodeObject } from "./EpisodeObject";

export type PlaylistTrackObject = {
    added_at?: string;
    added_by?: (PlaylistUserObject);
    is_local?: boolean;
    track?: (TrackObject | EpisodeObject);
};