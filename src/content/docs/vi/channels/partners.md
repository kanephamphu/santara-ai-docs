---
title: Đối tác Santara AI
description: Chia sẻ chỗ nghỉ với các sàn đối tác, và trả lời yêu cầu họ gửi ngay trong mục Tin nhắn.
sidebar:
  order: 9
---

Một số sàn làm việc trực tiếp với Santara AI, không qua channel manager. Ô của họ trong **Cài đặt →
Kênh → Thêm kênh** có huy hiệu **Đối tác Santara AI**. Khi bạn dùng một đối tác, nó có thẻ riêng trong
các kết nối của bạn, như mọi kênh khác.

Phần cài đặt đối tác hiện chỉ có tiếng Anh, nên các nhãn bên dưới được giữ nguyên như trong app.
Thẻ yêu cầu trong mục Tin nhắn thì đã có tiếng Việt.

Một đối tác hoạt động theo một hoặc cả hai cách sau.

## Đặt phòng trực tiếp

Bấm vào ô sẽ mở **Connect** *tên đối tác*, mỗi chỗ nghỉ một công tắc. Mỗi công tắc lưu ngay khi bấm;
**Done** để đóng.

- Đối tác **được đặt phòng**: bật một chỗ nghỉ thì đối tác thấy và đặt được chỗ nghỉ đó theo giá trên
  lịch của bạn. Lượt đặt của họ đóng những ngày đó trên các kênh khác, như mọi lượt đặt từ kênh. Chỗ
  nghỉ hiện **Bookable**.
- Đối tác **chỉ đăng tin**: bật một chỗ nghỉ thì đối tác thấy tin đăng, giá cơ bản và các đêm còn
  trống. Họ không đặt hay thay đổi được gì trên lịch của bạn. Chỗ nghỉ hiện **Shared**.

Tắt đi thì đối tác không đặt mới được nữa, hoặc chỗ nghỉ bị ẩn lại; các lượt đặt đối tác đã có vẫn
giữ nguyên. Thẻ cho biết có bao nhiêu chỗ nghỉ đang đặt được.

## Yêu cầu

Một số đối tác gửi yêu cầu (khách tiềm năng) thay vì đặt phòng. RUDI, một sàn cho thuê dài hạn, là
đối tác đầu tiên. Yêu cầu của họ về mục [Tin nhắn](/vi/daily/messages/), và đối tác được báo kết quả
sau đó.

Để kết nối, mở thẻ của đối tác và điền các thông tin đối tác cấp cho bạn — với RUDI là **RUDI supplier
id**, **API key** và **Webhook secret**. Thẻ cũng hiện một địa chỉ webhook để bạn dán vào trang quản
lý của đối tác. Sau đó liên kết từng tin đăng của đối tác (mã tham chiếu) với một chỗ nghỉ, và với một
phòng hoặc **Whole property** (cả chỗ nghỉ), để yêu cầu về đúng lịch.

Mỗi yêu cầu là một hội thoại tên *Yêu cầu đối tác · mã*, kèm trạng thái như **Đang chờ bạn trả lời**,
**Đã chuyển khách cho bạn**, **Đã hẹn xem nhà** hoặc **Đã đặt**. Các nút đổi theo trạng thái:

- Trước khi khách được chuyển cho bạn: **Còn trống**, **Điều kiện khác**, **Không còn trống** hoặc
  **Đặt câu hỏi**.
- Khi đã có khách: **Hẹn xem nhà**, **Đã xem nhà**, **Tạo đặt phòng**, **Đã thống nhất điều kiện**,
  **Đã chốt giao dịch** hoặc **Đề xuất villa khác**.
- **Đánh dấu mất khách**, kèm lý do như khách từ chối, không thống nhất được giá hoặc khách đã đặt nơi
  khác.

Khi bạn tạo đặt phòng, đối tác chỉ được báo ngày, giá và tiền tệ — không có thông tin nào về khách.

**Disconnect** (ngắt kết nối) làm yêu cầu mới không về nữa. Các yêu cầu đã có vẫn nằm trong mục Tin
nhắn.
