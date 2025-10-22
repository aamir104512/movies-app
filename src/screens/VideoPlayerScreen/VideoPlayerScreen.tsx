import React, {useState, useRef} from 'react';
import {View, Text, TouchableOpacity, StatusBar, Alert} from 'react-native';
import {WebView} from 'react-native-webview';
import Icon from '@react-native-vector-icons/ionicons';
import {styles} from './VideoPlayerScreen.styles';
import {Colors} from '../../constants/colors';

interface VideoPlayerScreenProps {
  route: {
    params: {
      videoKey: string;
      movieTitle: string;
    };
  };
  navigation: any;
}

export const VideoPlayerScreen: React.FC<VideoPlayerScreenProps> = ({
  route,
  navigation,
}) => {
  const {videoKey, movieTitle} = route.params;
  const [isLoading, setIsLoading] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const webViewRef = useRef<WebView>(null);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleError = () => {
    Alert.alert(
      'Playback Error',
      'Unable to play the trailer. Please try again.',
      [{text: 'OK', onPress: handleBack}],
    );
  };

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  const handleLoadEnd = () => {
    setIsLoading(false);
  };

  const youtubeUrl = `https://www.youtube.com/embed/${videoKey}?autoplay=1&controls=1&modestbranding=0&playsinline=0&rel=0&fs=1&cc_load_policy=0&iv_load_policy=3&showinfo=0`;

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <TouchableOpacity
        style={styles.videoContainer}
        activeOpacity={1}
        onPress={toggleControls}>
        <WebView
          ref={webViewRef}
          source={{uri: youtubeUrl}}
          style={styles.webView}
          allowsFullscreenVideo
          javaScriptEnabled
          domStorageEnabled
          onLoadEnd={handleLoadEnd}
          onError={handleError}
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
          startInLoadingState
        />
      </TouchableOpacity>

      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingContainer}>
            <Icon name="play-circle" size={60} color={Colors.primary} />
            <Text style={styles.loadingText}>Loading trailer...</Text>
          </View>
        </View>
      )}

      {showControls && (
        <View style={styles.controlsOverlay}>
          <View style={styles.topControls}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Icon name="close" size={24} color={Colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};
