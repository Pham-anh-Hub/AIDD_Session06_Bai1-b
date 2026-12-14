# AGENTS.md — Ứng dụng đặt phòng họp

Chỉ ghi các quyết định của nhóm mà code hiện tại chưa thể hiện. Mỗi quyết định có cách kiểm tra trên web. Mockup tham chiếu: `docs/design-pack/rooms.png`, `docs/design-pack/my-bookings.png`.

## Quyết định

1. **Màu thương hiệu #b3121b** (chị Linh, 02/12). Nút chính và mục đang chọn trong thanh điều hướng dùng màu này.
   - Kiểm tra: nút "Đặt phòng" / "Đặt phòng này" có nền `rgb(179, 18, 27)`. Mục menu đang chọn có chữ đỏ và gạch chân đỏ. Mục không chọn thì không đỏ.
   - Nút phụ "Hủy lịch" là nút viền đỏ, nền trắng, như mockup.

2. **Ngày hiển thị dạng dd/mm/yyyy** (Hà, 03/12), ví dụ `14/12/2026`. Dữ liệu trong DB và API giữ `YYYY-MM-DD` (`2026-12-14`).
   - Kiểm tra: mọi ngày hiện ra trên giao diện, kể cả ô chọn ngày ở form đặt phòng, đều theo dd/mm/yyyy. Tab Network vẫn gửi và nhận `2026-12-14`.
   - Giờ giữ `HH:mm` 24 giờ, khoảng giờ viết `09:00–10:00`.

3. **Mọi danh sách trình bày bằng thẻ (card), không dùng bảng** (Nam, 05/12). Không dùng thẻ `<table>` ở bất kỳ màn nào.
   - Kiểm tra: thu cửa sổ về khoảng 375px. Các thẻ xếp thành một cột và trang không có thanh cuộn ngang.

4. **Hủy lịch là đổi trạng thái thành "đã hủy", không xóa dòng** (chị Linh, 08/12). Cuối tháng cần đếm số lịch bị hủy.
   - Kiểm tra: sau khi hủy, tải lại trang thì lịch đó vẫn nằm trong "Lịch của tôi" với nhãn "Đã hủy" và không còn nút "Hủy lịch". Trong DB dòng vẫn còn, cột trạng thái là đã hủy.
   - Không có thao tác `DELETE` nào trên bookings, ở cả API lẫn giao diện.

5. **Lịch đã hủy không chiếm phòng.** Hệ quả của quyết định 4: kiểm tra trùng giờ chỉ tính lịch đang "Đã đặt".
   - Kiểm tra: hủy một lịch, rồi đặt lại đúng phòng và khung giờ đó thì đặt được, không báo trùng.

6. **Hỏi xác nhận trước khi hủy** (Hà, 09/12). Hộp thoại bằng tiếng Việt, có hai lựa chọn rõ ràng (xác nhận hủy / giữ lại).
   - Kiểm tra: bấm "Hủy lịch" thì hộp xác nhận hiện ra và lịch chưa đổi. Chọn giữ lại thì lịch vẫn "Đã đặt". Chỉ khi xác nhận mới đổi sang "Đã hủy".

7. **App không thêm, sửa, xóa phòng** (Bình, 09/12). Hành chính quản lý phòng. Phòng chỉ đọc, lấy từ `GET /api/rooms`.
   - Kiểm tra: không có nút hay form quản lý phòng. Gọi `POST`, `PUT` hoặc `DELETE` lên `/api/rooms` trả về 404 hoặc 405.

8. **Một người dùng duy nhất là Nam, chưa có đăng nhập** (Nam, 10/12). Không có màn hình, form hay route đăng nhập, đăng ký hay đăng xuất.
   - Kiểm tra: mở app thì vào thẳng nội dung. Mọi lịch mới có chủ là `Nam`. "Lịch của tôi" chỉ hiện lịch của Nam, không hiện lịch của người khác (ví dụ lịch của Hà trong dữ liệu mẫu).

9. **Không chép dữ liệu giả từ mockup vào app** (Nam, 10/12). Tên người, ảnh đại diện và các dòng lịch trong ảnh chỉ để minh họa bố cục, ví dụ lịch "Ôn tập sprint" ngày 11/12/2026. Dữ liệu hiển thị phải lấy từ DB.
   - Kiểm tra: không có chuỗi hay ảnh nào lấy từ mockup được viết cứng trong `src/`. Lịch nào hiện trên app thì phải có trong DB.

10. **Thanh điều hướng có đúng 3 mục, theo thứ tự: "Đặt phòng", "Phòng họp", "Lịch của tôi"**, kèm tên app "Đặt phòng họp" bên trái (theo mockup).
    - Kiểm tra: ba mục hiện ở mọi màn. Chuyển mục thì mục đó được tô đỏ theo quyết định 1.

11. **Màn "Phòng họp"**: mỗi phòng là một thẻ gồm tên, sức chứa (`Sức chứa: N người`), các khung giờ đã đặt trong ngày đang xem (`09:00–10:00 đã đặt`) hoặc `Còn trống cả ngày`, và nút "Đặt phòng này". Bên trên có bộ chọn ngày.
    - Kiểm tra: đổi ngày thì khung giờ đã đặt đổi theo. Lịch đã hủy không hiện ở đây. Bấm "Đặt phòng này" thì mở form đặt phòng với phòng đó đã được chọn sẵn.

12. **Màn "Lịch của tôi"**: mỗi lịch là một thẻ gồm nội dung, tên phòng, `ngày · giờ bắt đầu–giờ kết thúc`, nhãn trạng thái ("Đã đặt" nền xanh nhạt, "Đã hủy" nền xám) và nút "Hủy lịch" (chỉ có ở lịch "Đã đặt").
    - Kiểm tra: lịch đã hủy vẫn hiện, có nhãn xám và không có nút hủy. Lịch mới đặt xuất hiện ngay trong danh sách.

## Ranh giới chung

- Chưa có yêu cầu nào ngoài danh sách trên. Muốn thêm tính năng thì hỏi nhóm trước.
- Không ghi lại những điều code đã làm đúng, như thông báo tiếng Việt, API đặt phòng và kiểm tra trùng giờ.
