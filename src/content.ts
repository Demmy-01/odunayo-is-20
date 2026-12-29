/*
 * ALL EDITABLE CONTENT LIVES IN THIS FILE.
 *
 * - Anything in [SQUARE BRACKETS] is a placeholder. Replace it with your own words.
 * - File paths point into /public. "/photos/cover.webp" means the file public/photos/cover.webp.
 * - Photos should be WebP. Long edge around 1600px for gallery photos keeps them sharp and light.
 * - To add or remove gallery photos, clips, voice notes, songs or reasons, add or delete items
 *   in the lists below. Every list can be any length.
 * - Optional intro lines: set them to "" to hide them.
 * - Avoid em dashes in your copy to keep the house style.
 *
 * Your friends' written messages live in src/messages.ts and are shown exactly as written.
 */

import { friendMessages } from "./messages";

export type PhotoShape = "full" | "wide" | "half" | "inset-left" | "inset-right";

export interface Photo {
  src: string;
  alt: string;
  caption: string;
  /** Optional. How large the photo sits in the gallery layout. Leave out for the automatic pattern. */
  shape?: PhotoShape;
}

export interface Clip {
  src: string;
  poster: string;
  posterAlt: string;
  title: string;
}

export interface VoiceNote {
  name: string;
  photo: string;
  photoAlt: string;
  src: string;
}

export interface Song {
  title: string;
  artist: string;
  why: string;
  /** A full Spotify or YouTube link, for example https://open.spotify.com/track/... */
  url: string;
}

