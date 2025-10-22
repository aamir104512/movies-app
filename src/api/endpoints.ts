export const ENDPOINTS = {
  MOVIES: {
    UPCOMING: '/movie/upcoming',
    DETAILS: (id: number) => `/movie/${id}`,
    VIDEOS: (id: number) => `/movie/${id}/videos`,
    IMAGES: (id: number) => `/movie/${id}/images`,
    SEARCH: '/search/movie',
  },
} as const;
