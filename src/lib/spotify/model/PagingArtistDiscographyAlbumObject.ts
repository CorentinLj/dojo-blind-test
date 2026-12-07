import type { PagingObject } from "./PagingObject";
import type { ArtistDiscographyAlbumObject } from "./ArtistDiscographyAlbumObject";

export type PagingArtistDiscographyAlbumObject = (PagingObject & {
    items?: ArtistDiscographyAlbumObject[];
});