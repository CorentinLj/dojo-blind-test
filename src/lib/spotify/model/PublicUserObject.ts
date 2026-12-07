import type { ExternalUrlObject } from "./ExternalUrlObject";
import type { FollowersObject } from "./FollowersObject";
import type { ImageObject } from "./ImageObject";

export type PublicUserObject = {
    display_name?: string;
    external_urls?: {};
    followers?: {};
    href?: string;
    id?: string;
    images?: ImageObject[];
    type?: string;
    uri?: string;
};