import {StyleSheet} from 'react-native';
import {Colors} from '../../constants/colors';
import {DIMENSIONS} from '../../constants/dimensioins';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContainer: {
    padding: DIMENSIONS.spacing.md,
    paddingBottom: DIMENSIONS.spacing.xxl,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: DIMENSIONS.spacing.xxl,
    marginTop: DIMENSIONS.spacing.xl,
  },
  emptyText: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.md,
    textAlign: 'center',
    lineHeight: 24,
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
  queryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    backgroundColor: Colors.info,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  queryText: {
    fontSize: 14,
    color: Colors.white,
    fontWeight: 'bold',
    flex: 1,
  },
  clearButton: {
    marginLeft: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  clearButtonText: {
    fontSize: 18,
    color: Colors.white,
    fontWeight: 'bold',
  },
});
