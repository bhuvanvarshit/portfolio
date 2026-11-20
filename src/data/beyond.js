/* ==========================================================================
   Beyond Coding — the interest cards and their pop-up galleries.

   - Each card has a colour (`rgb`, as "R G B") that tints its border, glow and icon.
   - `art` picks the faint decoration in the card's corner (see HobbyArt in Beyond.jsx).
   - `opens` names a gallery below; that card opens it as a pop-up when clicked.
   - Gallery images live in public/assets/beyond/. They are placeholders: replace the files
     (same names) or point `img` / `badge` at your own pictures.
   ========================================================================== */

export const HOBBIES = [
  { icon: 'youtube', title: 'Content video exploration', text: 'Exploring videos across tech, creativity and storytelling keeps me curious and full of ideas.', rgb: '239 68 68', art: 'video', opens: 'video' },
  { icon: 'camera', title: 'Photography', text: 'Framing everyday moments, light and detail through the lens.', rgb: '34 211 238', art: 'lens', opens: 'photo' },
  { icon: 'music', title: 'Music listening', text: 'Music helps me focus while coding and unwind afterwards.', rgb: '34 197 94', art: 'music', opens: 'music' },
  { icon: 'clapper', title: 'Movies', text: 'I enjoy movies for their storytelling, performances and cinematography.', rgb: '139 92 246', art: 'film', opens: 'movies' },
  { icon: 'hanger', title: 'Fashion & actor-inspired styling', text: 'Taking style cues from actors and experimenting with outfits.', rgb: '236 72 153', art: 'suit', opens: 'fashion' }
];

