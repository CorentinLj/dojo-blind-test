import type { SimplifiedAlbumObject } from "./SimplifiedAlbumObject";
import type { ArtistObject } from "./ArtistObject";
import type { ExternalIdObject } from "./ExternalIdObject";
import type { ExternalUrlObject } from "./ExternalUrlObject";
import type { LinkedTrackObject } from "./LinkedTrackObject";
import type { TrackRestrictionObject } from "./TrackRestrictionObject";

export type TrackObject = {
    album?: {};
    artists?: ArtistObject[];
    available_markets?: string[];
    disc_number?: number;
    duration_ms?: number;
    explicit?: boolean;
    external_ids?: {};
    external_urls?: {};
    href?: string;
    id?: string;
    is_playable?: boolean;
    linked_from?: {};
    restrictions?: {};
    name?: string;
    popularity?: number;
    preview_url?: string;
    track_number?: number;
    type?: string;
    uri?: string;
    is_local?: boolean;
};