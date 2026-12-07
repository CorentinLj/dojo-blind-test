import type { ExternalUrlObject } from "./ExternalUrlObject";
import type { ImageObject } from "./ImageObject";
import type { ResumePointObject } from "./ResumePointObject";
import type { EpisodeRestrictionObject } from "./EpisodeRestrictionObject";

export type EpisodeBase = {
    audio_preview_url: string;
    description: string;
    html_description: string;
    duration_ms: number;
    explicit: boolean;
    external_urls: (ExternalUrlObject);
    href: string;
    id: string;
    images: ImageObject[];
    is_externally_hosted: boolean;
    is_playable: boolean;
    language?: string;
    languages: string[];
    name: string;
    release_date: string;
    release_date_precision: string;
    resume_point: (ResumePointObject);
    type: string;
    uri: string;
    restrictions?: (EpisodeRestrictionObject);
};