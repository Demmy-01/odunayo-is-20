/*
 * ALL EDITABLE CONTENT LIVES IN THIS FILE.
 *
 * - Anything in [SQUARE BRACKETS] is a placeholder. Replace it with your own words.
 * - File paths point into /public. "/photos/cover.webp" means the file public/photos/cover.webp.
 * - Photos should be WebP. Long edge around 1280px for gallery photos keeps them sharp and light.
 *   Put a .jpg with the same name next to each .webp and older iPhones that cannot show WebP use that instead.
 * - To add or remove gallery photos, clips, songs or random videos, add or delete items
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
  /** Optional. Which part of the photo stays in view when its frame crops it: "horizontal vertical", e.g. "50% 15%" keeps the top. */
  focus?: string;
}

export interface Clip {
  src: string;
  poster: string;
  posterAlt: string;
  title: string;
}

export interface RandomVideo {
  /** Path to the video, for example "/videos/random/my-clip.mp4". MP4 or MOV in H.264 plays on every phone. */
  src: string;
  /** Optional. Leave "" and the card shows the video's first frame. */
  poster: string;
  /** Optional. Leave "" to show no caption on the card. */
  caption: string;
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
    /** Optional. The name of the printed magazine. Leave "" to hide it; fill it in to show it at the top of every section. */
    magazineName: "",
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
    image: "/photos/cover.jpg",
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
    intro: "",
    photos: [
      {
        src: "/photos/gallery/grad.webp",
        alt: "Odunayo in a brown suit, leaning on large white letters spelling GRAD",
        caption: "Grad",
      },
      {
        src: "/photos/gallery/wanda-and-daniella.webp",
        alt: "Wanda and Daniella hugging",
        caption: "Wanda and Daniella",
        focus: "50% 20%",
      },
      {
        src: "/photos/gallery/wanda-and-precious.webp",
        alt: "Wanda and Precious hugging at the top of a staircase",
        caption: "Wanda and Precious",
      },
      {
        src: "/photos/gallery/odunayo-traditional.webp",
        alt: "Odunayo in a red top, a striped wrapper and a gele, standing on a paved road",
        caption: "Wandaa",
        focus: "50% 12%",
      },
      {
        src: "/photos/gallery/wanda-and-esther.webp",
        alt: "Wanda and Esther outdoors in traditional dress, one holding a red hand fan",
        caption: "Wanda and Esther",
      },
      {
        src: "/photos/gallery/wanda-and-excel.webp",
        alt: "Wanda and Excel standing together outdoors",
        caption: "Wanda and Excel",
      },
      {
        src: "/photos/gallery/me-and-odunayo.webp",
        alt: "A close-up selfie of Odunayo and me, with a pink heart sticker",
        caption: "The love of my life",
      },
      {
        src: "/photos/gallery/wanda-and-zoe.webp",
        alt: "Wanda and Zoe outdoors in traditional dress",
        caption: "Wanda and Zoe",
      },
      {
        src: "/photos/gallery/odunayo-and-friends.webp",
        alt: "Odunayo with two friends in traditional dress outside a building",
        caption: "Odunayo and friends",
      },
      {
        src: "/photos/gallery/fraaa-mood.webp",
        alt: "Odunayo posing on a path outside a row of rooms",
        caption: "Fraaa mood",
      },
      {
        src: "/photos/gallery/wanda-and-elizabeth.webp",
        alt: "Wanda and Elizabeth in a selfie",
        caption: "Wanda and Elizabeth",
        focus: "35% 50%",
      },
      {
        src: "/photos/gallery/wanda-and-nifemi.webp",
        alt: "Wanda and Nifemi pulling faces in a selfie",
        caption: "Wanda and Nifemi",
        focus: "50% 40%",
      },
      {
        src: "/photos/gallery/hardworking-odunayo.webp",
        alt: "Odunayo cutting a yellow ribbon, seen on a video call",
        caption: "Hardworking Odunayo",
        focus: "50% 32%",
      },
      {
        src: "/photos/gallery/obsessed-babe.webp",
        alt: "Odunayo pulling a face on a video call",
        caption: "Obsessed babe",
        focus: "50% 48%",
      },
      {
        src: "/photos/gallery/my-babyy.webp",
        alt: "Odunayo smiling on a video call",
        caption: "My babyy",
        focus: "50% 52%",
      },
    ] as Photo[],
  },

  clips: {
    kicker: "Moving pictures",
    title: "Videos",
    intro: "",
    items: [
      {
        src: "/videos/Message from excel.mp4",
        poster: "/photos/clips/message-from-excel.webp",
        posterAlt: "Excel smiling at the camera",
        title: "Message from Excel",
      },
      {
        src: "/videos/Message fro zoe.mp4",
        poster: "/photos/clips/message-from-zoe.webp",
        posterAlt: "Zoe smiling at the camera in a black top",
        title: "Message from Zoe",
      },
      {
        src: "/videos/Modupe.mp4",
        poster: "/photos/clips/message-from-modupe.webp",
        posterAlt: "Modupe smiling at the camera in a green patterned top",
        title: "Message from Modupe",
      },
      {
        src: "/videos/Nifemi.mov",
        poster: "/photos/clips/message-from-nifemi.webp",
        posterAlt: "Nifemi waving and smiling at the camera in a red and pink striped top",
        title: "Message from Nifemi",
      },
      {
        src: "/videos/Ayotunde.mp4",
        poster: "/photos/clips/message-from-ayotunde.webp",
        posterAlt: "Ayotunde looking at the camera in a white vest",
        title: "Message from Ayotunde",
      },
      {
        src: "/videos/Clinton.mov",
        poster: "/photos/clips/message-from-clinton.webp",
        posterAlt: "Clinton looking at the camera in a cap and light t-shirt",
        title: "Message from Clinton",
      },
      {
        src: "/videos/Daniella.mp4",
        poster: "/photos/clips/message-from-daniella.webp",
        posterAlt: "Daniella smiling and waving at the camera in glasses",
        title: "Message from Daniella",
      },
      {
        src: "/videos/Femi.mp4",
        poster: "/photos/clips/message-from-femi.webp",
        posterAlt: "Femi smiling at the camera in a light grey t-shirt",
        title: "Message from Femi",
      },
      {
        src: "/videos/Goodness.mp4",
        poster: "/photos/clips/message-from-goodness.webp",
        posterAlt: "Goodness giving a thumbs up in a black jersey and cap",
        title: "Message from Goodness",
      },
      {
        src: "/videos/Nifemi & Esther.mp4",
        poster: "/photos/clips/message-from-nifemi-and-esther.webp",
        posterAlt: "Nifemi and Esther smiling together, one waving at the camera",
        title: "Message from Nifemi & Esther",
      },
      {
        src: "/videos/Olamide.mov",
        poster: "/photos/clips/message-from-olamide.webp",
        posterAlt: "Olamide smiling outdoors in a blue and black striped jersey",
        title: "Message from Olamide",
      },
      {
        src: "/videos/precious.mp4",
        poster: "/photos/clips/message-from-precious.webp",
        posterAlt: "Precious smiling at the camera with braids",
        title: "Message from Precious",
      },
      {
        src: "/videos/Rokibat.mov",
        poster: "/photos/clips/message-from-rokibat.webp",
        posterAlt: "Rokibat in a purple outfit and headscarf with glasses",
        title: "Message from Rokibat",
      },
      {
        src: "/videos/Sabina.mp4",
        poster: "/photos/clips/message-from-sabina.webp",
        posterAlt: "Sabina smiling at the camera in a pink headband",
        title: "Message from Sabina",
      },
      {
        src: "/videos/friend.mp4",
        poster: "/photos/clips/message-from-friend.webp",
        posterAlt: "A friend smiling warmly at the camera",
        title: "Message from a friend",
      },
    ] as Clip[],
  },

  friends: {
    kicker: "Letters",
    title: "Words from your friends",
    intro: "",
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

  randomVideos: {
    kicker: "Videos",
    title: "Random videos",
    intro: "",
    swipeHint: "Swipe or use the arrows",
    restartLabel: "Start again",
    playLabel: "Play",
    pauseLabel: "Pause",
    soundOnLabel: "Turn sound on",
    soundOffLabel: "Turn sound off",
    /** Shown when a phone (usually an iPhone) only lets the videos start silently. */
    tapForSoundLabel: "Tap for sound",
    /**
     * A deck of video cards she swipes through, in this order. Any number of items works.
     * The files live in public/videos/random. (The duplicate "...E83A(1).mov" is left out.)
     */
    items: [
      { src: "/videos/random/030A3988-AB8F-4792-B3EA-2AD8CF6E8429.mov", poster: "", caption: "" },
      { src: "/videos/random/1E581DAB-21C1-4C08-917B-C80DE8CA4FA6.mp4", poster: "", caption: "" },
      { src: "/videos/random/2162299E-75D4-41C1-846E-583A3B673218.mp4", poster: "", caption: "" },
      { src: "/videos/random/2457BB7B-BDA9-42AC-BF98-06218D9F9999.mov", poster: "", caption: "" },
      { src: "/videos/random/26DC39B9-8CC0-4200-B0B8-37AFE80E36F2.mp4", poster: "", caption: "" },
      { src: "/videos/random/34BF0E5F-7036-442C-983B-F05626CDC016.mov", poster: "", caption: "" },
      { src: "/videos/random/3DE539EA-0E1E-4C3B-8C31-4A433E771D0F.mp4", poster: "", caption: "" },
      { src: "/videos/random/45888FC8-81C9-4962-BF47-782D0A0BDB13.mov", poster: "", caption: "" },
      { src: "/videos/random/479F55AD-15C9-4DB3-B6F5-D35D2E4F58D4.mov", poster: "", caption: "" },
      { src: "/videos/random/51A8D328-3281-4E3C-9E74-DD06DD7F67C6.mp4", poster: "", caption: "" },
      { src: "/videos/random/56A06083-35AD-4E14-840C-3B1B21A3BB5B.mp4", poster: "", caption: "" },
      { src: "/videos/random/56D3FC7A-7503-4739-A250-03BA7FCE17E6.mov", poster: "", caption: "" },
      { src: "/videos/random/5919B183-E236-46ED-89C0-B7F896BC94C3.mov", poster: "", caption: "" },
      { src: "/videos/random/6CC324C1-73FF-40AA-96F4-FAC920B1E633.mov", poster: "", caption: "" },
      { src: "/videos/random/74978660-2E4A-49C6-A414-90F10363A83F.mov", poster: "", caption: "" },
      { src: "/videos/random/7566718d-c048-4224-87f6-f4d8ca48b2ac.mp4", poster: "", caption: "" },
      { src: "/videos/random/A74E2675-9D72-43E1-9E0B-9218A4116D5C.mov", poster: "", caption: "" },
      { src: "/videos/random/B241A7EF-F56A-4B4A-9A23-CF078764C31F.mp4", poster: "", caption: "" },
      { src: "/videos/random/B35CE6D0-CE81-4152-862B-C57F5302E83A.mov", poster: "", caption: "" },
      { src: "/videos/random/B5041BE4-CECB-4EA6-8AA5-1518C20BCCC4.mov", poster: "", caption: "" },
      { src: "/videos/random/BAB05A03-E5C3-4085-8A8B-9D000D723B24.mp4", poster: "", caption: "" },
      { src: "/videos/random/C044BA45-385A-4008-BBD6-22172B307C0D.mov", poster: "", caption: "" },
      { src: "/videos/random/CE8AB1A3-301F-45A6-95F7-E0ED2D05650D.mp4", poster: "", caption: "" },
      { src: "/videos/random/FD17A99C-A4FB-48E5-B69D-DB733AF05547.mp4", poster: "", caption: "" },
    ] as RandomVideo[],
  },

  surprise: {
    kicker: "Last page",
    title: "Final surprise",
    lockedTitle: "Sealed for now",
    lockedIntro: "This page opens once you have watched my video.",
    stepVideo: "Watch my video",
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

  /** Bottom navigation labels. Keep them short: six tabs share a phone-width bar. The Video tab also covers the clips. */
  nav: {
    video: "Video",
    gallery: "Photos",
    friends: "Friends",
    playlist: "Songs",
    random: "Random",
    surprise: "Surprise",
  },
};