export const content = {
  site: {
    /** Shown in the browser tab. */
    tabTitle: "For Odunayo",
    herName: "Odunayo",
    /** The name of the printed magazine you made. Appears in the running header of every section. */
    magazineName: "[MAGAZINE NAME]",
    dateLine: "31 December 2026",
    yourName: "[YOUR NAME]",
  },

  passcode: {
    title: "For Odunayo",
    prompt: "Enter the four-digit code",
    /** Must be exactly four digits. 3112 is her birthday, 31/12. */
    code: "3112",
    /** Shown after a wrong attempt. */
    hint: "[PASSCODE HINT]",
    wrongMessage: "Not quite. Try again.",
  },

  cover: {
    image: "/photos/cover.webp",
    imageAlt: "Odunayo as a little girl, with beaded braids, resting her chin on her hand",
    /** Which part of the photo stays in view when the screen crops it: "horizontal vertical". */
    imageFocus: "45% 38%",
    name: "Odunayo",
    line: "She is twenty",
    openLabel: "Open",
  },

  video: {
    kicker: "Video",
    title: "A video from me",
    intro: "[OPTIONAL INTRO LINE FOR YOUR VIDEO]",
    src: "/videos/from-me.mp4",
    poster: "/photos/video-poster.webp",
    posterAlt: "[ALT TEXT FOR VIDEO POSTER]",
    /** "portrait" for a phone video filmed upright, "landscape" for a sideways one. */
    orientation: "portrait" as "portrait" | "landscape",
    playLabel: "Play video",
  },

  gallery: {
    kicker: "Photographs",
    title: "Photo gallery",
    intro: "[OPTIONAL INTRO LINE FOR THE GALLERY]",
    photos: [
      { src: "/photos/photo-01.webp", alt: "[ALT TEXT 1]", caption: "[CAPTION 1]" },
      { src: "/photos/photo-02.webp", alt: "[ALT TEXT 2]", caption: "[CAPTION 2]" },
      { src: "/photos/photo-03.webp", alt: "[ALT TEXT 3]", caption: "[CAPTION 3]" },
      { src: "/photos/photo-04.webp", alt: "[ALT TEXT 4]", caption: "[CAPTION 4]" },
      { src: "/photos/photo-05.webp", alt: "[ALT TEXT 5]", caption: "[CAPTION 5]" },
      { src: "/photos/photo-06.webp", alt: "[ALT TEXT 6]", caption: "[CAPTION 6]" },
      { src: "/photos/photo-07.webp", alt: "[ALT TEXT 7]", caption: "[CAPTION 7]" },
      { src: "/photos/photo-08.webp", alt: "[ALT TEXT 8]", caption: "[CAPTION 8]" },
      { src: "/photos/photo-09.webp", alt: "[ALT TEXT 9]", caption: "[CAPTION 9]" },
    ] as Photo[],
  },

  clips: {
    kicker: "Moving pictures",
    title: "Videos",
    intro: "[OPTIONAL INTRO LINE FOR THE CLIPS]",
    items: [
      { src: "/videos/clip-01.mp4", poster: "/photos/clip-01-poster.webp", posterAlt: "[ALT TEXT CLIP 1]", title: "[CLIP TITLE 1]" },
      { src: "/videos/clip-02.mp4", poster: "/photos/clip-02-poster.webp", posterAlt: "[ALT TEXT CLIP 2]", title: "[CLIP TITLE 2]" },
      { src: "/videos/clip-03.mp4", poster: "/photos/clip-03-poster.webp", posterAlt: "[ALT TEXT CLIP 3]", title: "[CLIP TITLE 3]" },
      { src: "/videos/clip-04.mp4", poster: "/photos/clip-04-poster.webp", posterAlt: "[ALT TEXT CLIP 4]", title: "[CLIP TITLE 4]" },
    ] as Clip[],
  },

  voices: {
    kicker: "Voices",
    title: "Voice notes",
    intro: "[OPTIONAL INTRO LINE FOR THE VOICE NOTES]",
    upNextLabel: "Up next",
    items: [
      { name: "[FRIEND NAME 1]", photo: "/photos/friend-01.webp", photoAlt: "[FRIEND NAME 1]", src: "/voices/voice-01.m4a" },
      { name: "[FRIEND NAME 2]", photo: "/photos/friend-02.webp", photoAlt: "[FRIEND NAME 2]", src: "/voices/voice-02.m4a" },
      { name: "[FRIEND NAME 3]", photo: "/photos/friend-03.webp", photoAlt: "[FRIEND NAME 3]", src: "/voices/voice-03.m4a" },
      { name: "[FRIEND NAME 4]", photo: "/photos/friend-04.webp", photoAlt: "[FRIEND NAME 4]", src: "/voices/voice-04.m4a" },
    ] as VoiceNote[],
  },

  friends: {
    kicker: "Letters",
    title: "Words from your friends",
    intro: "[OPTIONAL INTRO LINE FOR YOUR FRIENDS' MESSAGES]",
    readMoreLabel: "Read more",
    playLabel: "Play voice note",
    pauseLabel: "Pause voice note",
    /** The messages themselves come from src/messages.ts. */
    messages: friendMessages,
  },

  playlist: {
    kicker: "Side A",
    title: "Our playlist",
    intro: "[OPTIONAL INTRO LINE FOR THE PLAYLIST]",
    songs: [
      { title: "[SONG TITLE 1]", artist: "[ARTIST 1]", why: "[WHY IT MATTERS 1]", url: "" },
      { title: "[SONG TITLE 2]", artist: "[ARTIST 2]", why: "[WHY IT MATTERS 2]", url: "" },
      { title: "[SONG TITLE 3]", artist: "[ARTIST 3]", why: "[WHY IT MATTERS 3]", url: "" },
      { title: "[SONG TITLE 4]", artist: "[ARTIST 4]", why: "[WHY IT MATTERS 4]", url: "" },
      { title: "[SONG TITLE 5]", artist: "[ARTIST 5]", why: "[WHY IT MATTERS 5]", url: "" },
      { title: "[SONG TITLE 6]", artist: "[ARTIST 6]", why: "[WHY IT MATTERS 6]", url: "" },
    ] as Song[],
  },

  reasons: {
    kicker: "Reasons",
    title: "Reasons I love you",
    intro: "[OPTIONAL INTRO LINE FOR THE REASONS]",
    swipeHint: "Swipe or use the arrows",
    restartLabel: "Start again",
    items: [
      "[REASON 1]", "[REASON 2]", "[REASON 3]", "[REASON 4]", "[REASON 5]",
      "[REASON 6]", "[REASON 7]", "[REASON 8]", "[REASON 9]", "[REASON 10]",
      "[REASON 11]", "[REASON 12]", "[REASON 13]", "[REASON 14]", "[REASON 15]",
      "[REASON 16]", "[REASON 17]", "[REASON 18]", "[REASON 19]", "[REASON 20]",
    ],
  },

  surprise: {
    kicker: "Last page",
    title: "Final surprise",
    lockedTitle: "Sealed for now",
    lockedIntro: "This page opens once you have done two things.",
    stepVideo: "Watch my video",
    stepVoice: "Play at least one voice note",
    goLabel: "Go",
    skipLabel: "Skip to the surprise",
    holdLabel: "Press and hold the seal to open",
    holdingLabel: "Keep holding",
    /** Your message. Each item appears as its own line, one after another. */
    message: [
      "[MESSAGE LINE 1]",
      "[MESSAGE LINE 2]",
      "[MESSAGE LINE 3]",
      "[MESSAGE LINE 4]",
      "[MESSAGE LINE 5]",
      "[MESSAGE LINE 6]",
    ],
    signOff: "[SIGN-OFF, FOR EXAMPLE YOUR NAME]",
    closingPhoto: "/photos/closing.webp",
    closingPhotoAlt: "[ALT TEXT FOR CLOSING PHOTO]",
    closingCaption: "[CLOSING PHOTO CAPTION]",
    readAgainLabel: "Read it again",
  },

  /** Bottom navigation labels. Keep them short: seven tabs share a phone-width bar. The Video tab also covers the clips. */
  nav: {
    video: "Video",
    gallery: "Photos",
    voices: "Voices",
    friends: "Friends",
    playlist: "Songs",
    reasons: "Reasons",
    surprise: "Surprise",
  },
};
