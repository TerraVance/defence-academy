export type AcademyVideo = {
  title: string;
  caption: string;
  src: string;
  poster: string;
};

/** Add a film by setting `src` to a file under `public/` or a hosted URL the academy owns. */
export const academyVideos: AcademyVideo[] = [];
