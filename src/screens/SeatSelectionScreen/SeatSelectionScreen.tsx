import React from 'react';
import {View, Text, TouchableOpacity, ScrollView, Alert} from 'react-native';
import Icon from '@react-native-vector-icons/ionicons';
import {Button} from '../../components/Button/Button';
import {useSeatSelection} from './useSeatSelection';
import {styles} from './SeatSelectionScreen.styles';
import {Colors} from '../../constants/colors';

interface SeatSelectionScreenProps {
  route: {
    params: {
      movie: {
        id: number;
        title: string;
        poster_path: string | null;
      };
    };
  };
  navigation: any;
}

export const SeatSelectionScreen: React.FC<SeatSelectionScreenProps> = ({
  route,
  navigation,
}) => {
  const {movie} = route.params;
  const {seats, selectedSeat, totalPrice, selectSeat, confirmBooking} =
    useSeatSelection();

  const handleSeatSelect = (seatId: string) => {
    selectSeat(seatId);
  };

  const handleConfirmBooking = () => {
    if (!selectedSeat) {
      Alert.alert('No Seat Selected', 'Please select a seat.');
      return;
    }

    Alert.alert(
      'Confirm Booking',
      `Book seat ${selectedSeat} for ${movie.title}?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Confirm',
          onPress: () => {
            const success = confirmBooking();
            if (success) {
              navigation.goBack();
            }
          },
        },
      ],
    );
  };

  const renderSeats = () => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F'];

    return rows.map(row => {
      const rowSeats = seats.filter(seat => seat.row === row);

      return (
        <View key={row} style={styles.seatRow}>
          <Text style={styles.rowLabel}>{row}</Text>
          <View style={styles.seatsContainer}>
            {rowSeats.map(seat => (
              <TouchableOpacity
                key={seat.id}
                style={[
                  styles.seat,
                  !seat.isAvailable && styles.seatUnavailable,
                  seat.isSelected && styles.seatSelected,
                ]}
                onPress={() => seat.isAvailable && handleSeatSelect(seat.id)}
                disabled={!seat.isAvailable}>
                <Text
                  style={[
                    styles.seatText,
                    !seat.isAvailable && styles.seatTextUnavailable,
                    seat.isSelected && styles.seatTextSelected,
                  ]}>
                  {seat.number}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.rowLabel}>{row}</Text>
        </View>
      );
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Seat</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Movie Info */}
      <View style={styles.movieInfo}>
        <Text style={styles.movieTitle}>{movie.title}</Text>
        <Text style={styles.showTime}>Today, 7:00 PM</Text>
      </View>

      {/* Screen */}
      <View style={styles.screenContainer}>
        <Text style={styles.screenText}>SCREEN</Text>
        <View style={styles.screen} />
      </View>

      {/* Seats */}
      <ScrollView
        style={styles.seatsScrollView}
        showsVerticalScrollIndicator={false}>
        <View style={styles.seatsWrapper}>{renderSeats()}</View>
      </ScrollView>

      {selectedSeat && (
        <View style={styles.selectedSeatInfo}>
          <Text style={styles.selectedSeatText}>Selected: {selectedSeat}</Text>
          <Text style={styles.priceText}>Price: ${totalPrice}</Text>
        </View>
      )}

      <View style={styles.confirmContainer}>
        <Button
          title={selectedSeat ? `Book Seat ${selectedSeat}` : 'Select a Seat'}
          onPress={handleConfirmBooking}
          disabled={!selectedSeat}
        />
      </View>
    </View>
  );
};
