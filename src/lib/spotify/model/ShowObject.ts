import type { ShowBase } from "./ShowBase";
import type { PagingSimplifiedEpisodeObject } from "./PagingSimplifiedEpisodeObject";

export type ShowObject = (ShowBase & {
    episodes: (PagingSimplifiedEpisodeObject);
});