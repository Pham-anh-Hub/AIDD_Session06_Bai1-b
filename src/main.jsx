import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import RoomsPage from './RoomsPage.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';
import './styles.css';

const tabs = [
  ['book', 'Đặt phòng'],
  ['rooms', 'Phòng họp'],
  ['mine', 'Lịch của tôi'],
];

function App() {
  const [tab, setTab] = useState('rooms');
  const [date, setDate] = useState('2026-12-14');
  const [roomId, setRoomId] = useState(null);

  const book = (id) => {
    setRoomId(id);
    setTab('book');
  };

  return (
    <>
      <nav className="navbar">
        <strong className="brand">Đặt phòng họp</strong>
        {tabs.map(([key, label]) => (
          <button key={key} className={`nav-item${tab === key ? ' active' : ''}`} onClick={() => setTab(key)}>
            {label}
          </button>
        ))}
      </nav>
      <main>
        {tab === 'book' && (
          <>
            <h1>Đặt phòng</h1>
            <BookingForm key={roomId} initialRoomId={roomId} initialDate={date} />
          </>
        )}
        {tab === 'rooms' && <RoomsPage date={date} onDateChange={setDate} onBook={book} />}
        {tab === 'mine' && <MyBookingsPage />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
