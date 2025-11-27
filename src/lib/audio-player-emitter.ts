'use client';

import type { AudexAsset } from "./types";

// Define the shape of the audio events and their payloads
interface AudioPlayerEvents {
  play: (sourceId: string, asset: AudexAsset) => void;
  pause: (sourceId: string) => void;
  stop: (sourceId: string) => void;
}

type EventName = keyof AudioPlayerEvents;
type Listener<T extends EventName> = AudioPlayerEvents[T];

class AudioPlayerEmitter {
  private listeners: { [K in EventName]?: Listener<K>[] } = {};

  on<T extends EventName>(event: T, listener: Listener<T>): void {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    (this.listeners[event] as Listener<T>[]).push(listener);
  }

  off<T extends EventName>(event: T, listener: Listener<T>): void {
    if (!this.listeners[event]) {
      return;
    }
    this.listeners[event] = (this.listeners[event] as Listener<T>[]).filter(
      (l) => l !== listener
    );
  }

  emit<T extends EventName>(event: T, ...args: Parameters<Listener<T>>): void {
    if (!this.listeners[event]) {
      return;
    }
    (this.listeners[event] as Function[]).forEach((listener) => {
      listener(...args);
    });
  }
}

export const audioPlayerEmitter = new AudioPlayerEmitter();
