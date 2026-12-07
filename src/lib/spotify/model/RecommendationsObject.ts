import type { RecommendationSeedObject } from "./RecommendationSeedObject";
import type { TrackObject } from "./TrackObject";

export type RecommendationsObject = {
    seeds: RecommendationSeedObject[];
    tracks: TrackObject[];
};