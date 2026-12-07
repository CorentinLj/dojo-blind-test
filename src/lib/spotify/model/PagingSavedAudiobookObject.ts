import type { PagingObject } from "./PagingObject";
import type { SavedAudiobookObject } from "./SavedAudiobookObject";

export type PagingSavedAudiobookObject = (PagingObject & {
    items?: SavedAudiobookObject[];
});