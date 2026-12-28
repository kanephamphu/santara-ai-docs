---
title: Tin nhắn
description: Mọi hội thoại với khách từ mọi kênh, sắp xếp theo việc thực sự cần bạn, kèm câu trả lời do AI viết khi bạn muốn và tự động trả lời khi bạn bật.
sidebar:
  order: 2
---

Mỗi hội thoại với khách là một luồng, từ mọi kênh đã kết nối. Trả lời bạn gửi ở đây sẽ đi ra qua đúng
kênh khách đã đặt — khách thấy nó trong ứng dụng Airbnb, Booking.com hay Expedia, như họ mong đợi. Đó là ba kênh
bán phòng nhận được trả lời; xem [Các kênh được hỗ trợ](/vi/channels/#các-kênh-được-hỗ-trợ). Tin nhắn từ số
WhatsApp của bạn cũng về được đây và trả lời theo cùng cách — xem
[Kết nối WhatsApp](/vi/channels/whatsapp/).

![Hộp thư, với một luồng đã ghim đang cần phản hồi mở ở giữa, nút Đánh dấu đã xử lý ở đầu luồng, và chi tiết đặt phòng cùng tóm tắt AI bên cạnh.](/screens/messages.vi.png)

## Hộp thư

Các luồng được sắp theo mức cần chú ý, không theo thời gian. Mỗi luồng mang theo:

- **Mức khẩn và giọng điệu** đọc từ chính lời của khách.
- **Vì sao nó ở trên đầu** — câu hỏi chưa trả lời, lời phàn nàn đang hình thành, lượt đến hôm nay.
- **Bối cảnh đặt phòng** — ngày, phòng, kênh, và những gì khách đã được cho biết.

Luồng không còn việc tồn đọng tự tụt xuống.

Ở đầu luồng, nút **Hỏi Santi** mở Santi với cuộc trò chuyện đã được mô tả sẵn, để bạn hỏi nên trả
lời khách thế nào mà không phải gõ lại. Câu trả lời của Santi ghi rõ **Nguồn**, thời điểm đọc dữ
liệu (**Dữ liệu lúc** một giờ cụ thể), và đánh dấu con số nào nó không tìm thấy trong dữ liệu của
bạn — *Mình chưa đối chiếu được … với dữ liệu — hãy kiểm tra trước khi dùng.*

Trên màn hình rộng, bảng bên cạnh luồng có **Chi tiết đặt phòng** — điện thoại, giờ nhận phòng, trạng
thái, số khách, khách đã trả bao nhiêu, nguồn và cách vào phòng — rồi **Tóm tắt AI** của cuộc trò
chuyện, **Tín hiệu** của luồng và **Hồ sơ khách**. Cuối bảng là nút **Xem khách**, mở trang
[Khách](/vi/daily/guests/).

### Mỗi luồng một trạng thái

Mỗi luồng mang đúng một trong ba trạng thái:

| Trạng thái | Ý nghĩa |
| --- | --- |
| **Cần phản hồi** | Khách nhắn sau cùng và chưa ai trả lời |
| **Đang chờ khách** | Bạn đã trả lời; đến lượt khách |
| **Đã xử lý** | Không còn gì tồn đọng |

Hai nút ở đầu luồng để đặt tay: **Đánh dấu đã xử lý** cho tin không cần trả lời ("Tuyệt, cảm ơn
nhé!"), và **Cần phản hồi** để đưa nó trở lại danh sách của bạn. Luồng đã xử lý tự quay về **Cần phản
hồi** ngay khi khách nhắn tiếp.

### Danh sách hiển thị gì

Các bộ lọc là bốn biểu tượng cạnh tiêu đề **Hộp thư**, mỗi biểu tượng kèm số đếm; rê chuột lên (hoặc
di chuyển tới bằng bàn phím) để xem tên. Hộp thư mở ở **Cần bạn**, để bắt đầu như một danh sách việc
cần làm chứ không phải lịch sử. Ba bộ lọc còn lại là **Chưa đọc**, **Hôm nay** và **Tất cả**. Hộp thư
nhớ bộ lọc và kênh bạn để lại, theo từng workspace, trên trình duyệt này.

Bên trong, các luồng chia thành ba nhóm:

- **Đã ghim** — những luồng bạn ghim bằng **Ghim lên đầu**. Luồng ghim hiện ở mọi bộ lọc và được lưu
  theo tài khoản của bạn, nên đi theo bạn sang thiết bị khác. Mỗi người có danh sách ghim riêng.
- **Cần bạn xử lý** — chưa trả lời, và khách đến hoặc đi trong hôm nay. Nhãn trên dòng cho biết là
  **Nhận phòng hôm nay**, **Trả phòng hôm nay** hay **Khách đang ở**.
- **Còn lại**, mới nhất ở trên.

Khi danh sách trống, nó ghi **Hiện không có việc nào cần bạn. Bình yên.** — đó là mục tiêu, không
phải lỗi.

### Khách đã chờ bao lâu

Luồng đang chờ bạn trả lời cho biết khách đã chờ bao lâu — **Chờ 12 phút** — và chuyển thành
**Trễ · 40 phút** khi đã quá mục tiêu trả lời của thời điểm đó trong kỳ lưu trú. Rê chuột lên nhãn
để xem khách chờ từ lúc nào và mục tiêu nào đang áp dụng. Thời gian tính từ tin nhắn đầu tiên của
khách sau lần trả lời gần nhất của bạn.

| Thời điểm | Mục tiêu trả lời |
| --- | --- |
| Khẩn — luồng được đánh dấu khẩn | 15 phút |
| Ngày nhận phòng | 10 phút |
| Đang lưu trú, kể cả ngày trả phòng | 30 phút |
| Hỏi đặt phòng — chưa có lượt lưu trú | 60 phút |
| Trước khi đến | Trong ngày — trước khi hết ngày theo giờ của chỗ nghỉ, và không bao giờ ít hơn 2 giờ |
| Sau trả phòng | 24 giờ |

### Lọc theo kênh

Khi các luồng đến từ nhiều kênh, một menu chọn kênh nằm dưới các bộ lọc. Menu ghi **Tất cả kênh** kèm
tổng số luồng, và liệt kê từng kênh với số luồng riêng. Luồng không rõ kênh nằm ở **Khác**. Khi có hơn
tám kênh, menu có ô tìm kiếm riêng.

### Dọn danh sách một lần

Hai nút biểu tượng cạnh tiêu đề **Hộp thư** áp dụng cho mọi luồng cùng lúc — rê chuột lên để xem tên —
và nút nào cũng hỏi lại trước:

- **Đánh dấu tất cả đã đọc** xoá các chấm chưa đọc. Đã đọc không có nghĩa là đã xử lý — tin nhắn
  đang chờ bạn trả lời vẫn ở mục **Cần bạn**.
- **Đánh dấu tất cả đã xử lý** đánh dấu mọi luồng trong **Cần bạn** là đã xử lý và đã đọc. Khi khách
  nhắn lại, luồng đó sẽ quay lại.

### Chưa đọc, tiêu đề tab và âm báo

Luồng có tin của khách chưa đọc được in đậm kèm một chấm, và mở luồng sẽ đánh dấu đã đọc. **Trạng thái
đã đọc dùng chung cho cả nhóm**, không theo từng người: khi một đồng nghiệp mở luồng, chấm biến mất
với mọi người. Đọc luồng không có nghĩa là đã xử lý — việc đó vẫn là quyết định của bạn.

Tab trình duyệt đặt số việc đang chờ bạn trước tiêu đề trang — **(3)** — để bạn thấy từ tab khác. Đó
là cùng con số với huy hiệu ở thanh bên: tin khách chưa trả lời cộng tin trò chuyện nhóm chưa đọc.

Một âm báo ngắn phát khi có tin khách mới. Tắt nó tại **Cài đặt → Cá nhân → Thông báo trên thiết bị
này** — công tắc **Âm báo tin nhắn**. Lựa chọn được lưu theo trình duyệt, nên tắt tiếng trên laptop
không ảnh hưởng điện thoại.

## Đọc tin khách bằng ngôn ngữ của bạn

Khách viết bằng tiếng Đức, tiếng Hàn hay tiếng Pháp sẽ hiện ra với bạn **bằng ngôn ngữ của bạn**. Bản
dịch thay cho bản gốc trong bong bóng tin, và dòng bên dưới ghi **Đã dịch từ tiếng Đức · Xem bản
gốc**. Xem bản gốc trả lại đúng lời khách; **Xem bản dịch** chuyển lại. Việc này theo từng tin, nên
bạn có thể kiểm tra một câu mà không mất phần còn lại.

![Khách viết bằng tiếng Đức trên Airbnb; bạn đọc bằng tiếng Việt, kèm liên kết về bản gốc. Trả lời của bạn được gửi đúng như bạn viết.](/diagrams/message-translation.vi.svg)

- **Ngôn ngữ của bạn** là mục Ngôn ngữ trong hồ sơ của chính bạn (**Tài khoản**). Nếu chưa đặt, sẽ dùng
  [ngôn ngữ bản tóm tắt](/vi/setup/workspace/#tùy-chọn-vận-hành) của workspace, rồi đến tiếng Anh.
  Bản dịch có sẵn sang **tiếng Anh, tiếng Indonesia hoặc tiếng Việt**.
- **Mỗi thành viên đọc bằng ngôn ngữ của mình.** Một co-host người Việt và một chủ nhà nói tiếng Anh
  mở cùng một luồng, mỗi người đọc theo cách của mình; khách không thấy bản nào trong số đó.
- **Dịch khi bạn cuộn.** Không có nút bấm: tin được dịch ngay trước khi hiện ra, rồi được lưu lại, nên
  không bao giờ bị dịch hai lần.
- **Chỉ tin của khách.** Trả lời của bạn được gửi đúng như bạn viết, và phần xem trước trong danh sách
  hộp thư vẫn hiện nguyên lời khách.
- **Tin đã ở ngôn ngữ của bạn được giữ nguyên**, cũng như tin không có gì để dịch — emoji, đường dẫn,
  số điện thoại.
- Tin rất dài được dịch tới khoảng 2.000 ký tự và kết thúc bằng "…"; Xem bản gốc luôn có toàn văn.

:::note[Khi bản dịch không hiện]
Nếu dịch thất bại hoặc chỉ dịch được một nửa, kết quả bị bỏ đi và bản gốc được hiển thị — dịch sai còn
tệ hơn không dịch. Hệ thống sẽ thử lại sau.
:::

## Trả lời

Gõ vào ô gửi rồi gửi, hoặc bấm **Viết trả lời** để AI viết câu trả lời **ngay vào ô gửi** cho bạn.
Không gì đến tay khách cho tới khi bạn bấm **Gửi**.

Trong lúc làm việc, bốn bước đánh số cho biết nó đang ở đâu:

1. **Đọc cuộc trò chuyện**
2. **Tra cứu và lên ý trả lời**
3. **Viết câu trả lời**
4. **Kiểm tra lại và lưu**

Câu trả lời hiện dần trong ô khi đang được viết. Bấm **Dừng**, nhấn **Esc**, hoặc cứ thế gõ phím để
tự viết tiếp — phần đã có vẫn là của bạn để sửa.

Khi viết xong:

- **Ngắn hơn**, **Thân thiện hơn** và **Hoàn tác** chỉnh câu trả lời mà không phải viết lại từ đầu.
- **Cần bạn quyết định trước khi gửi** liệt kê những quyết định chỉ bạn đưa ra được — trả phòng muộn,
  giảm giá. Chọn câu trả lời của bạn rồi bấm **Viết lại theo câu trả lời của tôi**.
- **Kiểm tra lại trước khi gửi** liệt kê những gì trong câu trả lời mà AI không thấy trong dữ liệu đã
  đọc — một giờ giấc, một mức giá, một mã. Hãy kiểm tra trước khi gửi.
- **Nguồn đã đọc** cho thấy câu trả lời dựa trên gì: luồng, đặt phòng, tin đăng.

Nút **Tinh chỉnh** cạnh **Viết trả lời** mở thêm hai điều khiển: **Ngôn ngữ trả lời** (mặc định là
**Ngôn ngữ của khách**) và ô **Cho AI biết cần trả lời gì — ví dụ: đề nghị trả phòng muộn**. Nhấn
Enter ở đó để viết lại câu trả lời theo hướng đó.

Cạnh ô soạn còn có:

- **[Mẫu tin nhắn](/vi/setup/workspace/#mẫu-tin-nhắn)** — câu trả lời bạn đã lưu, với chỗ điền (tên
  khách, giờ nhận phòng, mã cửa) tự lấy từ lượt lưu trú.
- **Đính kèm tệp** — ảnh hoặc tài liệu, tối đa 5 MB.

Nếu một tin không gửi được, nó vẫn nằm trong luồng với nhãn **Chưa gửi được** và nút **Thử lại**.
Không mất gì cả.

Chất lượng câu trả lời phụ thuộc vào những gì bất động sản biết. Bất động sản không có mật khẩu wifi,
giờ nhận phòng và địa chỉ sẽ cho ra câu trả lời mơ hồ. Hãy điền tại
[Bất động sản](/vi/setup/properties/) và câu trả lời sẽ cụ thể hơn.

## Yêu cầu từ Airbnb

Khi khách Airbnb hỏi về ngày ở hoặc xin đặt phòng, một thẻ màu vàng nằm phía trên cuộc trò chuyện, và
dòng của hội thoại có một nhãn ghi loại yêu cầu cùng thời gian còn lại — *Yêu cầu đặt phòng · 19h*.
Hội thoại có yêu cầu đang mở được đưa lên đầu danh sách, yêu cầu gần hết hạn nhất đứng trước.

| Yêu cầu | Nghĩa là | Bạn trả lời bằng |
| --- | --- | --- |
| **Yêu cầu thông tin** | Khách hỏi về các ngày này nhưng chưa đặt | **Chấp thuận trước** hoặc **Ưu đãi đặc biệt** |
| **Yêu cầu đặt phòng** | Khách xin đặt; Airbnb cho bạn 24 giờ để trả lời | **Chấp nhận** hoặc **Từ chối** |
| **Yêu cầu thay đổi** | Khách muốn đổi một đặt phòng đã có | **Chấp nhận** hoặc **Từ chối** |

Thẻ cho thấy ngày ở, số đêm, số khách, số tiền và đồng hồ đếm ngược — **Trả lời trong 5h 12m**.
Bên dưới, **Theo giá của bạn** là số tiền các ngày đó sẽ có theo giá của chính bạn: giá trung bình mỗi
đêm, số đêm và phí dọn dẹp. Nếu có đêm nào đã có khách hoặc đã khóa trên lịch, một dòng đỏ báo: *Đã có
đặt phòng hoặc bị chặn trong lịch của bạn … Chấp nhận có thể gây trùng phòng.*

### Trả lời một yêu cầu thông tin

- **Chấp thuận trước** mời khách đặt theo giá niêm yết. Ô **Giữ các ngày này khỏi Đặt ngay trong lúc
  khách quyết định** được tích sẵn, trừ khi bạn bỏ tích.
- **Ưu đãi đặc biệt** hỏi **Tổng cho cả kỳ lưu trú**, điền sẵn giá của bạn cho các ngày đó. Gồm mọi
  đêm và phí dọn dẹp, không gồm thuế hay tiền đặt cọc; phí dịch vụ Airbnb được trừ từ số tiền này.
  Bấm **Gửi ưu đãi**.

Dù chọn cách nào, khách sau đó có 24 giờ để đặt. Không thể từ chối một yêu cầu thông tin: nếu không
muốn nhận, cứ để không trả lời.

### Chấp nhận hoặc từ chối một yêu cầu

**Chấp nhận** hỏi lại một lần — *Chấp nhận và đặt kỳ lưu trú này?* — vì chấp nhận sẽ đặt phòng và trừ
tiền khách. Với yêu cầu thay đổi, câu hỏi là *Áp dụng thay đổi này cho đặt phòng?*

**Từ chối** một yêu cầu đặt phòng hỏi **Lý do** — **Không còn trống ngày**, **Không phù hợp**, **Chờ
đặt phòng tốt hơn** hoặc **Không yên tâm với yêu cầu này** — và **Tin nhắn cho khách (không bắt
buộc)**. Từ chối vì hết ngày trống sẽ giữ các ngày đó bị chặn trên Airbnb cho đến khi bạn mở lại. Yêu
cầu thay đổi thì từ chối không cần lý do.

Sau khi trả lời, thẻ cho biết kết quả: **Đã chấp thuận trước — khách có 24 giờ để đặt**, **Đã gửi ưu
đãi**, **Đã chấp nhận**, **Đã từ chối**, hoặc **Đã trả lời trên Airbnb** khi bạn trả lời ngay trong
Airbnb. Yêu cầu không ai trả lời sẽ thành **Đã hết hạn**.

Chỉ người được sửa đặt phòng mới thấy các nút. Trên điện thoại, thẻ thu lại thành một thanh một dòng
phía trên cuộc trò chuyện; bấm **Trả lời** để mở.

Yêu cầu từ [trang đặt phòng](/vi/setup/booking-site-requests/) của riêng bạn cũng đến theo cách này,
ghi **Yêu cầu đặt phòng · trang của bạn**. Chấp nhận sẽ xác nhận kỳ lưu trú, hoặc gửi khách đường dẫn
thanh toán nếu bạn nhận thanh toán trực tuyến; từ chối sẽ báo cho khách qua email.

## Tự động trả lời

**Tự động trả lời** là tab thứ ba của Tin nhắn, cạnh **Tin nhắn khách** và **Nhóm**. Nó để Santi
trả lời những câu hỏi đơn giản của khách khi bạn bận — giờ nhận phòng, Wi-Fi, chỉ đường, nội quy.
Tính năng này **tắt** cho tới khi chủ sở hữu hoặc quản trị viên bật lên, và có hai chế độ:

| Chế độ | Điều gì xảy ra |
| --- | --- |
| **Tắt** | Không có gì tự gửi đi. Bạn trả lời như ở trên. |
| **Chạy thử** | Santi soạn trả lời nhưng không gửi gì. Các tin được ghi lại để bạn xem nó lẽ ra đã nói gì. |
| **Chạy thật** | Tin trả lời được gửi cho khách với các chủ đề bạn cho phép, sau khoảng chờ bạn đặt. |

Hãy bắt đầu bằng Chạy thử: sau một thời gian, tab này cho biết bao nhiêu tin trả lời bạn sẽ cho qua
mà không sửa gì, và **Bắt đầu gửi** chuyển bạn sang Chạy thật. **Quay lại chạy thử** làm điều ngược
lại.

**Quy tắc của bạn** đặt những gì nó được làm, dưới dạng một câu bạn sửa được:

- **Chủ đề** — những gì Santi được trả lời (giờ nhận & trả phòng, Wi-Fi, chỉ đường & đỗ xe, nội quy,
  tiện nghi, và nhiều hơn).
- **Giờ** — trong khung giờ đã đặt, luôn luôn, hoặc chỉ khi không ai trong nhóm online.
- **Khoảng chờ** — nó đợi bao lâu trước khi gửi, cho bạn thời gian để dừng hoặc sửa. Khi bạn gõ
  trong hội thoại, tin sẽ tạm dừng.
- **Ngôn ngữ**, và điều gì xảy ra với mọi thứ khác — một tin trả lời tạm ngắn, một cảnh báo cho
  nhóm, hoặc không trả lời.

Chỉ chủ sở hữu hoặc quản trị viên mới đổi được các mục này; người khác chỉ xem. **Tạm dừng đến
sáng** dừng nó qua đêm, và **Tiếp tục** bật lại.

**Luôn để bạn xử lý: tiền, đổi ngày, khiếu nại, khẩn cấp, khách không vào được phòng.** Santi cũng
giữ lại mọi câu trả lời mà nó không đối chiếu được với thông tin bất động sản của bạn. Không mục nào
trong số đó là tùy chọn.

Trong một luồng khách, một dòng cho biết tự động trả lời có áp dụng không — ví dụ **Santi trả lời hội
thoại này đến 07:00, sau 5 phút** — kèm **Đổi** để mở tab. Một tin đang chờ gửi hiện bộ đếm ngược với
**Gửi ngay**, **Sửa** và **Huỷ**. **Thử** trong tab chạy một tin nhắn mẫu của khách qua quy tắc của
bạn mà không gửi gì.

Tự động trả lời chỉ hoạt động trên Airbnb, Booking.com và Expedia.

## Phàn nàn trở thành ticket

Khi một luồng đọc ra như lời phàn nàn hoặc sự cố bảo trì, một [ticket](/vi/daily/tasks/#ticket) được
mở cho nó — để việc sửa chữa được theo dõi ở nơi khác ngoài một cuộc hội thoại sẽ trôi đi. Ticket giữ
liên kết ngược về luồng.

## Lịch sử

Luồng mang theo hội thoại như kênh đang có, kể cả tin nhắn gửi trước khi bạn kết nối Santara AI. Khi
một kênh đóng luồng sau ngày trả phòng, lịch sử vẫn ở lại đây.

## Trò chuyện nhóm

Tab **Nhóm** của Tin nhắn là nơi trò chuyện cho những người vận hành bất động sản — co-host, quản lý,
nhân viên dọn phòng — cuộc trò chuyện vốn diễn ra trong một nhóm WhatsApp mà sau này không ai tìm lại
được. Tạo nhóm hoặc nhắn riêng cho một đồng nghiệp; có thể đính kèm tệp. Nó tách biệt với tin nhắn
khách, và khách không thấy được. Tin trò chuyện nhóm chưa đọc được tính vào huy hiệu ở thanh bên.

## Những gì khách không bao giờ thấy

- Ghi chú nội bộ của bạn.
- Tiêu đề, phân công và kế hoạch xử lý ticket.
- Mọi nội dung trong [trò chuyện nhóm](#trò-chuyện-nhóm).
- Tin tự động trả lời được soạn ở chế độ **Chạy thử**.
