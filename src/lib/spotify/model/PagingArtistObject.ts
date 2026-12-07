import type { PagingObject } from "./PagingObject";
import type { ArtistObject } from "./ArtistObject";

export type PagingArtistObject = (PagingObject & {
    items?: ArtistObject[];
});