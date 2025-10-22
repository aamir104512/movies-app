import {StyleSheet} from 'react-native';
import {Colors} from '../../constants/colors';
import {DIMENSIONS} from '../../constants/dimensioins';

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
  listContainer: {
    paddingBottom: DIMENSIONS.spacing.xxl,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: DIMENSIONS.spacing.xxl,
  },
  emptyText: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.md,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: DIMENSIONS.spacing.lg,
  },
  errorText: {
    color: Colors.error,
    fontSize: DIMENSIONS.fontSize.md,
    textAlign: 'center',
  },
});
