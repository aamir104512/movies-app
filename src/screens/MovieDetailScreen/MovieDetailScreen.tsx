import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';
import {useMovieDetail} from './useMovieDetail';
import {styles} from './MovieDetailScreen.styles';
import {API_CONFIG, IMAGE_SIZES} from '../../constants/config';
import {Button} from '../../components/Button/Button';

interface MovieDetailScreenProps {
  route: {
    params: {
      movie: {
        id: number;
        title: string;
        overview: string;
        poster_path: string | null;
        backdrop_path: string | null;
        release_date: string;
        vote_average: number;
      };
    };
  };
  navigation: any;
}

export const MovieDetailScreen: React.FC<MovieDetailScreenProps> = ({
  route,
  navigation,
}) => {
  const {movie} = route.params;
  const {movieDetails, videos, loading, error} = useMovieDetail(movie.id);

  const handleWatchTrailer = () => {
    if (videos && videos.length > 0) {
      const trailer = videos.find(
        video => video.type === 'Trailer' && video.site === 'YouTube',
      );
      if (trailer) {
        navigation.navigate('VideoPlayer', {
          videoKey: trailer.key,
          movieTitle: movie.title,
        });
      }
    }
  };

  const handleBookTickets = () => {
    navigation.navigate('SeatSelection', {movie});
  };

  const backdropUrl = movie.backdrop_path
    ? `${API_CONFIG.IMAGE_BASE_URL}/${IMAGE_SIZES.LARGE}${movie.backdrop_path}`
    : null;

  const posterUrl = movie.poster_path
    ? `${API_CONFIG.IMAGE_BASE_URL}/${IMAGE_SIZES.MEDIUM}${movie.poster_path}`
    : null;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Failed to load movie details</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.backdropContainer}>
          {backdropUrl ? (
            <Image source={{uri: backdropUrl}} style={styles.backdrop} />
          ) : (
            <View style={styles.backdropPlaceholder} />
          )}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.movieInfo}>
            <View style={styles.posterContainer}>
              {posterUrl ? (
                <Image source={{uri: posterUrl}} style={styles.poster} />
              ) : (
                <View style={styles.posterPlaceholder} />
              )}
            </View>

            <View style={styles.movieDetails}>
              <Text style={styles.title}>{movie.title}</Text>
              <Text style={styles.releaseDate}>
                {new Date(movie.release_date).getFullYear()}
              </Text>
              <View style={styles.ratingContainer}>
                <Icon name="star" size={16} color="#FFD700" />
                <Text style={styles.rating}>
                  {movie.vote_average.toFixed(1)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.overviewSection}>
            <Text style={styles.sectionTitle}>Overview</Text>
            <Text style={styles.overview}>{movie.overview}</Text>
          </View>

          {movieDetails && (
            <View style={styles.detailsSection}>
              <Text style={styles.sectionTitle}>Details</Text>
              {movieDetails.genres && (
                <View style={styles.genresContainer}>
                  <Text style={styles.detailLabel}>Genres: </Text>
                  <Text style={styles.detailValue}>
                    {movieDetails.genres.map(genre => genre.name).join(', ')}
                  </Text>
                </View>
              )}
              {movieDetails.runtime && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Duration: </Text>
                  <Text style={styles.detailValue}>
                    {movieDetails.runtime} minutes
                  </Text>
                </View>
              )}
              {movieDetails.status && (
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Status: </Text>
                  <Text style={styles.detailValue}>{movieDetails.status}</Text>
                </View>
              )}
            </View>
          )}

          <View style={styles.actionButtons}>
            <Button
              title="Watch Trailer"
              onPress={handleWatchTrailer}
              variant="secondary"
              style={styles.trailerButton}
            />
            <Button
              title="Book Tickets"
              onPress={handleBookTickets}
              style={styles.bookButton}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};
