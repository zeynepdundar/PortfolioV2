/** The still shown until a video loads: the poster that sits next to it, e.g. pokedex.mp4 → pokedex.poster.webp. */
export function posterFor(src: string) {
  return src.replace(/\.mp4$/, ".poster.webp");
}
