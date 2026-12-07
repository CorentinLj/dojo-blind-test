import type { AlbumBase } from "./AlbumBase";
import type { SimplifiedArtistObject } from "./SimplifiedArtistObject";

export type SimplifiedAlbumObject = (AlbumBase & {
    artists: SimplifiedArtistObject[];
});