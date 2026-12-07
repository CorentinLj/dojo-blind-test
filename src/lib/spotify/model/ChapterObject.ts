import type { ChapterBase } from "./ChapterBase";
import type { SimplifiedAudiobookObject } from "./SimplifiedAudiobookObject";

export type ChapterObject = (ChapterBase & {
    audiobook: (SimplifiedAudiobookObject);
});