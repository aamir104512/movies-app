import {useState, useCallback, useMemo} from 'react';

interface Seat {
  id: string;
  row: string;
  number: number;
  isAvailable: boolean;
  isSelected: boolean;
  price: number;
}

export const useSeatSelection = () => {
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);

  const seats = useMemo(() => {
    const seatLayout: Seat[] = [];
    const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
    const seatsPerRow = 7;

    const reservedSeats = [
      'A1',
      'A2',
      'B3',
      'C5',
      'D2',
      'D3',
      'E1',
      'E8',
      'F4',
      'F5',
    ];

    rows.forEach((row, rowIndex) => {
      for (let seatNum = 1; seatNum <= seatsPerRow; seatNum++) {
        const seatId = `${row}${seatNum}`;
        const isReserved = reservedSeats.includes(seatId);
        const price = rowIndex <= 2 ? 15 : rowIndex <= 4 ? 12 : 10;

        seatLayout.push({
          id: seatId,
          row,
          number: seatNum,
          isAvailable: !isReserved,
          isSelected: selectedSeat === seatId,
          price,
        });
      }
    });

    return seatLayout;
  }, [selectedSeat]);

  const selectSeat = useCallback((seatId: string) => {
    setSelectedSeat(seatId);
  }, []);

  const confirmBooking = useCallback(() => {
    if (!selectedSeat) {
      return false;
    }

    console.log('Booking confirmed for seat:', selectedSeat);
    setSelectedSeat(null);
    return true;
  }, [selectedSeat]);

  const totalPrice = selectedSeat
    ? seats.find(s => s.id === selectedSeat)?.price || 0
    : 0;

  return {
    seats,
    selectedSeat,
    totalPrice,
    selectSeat,
    confirmBooking,
  };
};
