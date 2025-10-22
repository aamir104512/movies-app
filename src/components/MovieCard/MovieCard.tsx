import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {styles} from './MovieCard.styles';
import {API_CONFIG, IMAGE_SIZES} from '../../constants/config';
import type {Movie} from '../../types/api';

interface MovieCardProps {
  movie: Movie;
  onPress: (movie: Movie) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({movie, onPress}) => {
  const imageUrl = movie.poster_path
    ? `${API_CONFIG.IMAGE_BASE_URL}/${IMAGE_SIZES.MEDIUM}${movie.poster_path}`
    : null;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(movie)}
      activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        {imageUrl ? (
          <Image source={{uri: imageUrl}} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>No Image</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={styles.releaseDate}>
          {new Date(movie.release_date).getFullYear()}
        </Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>⭐ {movie.vote_average.toFixed(1)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
