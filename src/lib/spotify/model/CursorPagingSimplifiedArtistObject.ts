import type { CursorPagingObject } from "./CursorPagingObject";
import type { ArtistObject } from "./ArtistObject";

export type CursorPagingSimplifiedArtistObject = (CursorPagingObject & {
    items?: ArtistObject[];
});