import { createServer } from 'node:http';
import { db } from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    return send(response, 200, db.prepare('SELECT * FROM rooms').all());
  }
  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    const conditions = [];
    const params = [];
    for (const [param, column] of [['date', 'b.date'], ['owner', 'b.owner'], ['status', 'b.status']]) {
      if (url.searchParams.get(param)) {
        conditions.push(`${column} = ?`);
        params.push(url.searchParams.get(param));
      }
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    return send(
      response,
      200,
      db
        .prepare(
          `SELECT b.id, b.room_id AS roomId, r.name AS roomName, b.owner, b.title, b.date,
                  b.start_time AS startTime, b.end_time AS endTime, b.status
           FROM bookings b JOIN rooms r ON r.id = b.room_id ${where} ORDER BY b.date, b.start_time`,
        )
        .all(...params),
    );
  }
  const cancel = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
  if (request.method === 'POST' && cancel) {
    const result = db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(Number(cancel[1]));
    if (!result.changes) return send(response, 404, { error: 'Không tìm thấy lịch' });
    return send(response, 200, { ok: true });
  }
  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    for await (const chunk of request) raw += chunk;
    const { roomId, owner, title, date, startTime, endTime } = JSON.parse(raw);
    if (!roomId || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, { error: 'Thông tin chưa hợp lệ' });
    }
    const clash = db
      .prepare(`SELECT id FROM bookings WHERE status = 'booked' AND room_id = ? AND date = ? AND start_time < ? AND end_time > ?`)
      .get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, { error: 'Phòng đã có người đặt trong giờ này' });
    db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)').run(
      roomId, owner, title, date, startTime, endTime,
    );
    return send(response, 201, { ok: true });
  }
  return send(response, 404, { error: 'Không tìm thấy' });
}).listen(5191, () => console.log('API: http://localhost:5191'));
