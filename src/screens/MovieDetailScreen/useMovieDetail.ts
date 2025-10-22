import {useQuery} from '@tanstack/react-query';
import {movieApi} from '../../api/movies';

export const useMovieDetail = (movieId: number) => {
  const {
    data: movieDetails,
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ['movie', 'details', movieId],
    queryFn: () => movieApi.getMovieDetails(movieId).then(res => res.data),
    enabled: !!movieId,
  });

  const {data: videosData} = useQuery({
    queryKey: ['movie', 'videos', movieId],
    queryFn: () => movieApi.getMovieVideos(movieId).then(res => res.data),
    enabled: !!movieId,
  });

  const videos = videosData?.results || [];

  return {
    movieDetails,
    videos,
    loading,
    error,
  };
};
