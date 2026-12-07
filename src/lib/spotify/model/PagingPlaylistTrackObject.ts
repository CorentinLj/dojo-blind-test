import type { PagingObject } from "./PagingObject";
import type { PlaylistTrackObject } from "./PlaylistTrackObject";

export type PagingPlaylistTrackObject = (PagingObject & {
    items?: PlaylistTrackObject[];
});