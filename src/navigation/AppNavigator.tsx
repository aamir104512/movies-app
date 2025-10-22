import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from '@react-native-vector-icons/ionicons';

import {MovieListScreen} from '../screens/MovieListScreen/MovieListScreen';
import {MovieDetailScreen} from '../screens/MovieDetailScreen/MovieDetailScreen';
import {Colors} from '../constants/colors';
import {SearchScreen} from '../screens/SearchScreen/SearchScreen';
import {SeatSelectionScreen} from '../screens/SeatSelectionScreen/SeatSelectionScreen';
import type {RootStackParamList} from '../types/navigation';
import {VideoPlayerScreen} from '../screens/VideoPlayerScreen/VideoPlayerScreen';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string;

          if (route.name === 'Movies') {
            iconName = focused ? 'film' : 'film-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Favorites') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Icon name={iconName as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          overflow: 'hidden',
          position: 'absolute',
          height: 70,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: Colors.white,
        },
        tabBarItemStyle: {
          paddingTop: 8,
        },
        headerShown: false,
      })}>
      <Tab.Screen
        name="Movies"
        component={MovieListScreen}
        options={{title: 'Upcoming Movies'}}
      />
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{title: 'Search Movies'}}
      />
      <Tab.Screen
        name="Favorites"
        component={SearchScreen}
        options={{title: 'Favorites'}}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />
        <Stack.Screen name="MovieDetail" component={MovieDetailScreen} />
        <Stack.Screen name="SeatSelection" component={SeatSelectionScreen} />
        <Stack.Screen name="VideoPlayer" component={VideoPlayerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
