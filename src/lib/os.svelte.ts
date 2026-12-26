// The visitor's system, read once the page is in a browser. The server renders
// Windows, so nothing moves in the markup until then.
import { detectOs, type Os } from "./os";

export const visitor = $state<{ os: Os }>({ os: "windows" });

export function readVisitorOs() {
  const data = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData;
  visitor.os = detectOs(navigator.userAgent, data?.platform || navigator.platform || "", navigator.maxTouchPoints);
}
