import type { PagingObject } from "./PagingObject";
import type { SavedAlbumObject } from "./SavedAlbumObject";

export type PagingSavedAlbumObject = (PagingObject & {
    items?: SavedAlbumObject[];
});