import type { PagingObject } from "./PagingObject";
import type { SimplifiedPlaylistObject } from "./SimplifiedPlaylistObject";

export type PagingPlaylistObject = (PagingObject & {
    items?: SimplifiedPlaylistObject[];
});