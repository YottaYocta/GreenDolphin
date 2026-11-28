/// <reference types="youtube" />
import type { LinearGain } from "../audio";
import type { DurationSeconds, Output, Player } from "../core";

declare global {
  interface Window {
    YT?: typeof YT;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export type VideoLookup = { title: string } | { error: string };

export interface YouTubeOutput extends Output {
  readonly duration: DurationSeconds;
  setVolume(gain: LinearGain): void;
  follow(player: Player): () => void;
}

export interface EmbedEvents {
  onReady(output: YouTubeOutput): void;
  onError(message: string): void;
}

export interface YouTube {
  parseVideoId(input: string): string | null;
  lookupVideo(videoId: string): Promise<VideoLookup>;
  embed(host: HTMLElement, videoId: string, events: EmbedEvents): () => void;
}
