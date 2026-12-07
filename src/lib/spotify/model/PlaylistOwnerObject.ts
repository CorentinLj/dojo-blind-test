import type { PlaylistUserObject } from "./PlaylistUserObject";

export type PlaylistOwnerObject = (PlaylistUserObject & {
    display_name?: string;
});