# SOMA trên Rust và GPUI

[English](README.md) · **Tiếng Việt**

> **AI translation / Bản dịch AI:** This page was translated from the [English README](README.md) by an AI and has not been checked by a human. If anything differs, the English version applies.
>
> Trang này được AI dịch từ [README tiếng Anh](README.md) và chưa được người kiểm tra. Nếu có chỗ khác nhau, bản tiếng Anh được ưu tiên. Giao diện phần mềm hiện chỉ có tiếng Anh.

Bản chuyển đổi **SOMA** (*Solid Object Modeling with Agents*) từ Electron sang ứng dụng Rust thuần trên [GPUI](https://www.gpui.rs). SOMA là ứng dụng desktop để thiết kế mô hình 3D tham số cùng với một tác tử AI: bạn mô tả chi tiết, tác tử viết nó thành mã Python bằng [CadQuery](https://github.com/CadQuery/cadquery), SOMA dựng và hiển thị kết quả, bạn xem, đo và chỉ ra chỗ sai, rồi tác tử sửa mã.

Đây là bản fork của [Kai-Jungsthoefel/SOMA](https://github.com/Kai-Jungsthoefel/SOMA). Ứng dụng Electron gốc và các bản phát hành nằm ở đó. Kho này giữ ứng dụng đó trong `app/` làm tài liệu tham chiếu cho việc chuyển đổi và thêm ứng dụng Rust trong `rust/`.

![SOMA trên GPUI hiển thị vỏ máy 14 chi tiết, cây tệp và bảng tác tử](docs/images/rust-port.png)

## Trạng thái

Đang phát triển. Ứng dụng Rust mở, dựng và hiển thị được mô hình, nhưng chưa ngang bằng ứng dụng Electron về tính năng và chưa được phát hành.

- Chỉ phát triển và thử trên macOS. Windows và Linux chưa từng chạy ứng dụng này (quy trình tích hợp liên tục cũng chưa từng chạy)
- Chưa có bộ cài để tải về. Hãy chạy từ mã nguồn (xem bên dưới)
- Bố cục cửa sổ theo ứng dụng Electron: thanh trên, thanh bên, cây tệp, cột mã, khung nhìn 3D có dải lịch sử, cột tác tử
- Chưa xong, theo thứ tự gần đúng: đo chính xác trong khung nhìn, xem trước STEP và lưới, phát hoạt ảnh, các chế độ phân tích và bản vẽ, đăng nhập SOMA AI bằng ChatGPT hoặc GitHub Copilot, nhập bằng giọng nói, đóng gói sẵn Python và Node, ký mã

`rust/ISSUES.md` liệt kê mọi vấn đề còn mở, `rust/ROADMAP.md` các giai đoạn, `rust/parity.md` bài kiểm thử nào thay thế bài nào của Electron.

## Hiện đã hoạt động

- Mở và lưu tệp mô hình `.soma`, mở một thư mục làm mô hình, lịch sử có khôi phục, xuất ra ZIP hoặc STEP
- Dựng bằng môi trường Python (`soma build`) và hiển thị kết quả trong khung nhìn 3D, tự dựng lại khi mã thay đổi
- Khung nhìn dùng mã three.js của ứng dụng Electron trong webview: khối điều hướng, cây chi tiết, mặt cắt, bung rời, đánh dấu
- Trình soạn mã có tô màu Python, xem trước Markdown và terminal
- Trò chuyện SOMA AI qua tác tử `pi`: hỏi quyền, menu mô hình, các cuộc trò chuyện trước
- Cài đặt, kỹ năng cho tác tử, thành phần, hướng dẫn làm quen, bố cục cho cửa sổ hẹp

## Cách xây dựng

- `rust/crates/shared-rs`: mã `src/shared` của ứng dụng Electron, chuyển bằng [rust-anything](https://crates.io/crates/rust-anything) và đối chiếu với 4180 trường hợp đã ghi từ bản gốc
- `rust/crates/soma-core`: logic của `app/src/main` (dự án, Git, dựng, cài đặt, máy khách SOMA AI) bằng Rust thuần, có kiểm thử
- `rust/app`: cửa sổ GPUI
- `rust/viewer`: khung nhìn 3D, đóng gói từ mã renderer của Electron và hiển thị trong [wry](https://github.com/tauri-apps/wry) webview bên trong cửa sổ
- `python/soma` vẫn là Python và chạy như một tiến trình con, nên các mô hình cũ vẫn dùng được

Các quyết định phía sau nằm trong `rust/DECISIONS.md`, hướng dẫn cho người làm tiếp trong `rust/HANDOFF.md`.

## Chạy từ mã nguồn

Cần Rust stable mới, Node.js 22 (chỉ để dựng lại khung nhìn), Python 3.12 với [uv](https://github.com/astral-sh/uv), và trên macOS là bộ công cụ Metal (`xcodebuild -downloadComponent MetalToolchain`).

```
# Môi trường Python có CadQuery và soma
uv venv --python 3.12 ~/.venvs/soma
uv pip install --python ~/.venvs/soma/bin/python -r python/requirements-base.txt
uv pip install --python ~/.venvs/soma/bin/python -e python

# chạy ứng dụng
cd rust
SOMA_PYTHON=~/.venvs/soma/bin/python cargo run -p soma-app
```

Ứng dụng lưu dữ liệu trong thư mục riêng (`SOMA-rs`), tách khỏi ứng dụng Electron. Chạy kiểm thử bằng `cargo test --workspace` trong `rust/`. Nếu sửa `rust/viewer/src`, chạy `npm install` và `npm run build` trong `rust/viewer` trước `cargo build`. Ứng dụng Electron vẫn chạy như cũ, xem [app/README.md](app/README.md).

## Giấy phép

Phần mềm tự do theo [GNU General Public License v3.0](LICENSE) hoặc bản mới hơn, giống bản gốc. Áp dụng [ngoại lệ mô hình của SOMA](MODEL-EXCEPTION.md): những gì bạn thiết kế bằng SOMA thuộc về bạn, và các tệp xuất ra như STEP hay STL không bị ràng buộc bởi GPL. SOMA là của Kai Jungsthoefel, xem [kho gốc](https://github.com/Kai-Jungsthoefel/SOMA) và [somacad.app](https://somacad.app). Các thành phần bên thứ ba giữ giấy phép riêng, xem [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
