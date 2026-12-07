import type { PagingObject } from "./PagingObject";
import type { SimplifiedEpisodeObject } from "./SimplifiedEpisodeObject";

export type PagingSimplifiedEpisodeObject = (PagingObject & {
    items?: SimplifiedEpisodeObject[];
});