/* One entry per pop-up. `rgb` colours the pop-up's border, glow and highlights. */
export const GALLERIES = {
  video: {
    icon: 'youtube',
    rgb: '239 68 68',
    title: 'Content video exploration',
    intro: 'Exploring videos across comedy animation, riding adventures, tech growth, and short film series.',
    catLabel: 'Explored categories',
    recentLabel: 'Recent watch & explorations',
    categories: [
      { id: 'comedy', badge: 'assets/beyond/badge-comedy.png', title: 'Comedy Animation', sub: 'Fun & laughs' },
      { id: 'rides', badge: 'assets/beyond/badge-rides.png', title: 'Bikes & Cars', sub: 'Riding adventures' },
      { id: 'tech', badge: 'assets/beyond/badge-tech.png', title: 'Technical Growth', sub: 'Skill-building & tech' },
      { id: 'film', badge: 'assets/beyond/badge-film.png', title: 'Short Film Series', sub: 'Creative storytelling' }
    ],
    items: [
      { category: 'comedy', caption: 'Comedy Animation: Hilarious Shorts', img: 'assets/beyond/video-comedy.jpg', alt: 'Cartoon characters laughing and running together' },
      { category: 'rides', caption: 'Bikes & Cars: Riding Adventures & Reviews', img: 'assets/beyond/video-bikes.jpg', alt: 'A motorcycle rider on a mountain road next to a sports car' },
      { category: 'tech', caption: 'Technical Growth: Next-Gen Dev & AI', img: 'assets/beyond/video-tech.jpg', alt: 'A developer working at several screens full of code' },
      { category: 'film', caption: 'Short Film Series: Cinematic Stories & Narratives', img: 'assets/beyond/video-film.jpg', alt: 'A scene from a cinematic short film with four people in a forest' }
    ]
  },

  photo: {
    icon: 'camera',
    rgb: '56 189 248',
    title: 'Photography',
    intro: 'Capturing the world through the lens, with a focus on natural light, fleeting moments, and intimate portraits.',
    catLabel: 'Favorite themes',
    recentLabel: 'Captured moments & gallery',
    categories: [
      { id: 'sunset', badge: 'assets/beyond/badge-sunset.png', title: 'Sunset & Sunrise', sub: 'Golden hour magic' },
      { id: 'bw', badge: 'assets/beyond/badge-bw.png', title: 'Black & White', sub: 'Chiaroscuro & shadows' },
      { id: 'beach', badge: 'assets/beyond/badge-beach.png', title: 'Beach Views', sub: 'Ocean & shores' },
      { id: 'portrait', badge: 'assets/beyond/badge-portrait.png', title: 'Portraits', sub: 'Faces & candid emotions' }
    ],
    items: [
      { category: 'sunset', caption: 'Sunset & Sunrise: Golden Hour Magic', img: 'assets/beyond/photo-sunset.jpg', alt: 'An orange and purple sunset over dark hills and calm water' },
      { category: 'bw', caption: 'B&W Captures: Random Monochrome Frames', img: 'assets/beyond/photo-bw.jpg', alt: 'A black and white photo of a person walking down an old stone street' },
      { category: 'beach', caption: 'Beach Views: Ocean Breezes & Shorelines', img: 'assets/beyond/photo-beach.jpg', alt: 'Waves rolling onto a beach under a soft sunset sky' },
      { category: 'portrait', caption: 'Portraits: Natural Light & Expressions', img: 'assets/beyond/photo-portrait.jpg', alt: 'A portrait of a woman looking away, lit by warm natural light' }
    ]
  },

  music: {
    icon: 'music',
    rgb: '34 197 94',
    title: 'Music listening',
    intro: 'Soundtracks for every mood, helping me focus while coding, stay motivated, or unwind after a busy day.',
    catLabel: 'Favorite moods',
    recentLabel: 'Soundtracks & playlists',
    categories: [
      { id: 'reverb', badge: 'assets/beyond/badge-reverb.png', title: 'Slow Reverbs', sub: 'Immersive & dreamy' },
      { id: 'pop', badge: 'assets/beyond/badge-pop.png', title: 'Pop Music', sub: 'Hits & catchy melodies' },
      { id: 'beats', badge: 'assets/beyond/badge-beats.png', title: 'Fast Beats', sub: 'Motivation & power' },
      { id: 'lofi', badge: 'assets/beyond/badge-lofi.png', title: 'Lo-Fi', sub: 'Peace & study' }
    ],
    items: [
      { category: 'reverb', caption: 'Slow Reverbs: Dreamy, Ambient Echoes', img: 'assets/beyond/music-reverb.jpg', alt: 'Glowing sound waves drifting through a starry galaxy' },
      { category: 'pop', caption: 'Pop Music: Upbeat Hits & Melodies', img: 'assets/beyond/music-pop.jpg', alt: 'A packed arena crowd at a concert with stage lights' },
      { category: 'beats', caption: 'Fast Beats: High-Energy Motivation', img: 'assets/beyond/music-beats.jpg', alt: 'A floodlit running track with glowing stat dashboards' },
      { category: 'lofi', caption: 'Lo-Fi Beats: Calm, Focus & Study', img: 'assets/beyond/music-lofi.jpg', alt: 'A cosy bedroom desk by a rainy window at night' }
    ]
  },

  movies: {
    icon: 'clapper',
    rgb: '139 92 246',
    title: 'Movies',
    intro: 'A passion for cinema, exploring action-packed commercial blockbusters, hilarious comedies, mind-bending sci-fi thrillers, and heartfelt romances in Telugu and English.',
    catLabel: 'Favorite genres',
    recentLabel: 'Cinematic journeys & watchlist',
    categories: [
      { id: 'action', badge: 'assets/beyond/badge-action.png', title: 'Action & Commercial', sub: 'Telugu & English blockbusters' },
      { id: 'comedy', badge: 'assets/beyond/badge-comedy-movie.png', title: 'Comedy', sub: 'Hearty laughs & entertainment' },
      { id: 'scifi', badge: 'assets/beyond/badge-scifi.png', title: 'Sci-Fi & Thriller', sub: 'Mind-bending mystery' },
      { id: 'romantic', badge: 'assets/beyond/badge-romantic.png', title: 'Romantic', sub: 'Love stories & drama' }
    ],
    items: [
      { category: 'action', caption: 'Action & Commercial: Blockbusters', img: 'assets/beyond/movie-action.jpg', alt: 'Action heroes in an explosive face-off scene' },
      { category: 'comedy', caption: 'Comedy: Hearty Laughs & Family Entertainers', img: 'assets/beyond/movie-comedy.jpg', alt: 'A large family laughing together at a festive gathering' },
      { category: 'scifi', caption: 'Sci-Fi & Thriller: Gripping Mystery', img: 'assets/beyond/movie-scifi.jpg', alt: 'A futuristic lab with glowing holographic screens' },
      { category: 'romantic', caption: 'Romantic: Emotional & Heartfelt Stories', img: 'assets/beyond/movie-romantic.jpg', alt: 'A couple talking at a candle-lit terrace dinner with string lights' }
    ]
  },

  fashion: {
    icon: 'hanger',
    rgb: '236 72 153',
    title: 'Fashion & actor-inspired styling',
    intro: 'Exploring personal style through actor-inspired looks, experimenting with outfits, and curating modern fashion statement pieces.',
    catLabel: 'Style preferences',
    recentLabel: 'Curated styles & gallery',
    categories: [
      { id: 'formal', badge: 'assets/beyond/badge-formal.png', title: 'Formal & Blazer Styling', sub: 'Suits, blazers & formalwear' },
      { id: 'casual', badge: 'assets/beyond/badge-casual.png', title: 'Casual & Smart-Casual', sub: 'Streetwear & relaxed looks' },
      { id: 'actor', badge: 'assets/beyond/badge-actor.png', title: 'Actor-Inspired Looks', sub: 'Cues from popular actor styles' },
      { id: 'accessory', badge: 'assets/beyond/badge-accessory.png', title: 'Accessory & Footwear', sub: 'Detailing with accessories & footwear' }
    ],
    items: [
      { category: 'formal', caption: 'Blazers & Formals: Structured Outerwear', img: 'assets/beyond/fashion-formal.jpg', alt: 'A man in a textured blazer and maroon shirt outside a modern building' },
      { category: 'casual', caption: 'Casual Edge: Layered Street & Smart-Casual', img: 'assets/beyond/fashion-casual.jpg', alt: 'A man in sunglasses wearing a layered jacket on a city street' },
      { category: 'actor', caption: 'Screen Influence: Popular Actor-Inspired Looks', img: 'assets/beyond/fashion-actor.jpg', alt: 'Five people in bold red, velvet and black formal outfits' },
      { category: 'accessory', caption: 'Final Details: Accessories & Footwear', img: 'assets/beyond/fashion-accessory.jpg', alt: 'Sunglasses, a belt, wristwatches and sneakers laid out on a table' }
    ]
  }
};
