/** Lets `import demoVideo from "../assets/demoVideo.mp4"` type-check. The bundler emits a URL string. */
declare module "*.mp4" {
  const src: string;
  export default src;
}
