import {StyleSheet, Dimensions} from 'react-native';
import {Colors} from '../../constants/colors';
import {DIMENSIONS} from '../../constants/dimensioins';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    color: Colors.textPrimary,
    fontSize: DIMENSIONS.fontSize.lg,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: DIMENSIONS.spacing.lg,
  },
  errorText: {
    color: Colors.error,
    fontSize: DIMENSIONS.fontSize.md,
    textAlign: 'center',
  },
  backdropContainer: {
    height: SCREEN_HEIGHT * 0.4,
    position: 'relative',
  },
  backdrop: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backdropPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.surfaceVariant,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    padding: 8,
  },
  content: {
    flex: 1,
    padding: DIMENSIONS.spacing.md,
  },
  movieInfo: {
    flexDirection: 'row',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  posterContainer: {
    marginRight: DIMENSIONS.spacing.md,
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: DIMENSIONS.borderRadius.md,
  },
  posterPlaceholder: {
    width: 120,
    height: 180,
    backgroundColor: Colors.surfaceVariant,
    borderRadius: DIMENSIONS.borderRadius.md,
  },
  movieDetails: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  title: {
    color: Colors.textPrimary,
    fontSize: DIMENSIONS.fontSize.xxl,
    fontWeight: 'bold',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  releaseDate: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.md,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    color: Colors.warning,
    fontSize: DIMENSIONS.fontSize.md,
    fontWeight: '600',
    marginLeft: DIMENSIONS.spacing.xs,
  },
  overviewSection: {
    marginBottom: DIMENSIONS.spacing.lg,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: DIMENSIONS.fontSize.lg,
    fontWeight: '600',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  overview: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.md,
    lineHeight: 22,
  },
  detailsSection: {
    marginBottom: DIMENSIONS.spacing.lg,
  },
  genresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: DIMENSIONS.spacing.xs,
  },
  detailLabel: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.sm,
    fontWeight: '600',
  },
  detailValue: {
    color: Colors.textPrimary,
    fontSize: DIMENSIONS.fontSize.sm,
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: DIMENSIONS.spacing.lg,
  },
  trailerButton: {
    flex: 1,
    marginRight: DIMENSIONS.spacing.sm,
  },
  bookButton: {
    flex: 1,
    marginLeft: DIMENSIONS.spacing.sm,
  },
});
