import {useEffect, useState} from 'react';
import {toDisplay} from './dates.js';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [pending, setPending] = useState(null);

  const load = () => fetch('/api/bookings?owner=Nam').then((response) => response.json()).then(setBookings);

  useEffect(() => {
    load();
  }, []);

  const confirmCancel = async () => {
    await fetch(`/api/bookings/${pending.id}/cancel`, {method: 'POST'});
    setPending(null);
    load();
  };

  return (
    <>
      <h1>Lịch của tôi</h1>
      <div className="cards">
        {bookings.map((booking) => (
          <section className="card" key={booking.id}>
            <h2>{booking.title}</h2>
            <p>{booking.roomName}</p>
            <p>{toDisplay(booking.date)} · {booking.startTime}–{booking.endTime}</p>
            <p>
              {booking.status === 'booked' ? (
                <span className="badge badge-booked">Đã đặt</span>
              ) : (
                <span className="badge badge-cancelled">Đã hủy</span>
              )}
            </p>
            {booking.status === 'booked' && (
              <button className="outline" onClick={() => setPending(booking)}>Hủy lịch</button>
            )}
          </section>
        ))}
      </div>
      {pending && (
        <div className="overlay">
          <div className="dialog" role="dialog" aria-modal="true">
            <p>Bạn có chắc muốn hủy lịch "{pending.title}" không?</p>
            <div className="actions">
              <button className="primary" onClick={confirmCancel}>Xác nhận hủy</button>
              <button className="outline" onClick={() => setPending(null)}>Giữ lại</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
