import type { AlbumBase } from "./AlbumBase";
import type { SimplifiedArtistObject } from "./SimplifiedArtistObject";
import type { PagingSimplifiedTrackObject } from "./PagingSimplifiedTrackObject";
import type { CopyrightObject } from "./CopyrightObject";
import type { ExternalIdObject } from "./ExternalIdObject";

export type AlbumObject = (AlbumBase & {
    artists?: SimplifiedArtistObject[];
    tracks?: (PagingSimplifiedTrackObject);
    copyrights?: CopyrightObject[];
    external_ids?: (ExternalIdObject);
    genres?: string[];
    label?: string;
    popularity?: number;
});