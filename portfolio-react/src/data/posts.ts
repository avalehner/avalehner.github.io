// Remove sample when the post is ready.
// Each key is a permanent URL slug. Add one string per paragraph.
export const posts = {
  echotrace: {
    sample: true,
    title: "can a song be a database for your memories?",
    body: [
      "A song can bring back a place, a person, or a particular afternoon. What if the file could carry the story, too?",
      "Echotrace explores that question by storing written memories inside a .wav file.",
    ],
  },
  tarolytics: {
    sample: true,
    title: "what makes a tarot reading worth tracking?",
    body: [
      "A single reading fits on a journal page. Finding every time the same card appeared over the past year takes a little more work.",
      "Tarolytics brings those entries together so readers can look for patterns across readings.",
    ],
  },
  "r3f-workshop": {
    sample: true,
    title: "a three.js workshop with Poimandres",
    body: [
      "A camera, a light, and a single object are enough to start experimenting with a scene. Move the light and the same shape can look almost flat or sharply carved.",
    ],
  },
  "recurse-center": {
    sample: true,
    title: "what I learned at Recurse Center",
    body: [
      "What changes when you choose your own programming projects and spend your days surrounded by people working on theirs?",
    ],
  },
  "creative-coding-posters": {
    sample: true,
    title: "creative coding posters",
    body: [
      "Start with a grid of identical marks. Rotate each one a little more than its neighbor and a wave begins to appear across the page.",
    ],
  },
  "advocacy-tool": {
    sample: true,
    title: "advocacy tool",
    body: [
      "Someone wants to speak up about a local issue. How quickly can they find out who makes the decision and when to get in touch?",
    ],
  },
};

export function postUrl(slug: keyof typeof posts) {
  return `#/blog/${slug}`;
}
