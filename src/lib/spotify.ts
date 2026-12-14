export type SpotifyEmbedEntityType =
  | "playlist"
  | "track"
  | "album"
  | "artist"
  | "episode"
  | "show";

export type SpotifyEntityType = SpotifyEmbedEntityType | "user";

export interface ParsedSpotifyEmbed {
  kind: "embed";
  type: SpotifyEmbedEntityType;
  id: string;
  openUrl: string;
  /** Present when input used legacy /user/<userId>/playlist/<playlistId> format */
  userId?: string;
}

export interface ParsedSpotifyUser {
  kind: "user";
  type: "user";
  id: string;
  openUrl: string;
}

export type ParsedSpotifyResource = ParsedSpotifyEmbed | ParsedSpotifyUser;

const EMBED_TYPES = new Set<SpotifyEmbedEntityType>([
  "playlist",
  "track",
  "album",
  "artist",
  "episode",
  "show",
]);

const ENTITY_ID_RE = /^[a-zA-Z0-9]{10,40}$/;
const USER_ID_RE = /^[a-zA-Z0-9._-]{1,64}$/;

export function parseSpotifyInput(
  raw: string | undefined
): ParsedSpotifyResource | null {
  const input = (raw ?? "").trim();
  if (!input) return null;

  // Support Spotify URI format: spotify:playlist:... / spotify:user:...
  const userUriMatch = input.match(/^spotify:user:([a-zA-Z0-9._-]{1,64})$/i);
  if (userUriMatch) {
    const id = userUriMatch[1];
    return {
      kind: "user",
      type: "user",
      id,
      openUrl: `https://open.spotify.com/user/${encodeURIComponent(id)}`,
    };
  }

  const embedUriMatch = input.match(
    /^spotify:(playlist|track|album|artist|episode|show):([a-zA-Z0-9]{10,40})$/i
  );
  if (embedUriMatch) {
    const type = embedUriMatch[1].toLowerCase() as SpotifyEmbedEntityType;
    const id = embedUriMatch[2];
    return {
      kind: "embed",
      type,
      id,
      openUrl: `https://open.spotify.com/${type}/${id}`,
    };
  }

  try {
    const normalized = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    const url = new URL(normalized);
    if (!/(^|\.)open\.spotify\.com$/i.test(url.hostname)) {
      return null;
    }

    // Strip optional locale segment (/intl-id/...) or /embed prefix
    const segments = url.pathname.split("/").filter(Boolean);
    const cleaned = segments.filter(
      (seg) => seg.toLowerCase() !== "embed" && !/^intl-[a-z-]+$/i.test(seg)
    );

    if (cleaned.length < 2) return null;
    const first = cleaned[0].toLowerCase();

    // Support /user/<userId> AND legacy /user/<userId>/playlist/<playlistId>
    if (first === "user") {
      const userId = decodeURIComponent(cleaned[1]);
      if (!USER_ID_RE.test(userId)) return null;

      if (
        cleaned.length >= 4 &&
        cleaned[2].toLowerCase() === "playlist" &&
        ENTITY_ID_RE.test(cleaned[3])
      ) {
        const playlistId = cleaned[3];
        return {
          kind: "embed",
          type: "playlist",
          id: playlistId,
          userId,
          openUrl: `https://open.spotify.com/playlist/${playlistId}`,
        };
      }

      return {
        kind: "user",
        type: "user",
        id: userId,
        openUrl: `https://open.spotify.com/user/${encodeURIComponent(userId)}`,
      };
    }

    const type = first as SpotifyEmbedEntityType;
    const id = cleaned[1];
    if (!EMBED_TYPES.has(type) || !ENTITY_ID_RE.test(id)) {
      return null;
    }

    return {
      kind: "embed",
      type,
      id,
      openUrl: `https://open.spotify.com/${type}/${id}`,
    };
  } catch {
    return null;
  }
}

export function extractSpotifyUserFromProfile(profile: {
  spotifyProfileUrl?: string;
  spotifyUrl?: string;
}): ParsedSpotifyUser | null {
  const fromProfileField = parseSpotifyInput(profile.spotifyProfileUrl);
  if (fromProfileField?.kind === "user") {
    return fromProfileField;
  }

  const fromMainField = parseSpotifyInput(profile.spotifyUrl);
  if (fromMainField?.kind === "user") {
    return fromMainField;
  }
  if (fromMainField?.kind === "embed" && fromMainField.userId) {
    return {
      kind: "user",
      type: "user",
      id: fromMainField.userId,
      openUrl: `https://open.spotify.com/user/${encodeURIComponent(fromMainField.userId)}`,
    };
  }

  return null;
}
