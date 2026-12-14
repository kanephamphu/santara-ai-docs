---
title: Lịch
description: Mọi đêm ở mọi phòng, với giá, số đêm tối thiểu và tình trạng trống chỉnh sửa ngay trên lưới.
sidebar:
  order: 5
---

Phòng ở bên trái, ngày chạy ngang phía trên, lượt lưu trú vẽ thành thanh. Cuộn ngang để nạp thêm ngày;
đêm trống hiển thị giá của nó.

![Lịch: mọi phòng ở bên trái, mọi đêm chạy ngang phía trên. Đêm trống hiển thị mức giá sẽ bán.](/screens/calendar.vi.png)

## Cách đọc

- **Một thanh** là một lượt đặt. Màu cho biết kênh; nhãn hiển thị khách và doanh thu.
- **Đêm trống** hiển thị giá mỗi đêm sẽ được tính.
- **Công suất**, hàng đầu tiên, cho biết mỗi đêm đã đặt bao nhiêu phần số phòng trên toàn bộ
  những gì đang hiện (*89%*, *17/19*). Hàng tiêu đề của từng chỗ nghỉ cho biết con số tương tự cho
  các phòng của nó (*2/3*).
- **Bấm vào một ngày** để xem danh sách ngày: mọi thứ diễn ra trong ngày đó.
- **Thanh màu đỏ có dấu cảnh báo** là một lượt lưu trú bị trùng phòng: phòng đó có nhiều lượt lưu
  trú hơn số đơn vị trong những đêm ấy. Thẻ của nó ghi **Trùng phòng: phòng này có nhiều đặt phòng
  hơn số phòng trống trong những đêm này**. Xem [Lượt đặt bị trùng phòng](/vi/daily/bookings/#lượt-đặt-bị-trùng-phòng).
- **Chưa gán phòng** là một hàng màu xám dưới một chỗ nghỉ, chứa các lượt lưu trú không nằm ở phòng
  nào của chỗ nghỉ đó. Hàng này chỉ hiện khi thật sự có lượt như vậy. Nếu một đặt phòng từ kênh rơi
  vào đây, hãy kiểm tra phần ánh xạ của tin đăng — xem
  [Xử lý sự cố kênh](/vi/channels/troubleshooting/#sau-khi-chạy).
- **Rê chuột lên một thanh** để xem thẻ của lượt lưu trú. Nút **Hỏi Santi** trên thẻ mở Santi với
  lượt đặt đó đã được mô tả sẵn, để bạn hỏi ngay.

## Kiểu xem và bộ lọc

Nút chuyển ở đầu trang chọn kiểu xem:

- **Dòng thời gian** — mọi chỗ nghỉ xếp dọc bên trái, ngày chạy ngang phía trên, như hình ở trên.
  Trên điện thoại, kiểu này đổi thành **Ngày**: từng ngày một, cho biết ai **Nhận phòng**, ai **Trả
  phòng**, ai **Đang ở** và phòng nào **Trống**.
- **Từng chỗ nghỉ** — một chỗ nghỉ, một tháng. Chọn chỗ nghỉ, chuyển tháng bằng **Tháng trước** và
  **Tháng sau**; mỗi tháng cho biết đã đặt bao nhiêu đêm (*Đã đặt 12/30 đêm*) và doanh thu. Bấm vào
  một đêm trống để thêm lượt đặt hoặc đổi giá đêm đó.

Hai kiểu xem dùng chung một khoảng ngày nên đổi qua lại không làm bạn mất chỗ đang xem, và trình
duyệt nhớ kiểu bạn dùng gần nhất.

**Chỗ nghỉ đang hiện** (kèm số đếm như *4/6*) bật hoặc tắt từng chỗ nghỉ, có **Hiện tất cả** và
**Ẩn tất cả**. Lựa chọn được giữ trên trình duyệt này — tiện khi bạn chỉ phụ trách một vài toà nhà.

**Bộ lọc** mở thêm hai mục:

- **Kênh** — chỉ hiện lượt lưu trú từ một kênh. Danh sách gồm các kênh của những lượt đang hiện
  trên màn hình, mỗi kênh kèm số lượng.
- **Bộ lọc lưu trú** — **Tất cả lưu trú**, hoặc chỉ những lượt **Có tín hiệu bán thêm**.

**Xóa bộ lọc** đưa cả hai về mặc định.

Phía trên lưới, hai mũi tên, **Hôm nay** và ô ngày dùng để di chuyển theo thời gian, còn **2 tuần**,
**3 tuần** hoặc **4 tuần** chọn số ngày hiển thị trên màn hình. **Hiện** bật hoặc tắt **Giá**,
**Doanh thu** và **Bán thêm** trên lưới. Bên dưới là một hàng thẻ tóm tắt những gì đang hiện: **Tối
nay đã đặt 13/19**, **7 đêm tới 60%**, **8 khách đến hôm nay**, **Doanh thu sắp tới** và **Bán thêm
đang mở**.

## Khóa hoặc mở lại ngày

Khóa một đêm cũng là đóng đêm đó: không ai đặt được ở bất kỳ kênh nào. Bạn làm ngay trên lưới — bấm
một đêm, hoặc kéo qua nhiều đêm.

1. **Chọn các đêm.**
   - *Một đêm:* bấm vào đêm trống trên hàng của phòng đó.
   - *Nhiều đêm:* nhấn vào đêm đầu tiên rồi **kéo** dọc cùng hàng tới đêm cuối, rồi thả ra. Các đêm
     nhấp nháy trong lúc kéo. Kéo quá mép phải thì lịch tự cuộn theo.
   - *Nới rộng khoảng:* giữ **Shift** và bấm một đêm xa hơn trên cùng hàng.

2. Bảng **Ngày đã chọn** mở ra dưới khoảng đó, cho biết số đêm đã chọn. Chọn **Giá & tình trạng
   phòng**.

   ![Kéo ba đêm trên Garden Room: các đêm được viền và bảng Ngày đã chọn mở ra bên cạnh.](/screens/calendar-block-select.vi.png)

3. Trong trình chỉnh giá, đặt **Mở bán** thành **Đã đóng** để khóa, hoặc **Mở bán** để mở lại. Lựa
   chọn đầu tiên, **Giữ**, để nguyên các đêm như hiện tại (*Giữ (Mở bán)*). Không đụng tới các
   trường khác thì chúng giữ nguyên.

   ![Trình chỉnh giá cho ba đêm của Garden Room, Mở bán đặt thành Đã đóng, bên dưới là Thêm 3 đêm vào danh sách chờ.](/screens/calendar-block-close.vi.png)

4. Bấm **Thêm 3 đêm vào danh sách chờ** (con số theo số đêm bạn chọn). Các đêm chuyển màu vàng với viền nét đứt — chưa có gì
   được gửi đi, nên bạn có thể tiếp tục chọn và cộng dồn thay đổi khác.
5. Bấm **Lưu tất cả** ở đầu lịch. Thay đổi được đẩy sang mọi kênh đã kết nối. **Hủy tất cả** bỏ các
   thay đổi đang chờ.

   ![Ba đêm giờ màu vàng viền nét đứt, nằm trong danh sách chờ; Lưu tất cả đẩy chúng sang mọi kênh.](/screens/calendar-block-save.vi.png)

Đêm đã đóng sẽ hiện **Đã đóng** trên lưới. Muốn mở lại, chọn lại đúng các đêm đó và ở mục **Mở
bán** chọn **Mở bán**.

:::note
- Một khoảng chỉ nằm trên **một hàng phòng** — muốn khóa hai phòng thì làm lần lượt từng hàng (cả
  hai có thể nằm trong danh sách chờ và lưu cùng lúc).
- **Ngày trong quá khứ** chỉ đọc, không chọn được.
- **Trên điện thoại hoặc máy tính bảng** kéo sẽ cuộn lịch, nên hãy chạm một đêm rồi nới khoảng bằng
  ô ngày trong bảng.
- Nhấn **Esc** hoặc **×** trên bảng để hủy lựa chọn.
:::

## Chỉnh sửa một khoảng

Chọn một khoảng đêm trên một phòng và bảng **Ngày đã chọn** đưa ra ba thao tác:

**Đặt phòng mới** — tự tay đặt những đêm này cho khách. Dùng cho đặt phòng trực tiếp qua điện
thoại, chủ nhà ở, hay bạn bè. Đặt phòng thủ công khóa các đêm đó ở mọi kênh đã kết nối như một lượt
đặt thật.

**Phiếu xử lý mới** — *Lên lịch bảo trì hoặc công việc* cho những đêm đó: mở một
[phiếu xử lý](/vi/daily/tickets/) mới cho phòng, ngày đã điền sẵn. Công việc từ phiếu sau đó hiện
trên lịch ở mục **Công việc từ phiếu**.

**Giá & tình trạng phòng** — trình chỉnh giá:

| Trường | Tác dụng |
| --- | --- |
| **Giá mỗi đêm** | Giá mỗi đêm cho những đêm đó. Giá này được đăng lên các kênh đã kết nối |
| **Số phòng mở bán** | Số đơn vị của phòng còn được bán, tối đa bằng số đơn vị; đặt phòng sẽ trừ vào số này |
| **Mở bán** | **Đã đóng** khóa những đêm đó ở mọi kênh; **Mở bán** bán lại; **Giữ** để nguyên |
| **Quy định lưu trú** | Mặc định được thu gọn: **Số đêm tối thiểu**, **Số đêm tối đa**, **Không nhận phòng** và **Không trả phòng** |

**Xóa các ghi đè** bỏ những gì bạn đã tự đặt cho các đêm đó. **Mở lịch giá đầy đủ** mở lưới Giá
trong một thẻ mới, để làm hàng loạt trên nhiều phòng.

Thay đổi nằm trong **danh sách chờ** cho tới khi bạn bấm **Lưu tất cả**; một lần lưu đó đẩy chúng sang mọi kênh đã kết nối. Không có bước "xuất bản" nào khác.

## Dời một lượt lưu trú

Lượt lưu trú bạn tạo trong Santara AI — đặt phòng trực tiếp, hoặc lượt bạn tự thêm — có thể dời trên
dòng thời gian bằng chuột:

- **Kéo thanh** dọc theo dòng của nó sang ngày mới. Số đêm giữ nguyên.
- **Kéo đầu hoặc cuối** thanh để rút ngắn hoặc kéo dài kỳ ở.

Rê chuột lên thanh, chú thích hiện *Kéo để dời · kéo một đầu để đổi số đêm*. Trong lúc kéo, thanh tự
kiểm tra phòng và báo *Không còn phòng ngày* … nếu có đêm đã kín. Nhấn **Esc** để hủy.

Thả chuột chưa lưu gì cả. Hộp **Đổi ngày lưu trú này?** cho thấy khách và phòng, **Hiện tại** (gạch
ngang) và **Ngày mới**, mỗi bên kèm số đêm, và nhắc rằng *các đêm cũ sẽ được mở lại và các đêm mới sẽ
đóng trên các kênh đã kết nối*. **Dời lịch** để lưu; **Giữ nguyên** để đưa thanh về chỗ cũ. Nếu ngày
mới có đêm đã kín, nút **Dời lịch** bị mờ và hộp báo ngày nào.

Dời lịch chỉ đổi ngày: phòng, khách và số tiền giữ nguyên. Muốn đổi những thứ đó, mở lượt lưu trú và
bấm **Sửa**. Đặt phòng từ kênh — Airbnb, Booking.com và các kênh khác — không kéo được, vì ngày ở thuộc
về kênh; hãy đổi trên kênh. Trên điện thoại hoặc máy tính bảng, mở lượt lưu trú và bấm **Sửa**.

## Giá và bộ máy định giá

Giá bạn nhập ở đây là **giá nhập tay**, và [bộ máy định giá](/vi/money/pricing/) không đụng vào — trừ
khi bạn bật rõ ràng *Ghi đè giá tôi tự nhập* cho listing đó, và khi ấy nó ghi đè không hoàn tác được.

Đó là toàn bộ quan hệ giữa hai bên: quy tắc định hình cả năm, tay bạn thắng ở những đêm bạn chạm vào.

## Tình trạng trống và số đơn vị

Một phòng không bao giờ chào bán nhiều đêm hơn **số đơn vị** của nó. Nếu phòng là một căn hộ thì số
đơn vị là 1, và tình trạng trống bị chặn ở đó — trên lịch, trên đường ra kênh, và trong những gì bạn
nhập được.

Nếu lịch hiển thị ít hơn bạn nghĩ, hãy kiểm tra số đơn vị của phòng trước.

## Đóng ngày là cách để tạm dừng

Để ngừng bán — cải tạo, chủ nhà ở, nghỉ mùa — hãy **đóng ngày** ở đây. Đừng ngắt kết nối kênh: việc đó
xóa lịch sử đã nhập của bạn và không làm listing biến mất khỏi kênh.

## Các khóa lịch đến từ kênh

Khóa lịch tạo trên Airbnb hay extranet Booking.com trước khi bạn go live đều được nhập và hiển thị.
Sau khi chạy, hãy tạo khóa lịch ở đây — lịch của kênh giờ nằm ở hạ nguồn của lịch này.
