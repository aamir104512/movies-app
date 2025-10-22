import {StyleSheet} from 'react-native';
import {Colors} from '../../constants/colors';
import {DIMENSIONS} from '../../constants/dimensioins';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    marginBottom: DIMENSIONS.spacing.md,
    overflow: 'hidden',
    shadowColor: Colors.black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  imageContainer: {
    height: 200,
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.sm,
  },
  content: {
    padding: DIMENSIONS.spacing.md,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: DIMENSIONS.fontSize.lg,
    fontWeight: '600',
    marginBottom: DIMENSIONS.spacing.xs,
  },
  releaseDate: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.sm,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    color: Colors.warning,
    fontSize: DIMENSIONS.fontSize.sm,
    fontWeight: '500',
  },
});
