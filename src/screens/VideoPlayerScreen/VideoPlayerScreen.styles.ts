import {StyleSheet, Dimensions} from 'react-native';
import {Colors} from '../../constants/colors';
import {DIMENSIONS} from '../../constants/dimensioins';

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  videoContainer: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  webView: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    backgroundColor: Colors.black,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.black,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loadingText: {
    color: Colors.white,
    fontSize: DIMENSIONS.fontSize.lg,
    marginTop: DIMENSIONS.spacing.md,
    fontWeight: '500',
  },
  controlsOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  topControls: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
  },
  backButton: {
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 50,
    marginRight: DIMENSIONS.spacing.md,
  },
  movieTitle: {
    flex: 1,
    color: Colors.white,
    fontSize: DIMENSIONS.fontSize.lg,
    fontWeight: '600',
    textAlign: 'center',
  },
  closeButton: {
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 25,
    marginLeft: DIMENSIONS.spacing.md,
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  instructionText: {
    color: Colors.white,
    fontSize: DIMENSIONS.fontSize.sm,
    opacity: 0.8,
    flex: 1,
  },
  doneButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: Colors.primary,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  doneButtonText: {
    color: Colors.white,
    fontSize: DIMENSIONS.fontSize.md,
    fontWeight: '600',
  },
});
