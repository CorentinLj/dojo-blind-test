import type { ExternalUrlObject } from "./ExternalUrlObject";
import type { FollowersObject } from "./FollowersObject";
import type { ImageObject } from "./ImageObject";
import type { PlaylistOwnerObject } from "./PlaylistOwnerObject";
import type { PagingPlaylistTrackObject } from "./PagingPlaylistTrackObject";

export type PlaylistObject = {
    collaborative?: boolean;
    description?: string;
    external_urls?: {};
    followers?: {};
    href?: string;
    id?: string;
    images?: ImageObject[];
    name?: string;
    owner?: {};
    public?: boolean;
    snapshot_id?: string;
    tracks?: {};
    type?: string;
    uri?: string;
};