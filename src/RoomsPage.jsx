import {useEffect, useState} from 'react';
import DateField from './DateField.jsx';

export default function RoomsPage({date, onDateChange, onBook}) {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    fetch(`/api/bookings?date=${date}&status=booked`).then((response) => response.json()).then(setBookings);
  }, [date]);

  return (
    <>
      <h1>Phòng họp</h1>
      <label className="date-picker">Ngày: <DateField value={date} onChange={onDateChange} /></label>
      <div className="cards">
        {rooms.map((room) => {
          const booked = bookings.filter((booking) => booking.roomId === room.id);
          return (
            <section className="card" key={room.id}>
              <h2>{room.name}</h2>
              <p>Sức chứa: {room.capacity} người</p>
              {booked.length === 0 && <p>Còn trống cả ngày</p>}
              {booked.map((booking) => (
                <p key={booking.id}>{booking.startTime}–{booking.endTime} đã đặt</p>
              ))}
              <button className="primary" onClick={() => onBook(room.id)}>Đặt phòng này</button>
            </section>
          );
        })}
      </div>
    </>
  );
}
