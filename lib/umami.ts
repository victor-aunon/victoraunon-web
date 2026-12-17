type UmamiEventData = Record<string, string | number | boolean>;

interface UmamiTracker {
  track: (eventName: string, eventData?: UmamiEventData) => void;
}

declare global {
  interface Window {
    umami?: UmamiTracker;
  }
}

export function trackEvent(eventName: string, eventData?: UmamiEventData): void {
  if (typeof window === 'undefined') {
    return;
  }
  window.umami?.track(eventName, eventData);
}
