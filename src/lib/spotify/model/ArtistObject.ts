import type { ExternalUrlObject } from "./ExternalUrlObject";
import type { FollowersObject } from "./FollowersObject";
import type { ImageObject } from "./ImageObject";

export type ArtistObject = {
    external_urls?: (ExternalUrlObject);
    followers?: (FollowersObject);
    genres?: string[];
    href?: string;
    id?: string;
    images?: ImageObject[];
    name?: string;
    popularity?: number;
    type?: "artist";
    uri?: string;
};