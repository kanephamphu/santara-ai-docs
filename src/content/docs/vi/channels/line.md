---
title: LINE Official Account
description: Kết nối LINE Official Account để tin nhắn của khách về mục Tin nhắn và bạn trả lời ngay tại đó.
sidebar:
  order: 8
---

Khách nhắn tới **LINE Official Account** của bạn có thể về mục [Tin nhắn](/vi/daily/messages/), cạnh các
hội thoại Airbnb và Booking.com, và bạn trả lời ngay tại đó. Trang này dành cho tin nhắn của khách.
Muốn tự mình trò chuyện với Santi trên LINE, xem [Santi trên LINE](/vi/help/santi-line/).

LINE là một ô trong **Cài đặt → Kênh → Thêm kênh**, ở bộ lọc **Nhắn tin**. **Kết nối LINE** mở
**Kết nối LINE Official Account**: hai thông tin lấy từ LINE Developers Console, mất khoảng 5 phút.

## Kết nối

1. Trong **LINE Official Account Manager**, mở **Settings → Messaging API** và bật lên. Trong
   **Response settings**, tắt **Auto-response** và **Greeting message**.
2. Trong **LINE Developers Console**, mở channel Messaging API của tài khoản. Sao chép **Channel
   secret** (Basic settings), rồi tạo **Channel access token (long-lived)** trong mục Messaging API.
3. Dán cả hai rồi bấm **Kết nối**. Santara AI tự điền webhook URL trong LINE. Sau đó bật **Webhooks**
   trong **Response settings** (LINE chỉ cho bật khi đã có URL), và trong LINE Developers → Messaging
   API bật **Webhook redelivery** để tin nhắn được gửi lại nếu lỗi một lần.

Cả hai thông tin đều được lưu mã hóa. Mỗi bước có liên kết mở đúng màn hình đó trong LINE.

Trong **Tuỳ chọn nâng cao**, **Xếp khách vào** chọn chỗ nghỉ để xếp khách mới. LINE không chia sẻ số
điện thoại, nên khách mới nằm ở đó cho tới khi bạn gắn họ với một booking.

Nếu tài khoản đang gửi tin nhắn tới nơi khác — một chatbot hay hệ thống khác — biểu mẫu sẽ báo. **Chuyển
tin nhắn về Santara AI** chuyển chúng về đây, và địa chỉ cũ không nhận được nữa. Nếu LINE chưa gọi được
tới Santara AI, kiểm tra lại Channel secret rồi kết nối lại.

## Sau khi kết nối

Một thẻ **LINE** xuất hiện trong các kết nối của bạn. Thẻ cho thấy từng tài khoản, **Link kết bạn**, và
nơi khách mới được xếp vào. **Thêm tài khoản** để kết nối tài khoản khác.

Tin trả lời là tin push của LINE và được tính vào hạn mức tin nhắn hằng tháng của tài khoản trên LINE.

**Ngắt kết nối** làm tin nhắn mới không về Santara AI nữa. Các cuộc trò chuyện đã có vẫn nằm trong mục
Tin nhắn.
