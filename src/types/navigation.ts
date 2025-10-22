import type {StackScreenProps} from '@react-navigation/stack';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import type {Movie} from './api';

export type RootStackParamList = {
  MainTabs: undefined;
  MovieDetail: {movie: Movie};
  VideoPlayer: {videoKey: string; movieTitle: string};
  SeatSelection: {movie: Movie};
};

export type MainTabParamList = {
  Movies: undefined;
  Search: undefined;
  Favorites: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  StackScreenProps<RootStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  BottomTabScreenProps<MainTabParamList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
