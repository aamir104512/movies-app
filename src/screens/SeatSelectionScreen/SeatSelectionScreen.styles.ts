import {StyleSheet} from 'react-native';
import {Colors} from '../../constants/colors';
import {DIMENSIONS} from '../../constants/dimensioins';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: DIMENSIONS.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    marginTop: 20,
  },
  backButton: {
    padding: DIMENSIONS.spacing.sm,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: DIMENSIONS.fontSize.lg,
    fontWeight: '600',
  },
  placeholder: {
    width: 40,
  },
  movieInfo: {
    padding: DIMENSIONS.spacing.md,
    alignItems: 'center',
  },
  movieTitle: {
    color: Colors.textPrimary,
    fontSize: DIMENSIONS.fontSize.lg,
    fontWeight: '600',
    marginBottom: DIMENSIONS.spacing.xs,
  },
  showTime: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.md,
  },
  screenContainer: {
    alignItems: 'center',
    marginVertical: DIMENSIONS.spacing.lg,
  },
  screenText: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.sm,
    fontWeight: '600',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  screen: {
    width: '80%',
    height: 3,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  seatsScrollView: {
    flex: 1,
    paddingHorizontal: DIMENSIONS.spacing.md,
  },
  seatsWrapper: {
    paddingBottom: DIMENSIONS.spacing.xl,
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
  },
  rowLabel: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.sm,
    fontWeight: '600',
    width: 20,
    textAlign: 'center',
  },
  seatsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: DIMENSIONS.spacing.sm,
  },
  seat: {
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.white,
  },
  seatSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  seatUnavailable: {
    backgroundColor: Colors.gray[200],
    borderColor: Colors.gray[300],
  },
  seatText: {
    fontSize: DIMENSIONS.fontSize.sm,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  seatTextSelected: {
    color: Colors.white,
  },
  seatTextUnavailable: {
    color: Colors.gray[400],
  },
  selectedSeatInfo: {
    padding: DIMENSIONS.spacing.md,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    alignItems: 'center',
  },
  selectedSeatText: {
    color: Colors.textPrimary,
    fontSize: DIMENSIONS.fontSize.md,
    fontWeight: '600',
    marginBottom: DIMENSIONS.spacing.xs,
  },
  priceText: {
    color: Colors.textSecondary,
    fontSize: DIMENSIONS.fontSize.sm,
  },
  confirmContainer: {
    padding: DIMENSIONS.spacing.md,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});
