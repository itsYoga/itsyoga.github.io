// Photography: only photographs I took. Pictures of me, group photos and
// other people's work belong on About, not here.
//
// width/height are the displayed (EXIF-rotated) pixel size; the justified grid
// uses them to size each row without cropping. Measure a new photo with:
//   node -e "require('sharp')('public/photography/x.jpg').metadata().then(console.log)"
// and swap width/height when orientation is 5–8.

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface PhotoCollection {
  id: string;
  title: string;
  description?: string;
  location?: string;
  photos: Photo[];
}

export const photoCollections: PhotoCollection[] = [
  {
    id: "keelung",
    title: "Keelung",
    description: "Harbors, headlands and the coast at night",
    location: "Keelung, Taiwan",
    photos: [
      { src: "/photography/keelung/DSCF1183.JPG", width: 2000, height: 1333, alt: "Zhengbin Harbor's waterfront houses and fishing boats reflected in still water" },
      { src: "/photography/keelung/DSCF1160.JPG", width: 1600, height: 2400, alt: "A white lighthouse on a green headland under a clear sky" },
      { src: "/photography/keelung/DSCF1163.JPG", width: 1600, height: 2400, alt: "A rocky reef running out into the sea off the Keelung coast" },
      { src: "/photography/keelung/DSCF1652.JPG", width: 1600, height: 2400, alt: "A lit bridge reflected in black water at night" },
      { src: "/photography/keelung/DSCF1578.jpg", width: 2000, height: 1333, alt: "Fireworks bursting over the harbor, the KEELUNG sign lit below" },
    ],
  },
  {
    id: "food",
    title: "Food",
    description: "Stalls, cafés and dessert",
    photos: [
      { src: "/photography/foody/DSCF1203.JPG", width: 2400, height: 1600, alt: "Tiramisu and a parfait glass, shot with a shallow depth of field" },
      { src: "/photography/foody/DSCF0176.JPG", width: 1600, height: 2400, alt: "A cook working the grill at a night-market stall" },
      { src: "/photography/foody/DSCF0564.JPG", width: 1600, height: 2400, alt: "Tiramisu and an iced latte on a caf\u00e9 table" },
      { src: "/photography/foody/hokkaido-parfait.jpg", width: 1500, height: 2000, alt: "A chocolate parfait crowned with a caramel tuile" },
      { src: "/photography/foody/DSCF1567.jpg", width: 1333, height: 2000, alt: "A red enamel kettle and a lucky-cat figure on a dark café counter" },
      { src: "/photography/foody/DSCF1557.jpg", width: 1333, height: 2000, alt: "A cream soda with a cherry on top in a dim café" },
    ],
  },
  {
    id: "live-music",
    title: "Live Music",
    description: "Concerts and small stages",
    photos: [
      { src: "/photography/concert/gracie_abrams.jpg", width: 1108, height: 1477, alt: "Gracie Abrams at the piano under a single spotlight" },
      { src: "/photography/concert/aimyon-cropped.jpg", width: 1080, height: 726, alt: "Aimyon on stage in orange light" },
      { src: "/photography/concert/gracie_abrams2.jpg", width: 1080, height: 1920, alt: "Gracie Abrams playing guitar on stage" },
      { src: "/photography/music/04bd1c25-0486-4241-acee-eb4d437f71c6.jpeg", width: 1080, height: 1620, alt: "A caj\u00f3n player in low light" },
    ],
  },
  {
    id: "yilan",
    title: "Yilan",
    description: "The east coast",
    location: "Yilan, Taiwan",
    photos: [
      { src: "/photography/yilan/old_man_fishing.JPG", width: 2400, height: 1600, alt: "A man fishing from a pebble beach below green mountains" },
      { src: "/photography/yilan/DSCF0603.jpg", width: 2000, height: 1333, alt: "A pale beach and calm sea below a forested headland" },
      { src: "/photography/yilan/DSCF0655.jpg", width: 2000, height: 1333, alt: "A green headland running out into deep blue water" },
      { src: "/photography/yilan/DSCF0636.jpg", width: 2000, height: 1333, alt: "The sun blazing over a dark ridge" },
      { src: "/photography/yilan/DSCF0581.jpg", width: 2000, height: 1333, alt: "City lights spread across the plain at night, seen from above" },
    ],
  },
  {
    id: "dusk",
    title: "Dusk",
    description: "Blue hour and the last light",
    photos: [
      { src: "/photography/dusk/DSCF0482.jpg", width: 1333, height: 2000, alt: "A bridge and a ship’s mast over still water at blue hour" },
      { src: "/photography/dusk/DSCF1756.jpg", width: 1333, height: 2000, alt: "Low sun breaking through heavy cloud over a river" },
      { src: "/photography/dusk/DSCF1831.jpg", width: 1333, height: 2000, alt: "A red sunset line above dark mountains" },
    ],
  },
  {
    id: "kyoto",
    title: "Kyoto & Nara",
    description: "Bamboo, bridges, temples and deer",
    location: "Kyoto and Nara, Japan",
    photos: [
      { src: "/photography/kyoto/DSCF2094.jpg", width: 1333, height: 2000, alt: "A rickshaw passing through a tall bamboo grove" },
      { src: "/photography/kyoto/DSCF2106.jpg", width: 1333, height: 2000, alt: "A long wooden bridge across a shallow river below wooded hills" },
      { src: "/photography/kyoto/DSCF2178.jpg", width: 1333, height: 2000, alt: "A temple hall on a wooden stage above the trees" },
      { src: "/photography/kyoto/DSCF2238.jpg", width: 1333, height: 2000, alt: "Cherry blossom in full bloom against a pale sky" },
      { src: "/photography/kyoto/20241105_093249.jpg", width: 1500, height: 2000, alt: "A red bridge over a garden pond framed by trees" },
      { src: "/photography/kyoto/20241105_102425.jpg", width: 1500, height: 2000, alt: "A stone torii gate over a busy shopping street" },
      { src: "/photography/kyoto/DSCF2299.jpg", width: 1333, height: 2000, alt: "The great wooden hall of Tōdai-ji under a cloudy sky" },
      { src: "/photography/kyoto/DSCF2347.jpg", width: 1333, height: 2000, alt: "A young deer looking back through the shade" },
      { src: "/photography/kyoto/DSCF2214.jpg", width: 1333, height: 2000, alt: "A deer standing by a station sign" },
    ],
  },
  {
    id: "tokyo",
    title: "Tokyo",
    description: "Shrines, streets and summer sky",
    location: "Tokyo, Japan",
    photos: [
      { src: "/photography/tokyo/DSCF3104.jpg", width: 1333, height: 2000, alt: "The Shibuya scramble crossing seen from above by day" },
      { src: "/photography/tokyo/XT503140.jpg", width: 2000, height: 1124, alt: "Shibuya lit up at night, trains and screens below" },
      { src: "/photography/tokyo/IMG_20230826_132231_077.webp", width: 1080, height: 1920, alt: "A side street leading toward Tokyo Tower" },
      { src: "/photography/tokyo/IMG_20230823_141251_449.webp", width: 1080, height: 1920, alt: "Mossy stone steps climbing through a shrine forest" },
      { src: "/photography/tokyo/IMG_20230823_163514_756.webp", width: 1080, height: 1920, alt: "A great bronze Buddha beneath a wide blue sky" },
      { src: "/photography/tokyo/IMG_20230826_132811_615.webp", width: 1080, height: 1920, alt: "Towering summer clouds over the city" },
    ],
  },
  {
    id: "hokkaido",
    title: "Hokkaido",
    description: "Late autumn into the first snow",
    location: "Hokkaido, Japan",
    photos: [
      { src: "/photography/hokkaido/sapporo-tv-tower.jpg", width: 1245, height: 2000, alt: "The Sapporo TV Tower beyond bare branches and a park" },
      { src: "/photography/hokkaido/DSCF1891.jpg", width: 1333, height: 2000, alt: "The TV Tower above a field of white illuminations at night" },
      { src: "/photography/hokkaido/DSCF1917.jpg", width: 1333, height: 2000, alt: "Sunset behind power lines over a snowy roadside" },
      { src: "/photography/hokkaido/DSCF1970.jpg", width: 1333, height: 2000, alt: "A path through a leafless forest" },
    ],
  },
  {
    id: "sequoia",
    title: "Sequoia National Park",
    description: "Rivers and giant trees",
    location: "California, USA",
    photos: [
      { src: "/photography/california/Sequoia National Park3.webp", width: 1080, height: 1920, alt: "Looking up the trunk of a giant sequoia" },
      { src: "/photography/california/Sequoia National Park.webp", width: 1080, height: 1920, alt: "A clear river running over boulders through the forest" },
      { src: "/photography/california/Sequoia National Park2.webp", width: 1080, height: 1920, alt: "A trail winding between giant trees" },
    ],
  },
  {
    id: "underwater",
    title: "Underwater",
    description: "Sea turtles on a dive",
    photos: [
      { src: "/photography/scubadiving/P4020012.JPG", width: 1500, height: 2000, alt: "A sea turtle gliding above divers in blue water" },
      { src: "/photography/scubadiving/P4020014.JPG", width: 1500, height: 2000, alt: "A sea turtle overhead, divers far below" },
    ],
  },
];
