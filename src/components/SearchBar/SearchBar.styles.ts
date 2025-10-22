import {StyleSheet} from 'react-native';
import {Colors} from '../../constants/colors';
import {DIMENSIONS} from '../../constants/dimensioins';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceVariant,
    borderRadius: DIMENSIONS.borderRadius.lg,
    paddingHorizontal: DIMENSIONS.spacing.md,
    marginRight: DIMENSIONS.spacing.sm,
  },
  searchIcon: {
    marginRight: DIMENSIONS.spacing.sm,
  },
  input: {
    flex: 1,
    height: DIMENSIONS.inputHeight,
    color: Colors.textPrimary,
    fontSize: DIMENSIONS.fontSize.md,
  },
  clearButton: {
    padding: DIMENSIONS.spacing.xs,
  },
  searchButton: {
    backgroundColor: Colors.primary,
    borderRadius: DIMENSIONS.borderRadius.lg,
    width: DIMENSIONS.inputHeight,
    height: DIMENSIONS.inputHeight,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
