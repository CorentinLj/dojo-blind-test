import type { EpisodeBase } from "./EpisodeBase";
import type { SimplifiedShowObject } from "./SimplifiedShowObject";

export type EpisodeObject = (EpisodeBase & {
    show: (SimplifiedShowObject);
});