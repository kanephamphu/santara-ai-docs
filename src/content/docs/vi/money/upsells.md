---
title: Upsell
description: Trả phòng muộn, nhận phòng sớm và đêm tăng thêm, được tìm ra từ lịch và chào trước khi khách kịp nghĩ tới — cùng các dịch vụ trả phí khách tự đặt từ sổ tay hướng dẫn.
sidebar:
  order: 3
---

![Màn hình Bán thêm: giá trị đã ghi nhận tháng này, tiềm năng đang mở, số lời chào sẵn sàng nhắn tin và sắp hết hạn, các ưu đãi theo phòng cùng cơ hội hàng đầu, và Hàng đợi quản lý với nút Gửi tất cả.](/screens/upsells.vi.png)

Upsell là một đêm hoặc một giờ bạn đã có, bán cho khách đang ở. Santara AI tìm ra chúng bằng cách đọc
lịch, không phải bằng cách đoán khách muốn gì.

## Nó tìm gì

Ba lời chào, mỗi cái là một quy tắc bạn bật, tắt và định giá trong [Cài đặt](#cài-đặt):

| Lời chào | Khi nào được chào | Cách tính giá |
| --- | --- | --- |
| **Nhận phòng sớm** | Vào ngày khách đến, nếu đêm trước còn trống | Phần trăm của một đêm |
| **Trả phòng muộn** | Vào sáng ngày trả phòng, nếu hôm đó không có khách đến | Phần trăm của một đêm |
| **Gia hạn lưu trú** | Trước khi trả phòng, nếu đêm tiếp theo còn trống | Giá mỗi đêm trừ phần giảm giá |

Tất cả đều dựa trên lịch và mang tính tất định: nếu đêm đó thực sự trống và thời điểm phù hợp, cơ hội
tồn tại. Nếu không, không có lời chào nào được tạo ra.

## Xử lý dòng cơ hội

Màn hình **Bán thêm** mở đầu bằng bốn con số — **Đã ghi nhận tháng này**, **Tiềm năng đang mở**,
**Sẵn sàng nhắn tin** và **Sắp hết hạn** — rồi tới **Ưu đãi theo phòng**: phòng có giá trị cao nhất
lên trước, mỗi phòng kèm **Cơ hội hàng đầu**, cái sắp hết hạn trước xếp trước. Mở một cơ hội để xem:

- **Dữ kiện phía sau** — lượt đặt, các đêm trống, mức giá dùng làm cơ sở.
- **Vì sao được khuyến nghị** — tín hiệu và độ tin cậy phía sau điểm số.
- **Ràng buộc thời điểm** — khung vận hành, xung đột, và bất cứ điều gì đang kìm nó lại.
- **Duyệt ưu đãi**, mở bản nháp tin nhắn gửi khách trong [Tin nhắn](/vi/daily/messages/), sẵn sàng
  gửi.

Số liệu doanh thu và công suất không nằm ở màn hình này; chúng ở **Báo cáo → Hiệu quả kinh doanh**.

### Gửi nhiều lời chào một lúc

**Hàng đợi quản lý** liệt kê các lời chào đã có tin nhắn sẵn sàng. **Gửi tất cả** mở **Gửi tin nhắn bán
thêm** với lời chào giá trị cao nhất của mỗi khách đã được chọn sẵn — mỗi khách một lời chào. Đổi lựa
chọn hoặc bỏ tích bất kỳ mục nào, rồi bấm **Gửi tất cả**: tin nhắn được gửi lần lượt từng cái, tiến độ
của từng khách hiện ra, và **Dừng** sẽ ngưng phần còn lại.

## Khi khách đồng ý

Bạn kéo dài hoặc điều chỉnh lượt lưu trú trong [Đặt phòng](/vi/daily/bookings/) hoặc
[lịch](/vi/daily/calendar/). Các đêm được đóng ở mọi kênh như thường lệ, và doanh thu tăng thêm xuất
hiện trong [Báo cáo](/vi/money/reports/).

Santara AI không âm thầm sửa một lượt đặt thay bạn.

## Lời chào còn xuất hiện ở đâu

- Trong [bản tin hằng ngày](/vi/daily/) — cơ hội giá trị nhất cho khách hôm nay.
- Trong [Tin nhắn](/vi/daily/messages/) — như một gợi ý trong luồng liên quan.

## Khi khách hỏi trước

Khách đã xác nhận đặt phòng trong [sổ tay hướng dẫn](/vi/setup/guidebook/) có thể tự yêu cầu nhận phòng
sớm, trả phòng muộn hoặc ở thêm một đêm, từ nhãn QR trong phòng. Yêu cầu hiện ở đây với trạng thái
**Đã chấp nhận**, đúng mức giá sổ tay đã hiện cho khách, và cả nhóm nhận thông báo. Yêu cầu đã qua cùng
bước kiểm tra lịch như một cơ hội được phát hiện, nhưng đặt phòng không thay đổi cho tới khi bạn điều
chỉnh kỳ lưu trú.

## Dịch vụ thêm cho khách

Tab **Dịch vụ thêm** (**Dịch vụ thêm cho khách**) là danh sách các dịch vụ trả phí mà khách tự đặt từ
[sổ tay hướng dẫn](/vi/setup/guidebook/), trước khi đến hoặc trong kỳ ở: phí mang thú cưng, đưa đón sân
bay, bữa sáng, dọn phòng giữa kỳ, gói quà chào đón. Thêm một lần là dịch vụ hiện trên mọi sổ tay áp
dụng.

**Thêm dịch vụ** hỏi:

| Trường | Lựa chọn |
| --- | --- |
| **Tên** và **Mô tả (không bắt buộc)** | Những gì khách đọc |
| **Giá** và **Tiền tệ** | |
| **Tính tiền** | **Theo kỳ ở**, **Theo số đêm ở**, hoặc **Theo số lượng (khách chọn)** |
| **Xác nhận** | **Xác nhận ngay**, hoặc **Tôi duyệt từng đơn** |
| **Khách đặt được** | **Trước khi đến**, **Trong kỳ ở**, hoặc **Trước hoặc trong kỳ ở** |
| **Chỗ nghỉ** | **Tất cả chỗ nghỉ**, hoặc những chỗ bạn chọn |
| **Hiện cho khách** | Bỏ tích để ẩn mà không xóa |

Xóa một dịch vụ vẫn giữ các đơn cũ. Chỉ thành viên có quyền với mọi chỗ nghỉ mới sửa được danh sách.

**Đơn đặt** cho thấy khách đã đặt gì, mới nhất trước, kèm kỳ ở và **Ghi chú của khách** nếu có. Mỗi
đơn mới gửi cho đội một thông báo, *Khách đặt dịch vụ thêm*. Dịch vụ cần bạn duyệt sẽ đến với trạng
thái **Chờ bạn duyệt**: **Duyệt** hoặc **Từ chối**.

Khách trả tiền thế nào tùy vào [trang đặt phòng](/vi/setup/booking-site/) của bạn:

- **Đã kết nối Stripe**: khách trả bằng thẻ khi đặt — hoặc, với dịch vụ cần duyệt, sau khi bạn duyệt.
  Tiền vào tài khoản Stripe của bạn. Hoàn tiền làm trong Stripe; đơn đã thanh toán không từ chối ở đây
  được.
- **Chưa kết nối**: đơn vẫn được nhận và khách trả trực tiếp cho bạn. Bấm **Đã thanh toán** khi bạn đã
  nhận tiền.

## Cài đặt

Tab **Cài đặt** của Bán thêm đặt từng lời chào một lần cho cả không gian làm việc:

- **Bật / Tắt** cho từng lời chào trong ba lời chào.
- **Giá (% của một đêm)** cho nhận phòng sớm và trả phòng muộn, tính từ giá trên lịch của đêm đó;
  **Giảm giá (% trên giá mỗi đêm)** cho gia hạn lưu trú.
- **Giờ đề xuất** — giờ nhận phòng sớm nhất hoặc trả phòng muộn nhất bạn chào.
- **Tin nhắn gửi khách** — nội dung khách đọc, điền sẵn tin nhắn mặc định của Santara AI theo ngôn ngữ
  không gian làm việc. Chèn các trường như tên khách, giá hoặc giờ; bắt buộc phải có giá. **Đặt lại mặc
  định** đưa nội dung mặc định trở lại.

Mọi phòng đều theo các cài đặt này trừ khi bạn đặt riêng cho một phòng: mở phòng đó từ
[Chỗ nghỉ](/vi/setup/properties/) và đổi quy tắc bán thêm ở đó. **Lưu cài đặt** áp dụng cho lời chào
mới từ lần dò tìm tiếp theo.

## Không gì được gửi tự động

Mọi lời chào đều là bản nháp. Bạn là người gửi — từng cái một, hoặc nhiều cái một lúc với **Gửi tất
cả**. Một khách nhận lời chào tự động cho đêm mà năm phút
trước vừa có người đặt sẽ viết đánh giá về chuyện đó — vì vậy phần này vẫn thủ công.
