// ================= CUSTOMIZE HERE =================
// NOTE: Photos in public/photos/ are LOCAL ONLY (.gitignored) - won't go to GitHub
// Add images there manually, they are served at /photos/filename.jpg
const CONFIG = {
  passcode: "TANISHA",
  sisterName: "Tanisha",
  yourName: "Kush",
  // YouTube Music: Savera - Iqlipse Nova & Anubha Bajaj (SC2sYyq0Zog)
  youtubeId: "SC2sYyq0Zog",
  // Fallback audio if YouTube fails
  audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  // Featured lyric line from the song
  songLyric: "Tu hi savera hai, andheron mein roshni 💫",
  images: {
    // Mascot - keep cute placeholder
    mascot: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop",
    // Main sister photo = solo5 (best one as requested) - LOCAL ONLY
    sisterPhoto: "/photos/solo5.jpg",
    // All solo photos of Tanisha
    soloPhotos: [
      "/photos/solo1.jpg",
      "/photos/solo2.jpg",
      "/photos/solo3.jpg",
      "/photos/solo4.jpg",
      "/photos/solo5.jpg",
      "/photos/solo6.jpg",
    ],
    // Photos with both Kush & Tanisha together (with2 removed)
    withPhotos: [
      "/photos/with1.jpg",
      "/photos/with3.jpg",
    ],
    // Memory grid - mix of solo + with photos
    memoryGrid: [
      "/photos/solo5.jpg",
      "/photos/with1.jpg",
      "/photos/solo1.jpg",
      "/photos/with3.jpg",
    ],
  },
  texts: {
    welcomeHeading: "Happy Raksha Bandhan, Tanisha!",
    welcomeSub: "You're the best sister ever (even when you tease me)",
    awardTitle: "Lifetime Best Sister Award",
    awardRecipient: "Tanisha",
    awardQuote:
      "For being the most annoying and loving sister anyone could ask for \u2013 I wouldn't trade you for the world!",
    vinylLetter:
      "Dear Tanisha, on this Rakhi, I want you to know that even though you steal my clothes, win every argument, and have a talent for teasing me mercilessly \u2013 you're also the most caring, supportive, and fun person in my life. You've taught me patience (really!) and how to laugh at myself. I'm lucky to have you as my sister. Love you loads!",
    // Song lyric displayed on vinyl page
    songLyricFull: "\u201CTu hi savera, tu hi savere\u201D \u2014 andheron mein bhi tu roshni hai!",
    jarItems: [
      "Your smile that lights up the room",
      "How you always listen (even when I'm boring)",
      "Your kindness to everyone",
      "Your annoying talent for winning every fight",
      "The way you tease me and then hug me",
      "Your courage and strength",
    ],
    closingQuote:
      "May all the good things you've been waiting for finally find you this year. And may you always have the upper hand in our arguments! \u{1F609}",
    closingMessage: "Made with love by Kush (and a little bit of sibling rivalry)",
  },
};
// =================================================

export default CONFIG;
