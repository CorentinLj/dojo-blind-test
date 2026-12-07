import type { PagingObject } from "./PagingObject";
import type { SavedEpisodeObject } from "./SavedEpisodeObject";

export type PagingSavedEpisodeObject = (PagingObject & {
    items?: SavedEpisodeObject[];
});