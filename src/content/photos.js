// كل الصور ملفات في الريبو، بنفس الدرجة (باردة، متحكمة، تحريرية).
const BASE = import.meta.env.BASE_URL;
export const photo = (p) => `${BASE}${p}`;

// الهيرو: تلات لقطات بتتبدل مع السكرول — المبنى، القاعة، التوقيع.
export const HERO_SHOTS = ["img/hero-court.jpg", "img/hero-room.jpg", "img/hero-sign.jpg"].map(photo);

export const SCENES = {
  court: photo("img/hero-court.jpg"),
  room: photo("img/hero-room.jpg"),
  sign: photo("img/hero-sign.jpg"),
  library: photo("img/library.jpg"),
  lawbook: photo("img/lawbook.jpg"),
  meeting: photo("img/meeting.jpg"),
  consult: photo("img/consult.jpg"),
  desk: photo("img/desk.jpg"),
  gavel: photo("img/gavel.jpg"),
  scales: photo("img/scales.jpg"),
  justice: photo("img/justice.jpg"),
  reading: photo("img/reading.jpg"),
  night: photo("img/night.jpg"),
  stamp: photo("img/stamp.jpg"),
  handshake: photo("img/handshake.jpg"),
  court2: photo("img/court2.jpg"),
  cairo: photo("img/cairo.jpg"),
  signing2: photo("img/signing2.jpg"),
};
