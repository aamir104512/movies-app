import {apiClient} from './client';
import {ENDPOINTS} from './endpoints';
import type {
  MovieListResponse,
  MovieDetails,
  VideoResponse,
} from '../types/api';

export const movieApi = {
  getUpcomingMovies: (page: number = 1) =>
    apiClient.get<MovieListResponse>(ENDPOINTS.MOVIES.UPCOMING, {
      params: {page},
    }),

  getMovieDetails: (id: number) =>
    apiClient.get<MovieDetails>(ENDPOINTS.MOVIES.DETAILS(id)),

  getMovieVideos: (id: number) =>
    apiClient.get<VideoResponse>(ENDPOINTS.MOVIES.VIDEOS(id)),

  getMovieImages: (id: number) => apiClient.get(ENDPOINTS.MOVIES.IMAGES(id)),

  searchMovies: (query: string, page: number = 1) =>
    apiClient.get<MovieListResponse>(ENDPOINTS.MOVIES.SEARCH, {
      params: {query, page},
    }),
};
