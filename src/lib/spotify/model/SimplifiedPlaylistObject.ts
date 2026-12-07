import type { ExternalUrlObject } from "./ExternalUrlObject";
import type { ImageObject } from "./ImageObject";
import type { PlaylistOwnerObject } from "./PlaylistOwnerObject";
import type { PlaylistTracksRefObject } from "./PlaylistTracksRefObject";

export type SimplifiedPlaylistObject = {
    collaborative?: boolean;
    description?: string;
    external_urls?: {};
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