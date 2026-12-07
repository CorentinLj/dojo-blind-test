import type { ExternalUrlObject } from "./ExternalUrlObject";
import type { FollowersObject } from "./FollowersObject";
import type { ImageObject } from "./ImageObject";
import type { PlaylistOwnerObject } from "./PlaylistOwnerObject";
import type { PagingPlaylistTrackObject } from "./PagingPlaylistTrackObject";

export type PlaylistObject = {
    collaborative?: boolean;
    description?: string;
    external_urls?: (ExternalUrlObject);
    followers?: (FollowersObject);
    href?: string;
    id?: string;
    images?: ImageObject[];
    name?: string;
    owner?: (PlaylistOwnerObject);
    public?: boolean;
    snapshot_id?: string;
    tracks?: (PagingPlaylistTrackObject);
    type?: string;
    uri?: string;
};