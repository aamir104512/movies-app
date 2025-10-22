import React from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {useSearch} from './useSearch';
import {styles} from './SearchScreen.styles';
import type {Movie} from '../../types/api';
import {MovieCard} from '../../components/MovieCard/MovieCard';
import {SearchBar} from '../../components/SearchBar/SearchBar';
import {Colors} from '../../constants/colors';
import {DIMENSIONS} from '../../constants/dimensioins';

interface SearchScreenProps {
  navigation: any;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({navigation}) => {
  const {searchQuery, searchResults, loading, error, onSearch, clearSearch} =
    useSearch();

  const handleMoviePress = (movie: Movie) => {
    navigation.navigate('MovieDetail', {movie});
  };

  const renderMovie = ({item}: {item: Movie}) => (
    <MovieCard movie={item} onPress={handleMoviePress} />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {searchQuery
          ? 'No movies found for your search'
          : 'Search for movies to get started'}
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

  const renderHeader = () => (
    <View>
      <SearchBar onSearch={onSearch} placeholder="Search for movies..." />
      {searchQuery ? (
        <View style={styles.queryContainer}>
          <Text style={styles.queryText}>Results for “{searchQuery}”</Text>
          <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>×</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={searchResults}
        renderItem={renderMovie}
        keyExtractor={item => item.id.toString()}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
};
