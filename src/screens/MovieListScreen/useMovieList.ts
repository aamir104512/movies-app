import {useState, useCallback} from 'react';
import {useQuery} from '@tanstack/react-query';
import {movieApi} from '../../api/movies';

export const useMovieList = () => {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data,
    isLoading: loading,
    error,
    refetch,
    isRefetching: refreshing,
  } = useQuery({
    queryKey: searchQuery
      ? ['movies', 'search', searchQuery, page]
      : ['movies', 'upcoming', page],
    queryFn: () =>
      searchQuery
        ? movieApi.searchMovies(searchQuery, page).then(res => res.data)
        : movieApi.getUpcomingMovies(page).then(res => res.data),
    enabled: true,
  });

  const movies = data?.results || [];

  const onRefresh = useCallback(() => {
    setPage(1);
    refetch();
  }, [refetch]);

  const loadMore = useCallback(() => {
    if (!loading) {
      setPage(prev => prev + 1);
    }
  }, [loading]);

  const onSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setPage(1);
  }, []);

  return {
    movies,
    loading,
    error,
    refreshing,
    onRefresh,
    loadMore,
    onSearch,
    searchQuery,
  };
};
