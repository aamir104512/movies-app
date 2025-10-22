import React from 'react';
import {
  View,
  FlatList,
  Text,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import {useMovieList} from './useMovieList';
import {styles} from './MovieListScreen.styles';
import type {Movie} from '../../types/api';
import {MovieCard} from '../../components/MovieCard/MovieCard';
import {SearchBar} from '../../components/SearchBar/SearchBar';
import {DIMENSIONS} from '../../constants/dimensioins';
import {Colors} from '../../constants/colors';

interface MovieListScreenProps {
  navigation: any;
}

export const MovieListScreen: React.FC<MovieListScreenProps> = ({
  navigation,
}) => {
  const {
    movies,
    loading,
    error,
    refreshing,
    onRefresh,
    loadMore,
    onSearch,
    searchQuery,
  } = useMovieList();

  const handleMoviePress = (movie: Movie) => {
    navigation.navigate('MovieDetail', {movie});
  };

  const handleSearch = (query: string) => {
    onSearch(query);
  };

  const renderMovie = ({item}: {item: Movie}) => (
    <MovieCard movie={item} onPress={handleMoviePress} />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {searchQuery
          ? 'No movies found for your search'
          : 'No movies available'}
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>
          Something went wrong. Please try again.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={{paddingHorizontal: DIMENSIONS.spacing.md}}>
        <SearchBar onSearch={handleSearch} />
      </View>
      <FlatList
        data={movies}
        renderItem={renderMovie}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        style={{paddingHorizontal: DIMENSIONS.spacing.md}}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
