import {useState, useCallback} from 'react';
import {useQuery} from '@tanstack/react-query';
import {movieApi} from '../../api/movies';

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data,
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ['movies', 'search', searchQuery],
    queryFn: () => movieApi.searchMovies(searchQuery).then(res => res.data),
    enabled: searchQuery.length > 2,
    staleTime: 2 * 60 * 1000,
  });

  const searchResults = data?.results || [];

  const onSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  return {
    searchQuery,
    searchResults,
    loading,
    error,
    onSearch,
    clearSearch,
  };
};
