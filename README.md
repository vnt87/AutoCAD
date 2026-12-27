<p align="center"><img src="docs/images/lazycad-icon.png" alt="Biểu tượng LazyCAD" width="128"></p>

<h1 align="center">LazyCAD</h1>

[English](README.en.md) · **Tiếng Việt**

**LazyCAD** là ứng dụng desktop để thiết kế mô hình 3D tham số cùng với một trợ lý AI. Bạn mô tả chi tiết cần làm, trợ lý viết nó thành mã Python bằng [CadQuery](https://github.com/CadQuery/cadquery), LazyCAD dựng và hiển thị kết quả ngay trong cửa sổ. Bạn xoay xem, đo đạc, chỉ vào chỗ chưa ổn rồi nhờ trợ lý sửa tiếp. Mô hình của bạn luôn là mã nguồn thật, sửa được, nên đổi một kích thước là cả mô hình cập nhật theo.

LazyCAD là bản fork của [SOMA](https://github.com/Kai-Jungsthoefel/SOMA) (*Solid Object Modeling with Agents*) do Kai Jungsthoefel viết, và đã được đổi tên. **Điểm khác của fork này: ứng dụng chính là bản viết lại hoàn toàn bằng Rust**, nằm trong thư mục [`rust/`](rust/). Không còn Electron: một chương trình native duy nhất, giao diện vẽ bằng [GPUI](https://www.gpui.rs), khởi động nhanh và nhẹ hơn nhiều so với một trình duyệt đóng gói kèm. Ứng dụng Electron gốc vẫn được giữ trong [`app/`](app/) làm bản đối chiếu.

<table>
  <tr>
    <td width="50%"><img src="docs/images/rust-dark.png" alt="LazyCAD ở chế độ tối, giao diện tiếng Việt"></td>
    <td width="50%"><img src="docs/images/rust-light.png" alt="LazyCAD ở chế độ sáng, giao diện tiếng Việt"></td>
  </tr>
  <tr>
    <td align="center"><sub>Chế độ tối (khung nhìn 3D bằng Rust)</sub></td>
    <td align="center"><sub>Chế độ sáng (khung nhìn 3D bằng Rust)</sub></td>
  </tr>
</table>

## Vì sao viết lại bằng Rust

- **Một chương trình native.** Không Chromium, không Node trong tiến trình giao diện. Cửa sổ, cây tệp, trình soạn mã, terminal và các bảng đều do GPUI vẽ trực tiếp.
- **Logic tách riêng và có kiểm thử.** Toàn bộ phần xử lý dự án, Git, dựng mô hình, cài đặt nằm trong thư viện `soma-core`, không phụ thuộc giao diện, hiện có hơn 200 bài kiểm thử.
- **Mô hình cũ vẫn dùng được.** Thư viện `soma` và CadQuery vẫn là Python, chạy như một tiến trình con, nên tệp `.soma` và `model.py` hiện có không cần sửa gì.
- **Hai khung nhìn 3D.** Mặc định vẫn là three.js (khối điều hướng, mặt cắt, bung rời, đo, đánh dấu) đặt trong một webview. Ngoài ra có **khung nhìn 3D viết bằng Rust** (wgpu, vẽ ngoài màn hình rồi đưa vào cửa sổ như một phần tử bình thường), bật bằng biến môi trường `SOMA_VIEWER=native`. Bản này chạy được mặt cắt, bung rời, đo, đánh dấu, hoạt cảnh, kết quả phân tích, liên kết với bản vẽ và phát video, nên menu và các bảng nổi nằm đè lên được khung nhìn mà không cần webview. Mới chỉ thử trên Windows; chưa phải mặc định. Chi tiết ở [rust/NATIVE-VIEWER.md](rust/NATIVE-VIEWER.md) và [rust/NATIVE-VIEWER-LOG.md](rust/NATIVE-VIEWER-LOG.md).

## Giao diện sáng, tối và tiếng Việt

- **Sáng / tối:** bấm biểu tượng mặt trời hoặc mặt trăng ở thanh trên cùng, giao diện đổi ngay lập tức, kể cả khung nhìn 3D, terminal và menu. Chỉ có hai chế độ, không có chế độ tự theo hệ thống.
- **Tiếng Anh / tiếng Việt:** bấm nút `EN` / `VI` cạnh đó để đổi ngôn ngữ tức thì.
- Cả hai đều có trong **Cài đặt, mục Chung, nhóm Giao diện**, và được ghi nhớ cho lần mở sau.
- Phần dịch bao gồm menu, nút, hộp thoại, chú thích và thông báo của ứng dụng. Nội dung gửi cho trợ lý và tài liệu kỹ năng giữ nguyên tiếng Anh vì trợ lý đọc bằng tiếng Anh.

## Về cái tên

Giao diện, tài liệu và bộ cài mang tên **LazyCAD**. Một số tên kỹ thuật vẫn giữ là `soma` để mô hình và công cụ cũ tiếp tục chạy được: định dạng tệp `.soma`, thư viện và lệnh `soma` (`soma build`, `soma mcp`...), các biến môi trường `SOMA_*`, tên crate (`soma-app`, `soma-core`) và thư mục dữ liệu `SOMA-rs`. Có thể đổi dần ở các bản sau.

## Tính năng

- Mở và lưu tệp mô hình `.soma` (có Git bên trong), mở thẳng một thư mục làm mô hình, lịch sử phiên bản có khôi phục, xuất ra ZIP, STEP, STL, 3MF và nhiều định dạng khác
- Dựng bằng Python (`soma build`) và tự dựng lại mỗi khi mã thay đổi, hiển thị trong khung nhìn 3D với cây chi tiết
- Bảng **Tham số** để chỉnh kích thước mà không cần sửa mã
- Công cụ đo, mặt cắt, bung rời, đánh dấu để chỉ cho trợ lý biết chỗ cần sửa
- **Chỉnh trực tiếp**: bấm vào một chi tiết để đổi kích thước của nó, kéo một mặt bằng tay nắm, ghim lời nhắn vào đúng chỗ cần sửa cho trợ lý, hoặc vẽ một hình lên mặt phẳng rồi khoét vào hay đắp thêm
- **Chế tạo**: chọn máy in 3D của bạn, xem các chi tiết trên bàn in kèm những chỗ dễ hỏng, lưu 3MF có màu, danh sách chi tiết cần làm và cần mua, các bước lắp ráp bằng hình 3D, đường bao tỉ lệ 1:1 để in ra giấy
- **Thử nghiệm**: mô hình có trọng lượng và ma sát, kéo các chi tiết và nghiêng mặt sàn. **Thử tải** bằng cách bấm chọn mặt, và kiểm tra xem mô hình có đứng vững không
- Bắt đầu từ tệp STEP, FreeCAD, DXF, SVG hoặc tệp lưới, và chia sẻ mô hình thành một trang HTML duy nhất, mở được trong mọi trình duyệt kể cả khi không có mạng
- Trình soạn mã tô màu Python, xem trước Markdown, PDF, DXF và terminal tích hợp
- **LazyCAD AI**: trợ lý có sẵn (chạy qua `pi`), hỏi quyền trước khi làm việc, hoặc dùng trợ lý của bạn như Claude Code, Codex, OpenCode, Gemini CLI ngay trong terminal
- Phân tích độ bền (FEM với CalculiX), hoạt cảnh, bản vẽ kỹ thuật, kỹ năng cho trợ lý, thành phần lắp ghép
- Cho phép các trợ lý bên ngoài điều khiển LazyCAD qua máy chủ MCP (`soma mcp`)
- Bố cục riêng cho cửa sổ hẹp

## Ứng dụng Android

[**LazyCAD Mobile**](android/README.md) (thư mục [`android/`](android/), Kotlin và Jetpack Compose) biến một đoạn mô tả hoặc vài tấm ảnh tham chiếu thành mô hình 3D ngay trên điện thoại.

<table>
  <tr>
    <td width="25%"><img src="docs/images/android-camera.png" alt="Camera chụp ảnh tham chiếu với lưới chia ba"></td>
    <td width="25%"><img src="docs/images/android-prompt.png" alt="Màn hình tạo thiết kế mới kèm hai ảnh và lời nhắn"></td>
    <td width="25%"><img src="docs/images/android-model.png" alt="Mô hình máy in được dựng, xem trong khung nhìn 3D"></td>
    <td width="25%"><img src="docs/images/android-explode.png" alt="Chế độ bung rời của mô hình"></td>
  </tr>
  <tr>
    <td align="center"><sub>Chụp ảnh tham chiếu</sub></td>
    <td align="center"><sub>Mô tả kèm ảnh</sub></td>
    <td align="center"><sub>Xem mô hình 3D</sub></td>
    <td align="center"><sub>Bung rời</sub></td>
  </tr>
</table>

- **Từ ảnh hoặc chữ đến mô hình:** mô tả bộ phận cần làm, hoặc chụp và chọn vài ảnh tham chiếu. Mô hình ngôn ngữ (đăng nhập bằng ChatGPT, hoặc bất kỳ máy chủ tương thích OpenAI như OpenRouter, Ollama, vLLM) viết mã CadQuery, và có thể hỏi lại bạn khi còn thiếu thông tin.
- **Camera tham chiếu:** lưới chia ba, dấu tâm, thước thăng bằng theo cảm biến và khung vuông 1:1 giúp chụp ảnh chính xác. Có thể chụp bằng nút âm lượng.
- **Việc chạy trên máy chủ:** điện thoại chỉ gửi yêu cầu. Máy chủ dựng ([`python/soma/server.py`](python/soma/server.py), chạy trong container) tự viết mã, dựng và sửa lỗi cho tới khi xong, nên tắt màn hình hay chuyển sang ứng dụng khác cũng không làm gián đoạn. Xong việc, ứng dụng báo bằng thông báo.
- **Xem 3D:** cùng mã three.js với bản máy tính, có **Mặt cắt** và **Bung rời**, kèm ảnh thu nhỏ của mô hình ngay trong cuộc trò chuyện.
- **Chế tạo, thử nghiệm, thử tải:** danh sách chi tiết và các bước lắp ráp, mô hình trên mặt sàn có vật lý, và thử tải bằng cách chạm vào các mặt. Cần phiên bản mới của máy chủ dựng.
- **Lưu, xuất và chia sẻ:** thiết kế, ảnh và các phiên bản được đồng bộ về máy chủ của bạn, xuất ra STEP, STL, 3MF, OBJ hoặc GLB. Cũng có thể chia sẻ thiết kế thành một trang để xem, dưới dạng tệp hoặc liên kết trên máy chủ của bạn mà bạn tắt được bất cứ lúc nào.

Chưa có tệp APK dựng sẵn để tải về: bản dựng, máy chủ và cách cài nằm trong [`android/README.md`](android/README.md). Ứng dụng đã được thử trên một chiếc Pixel 10 thật và bản giả lập chạy trên Windows.

## Kiến trúc

Sơ đồ dưới đây cho thấy các phần của dự án và cách chúng nói chuyện với nhau.

```mermaid
flowchart TB
    user(["Người dùng"])

    subgraph RUST["rust/ — ứng dụng chính (Rust)"]
        direction TB

        subgraph APP["rust/app — vỏ GPUI (soma-app)"]
            direction LR
            shell["Cửa sổ, thanh trên, menu<br/>(shell, menus)"]
            panels["Các bảng<br/>tệp · tham số · phiên bản · phân tích<br/>hoạt cảnh · bản vẽ · kỹ năng · trợ giúp"]
            settings["Cài đặt<br/>theme.rs (sáng/tối)<br/>i18n.rs (EN/VI)"]
            term["Terminal<br/>alacritty_terminal + PTY"]
            chat["Trò chuyện LazyCAD AI<br/>và các thẻ trợ lý"]
        end

        subgraph VIEW["rust/viewer — khung nhìn 3D"]
            three["three.js trong wry webview<br/>cây chi tiết · mặt cắt · bung rời<br/>đo · đánh dấu · hoạt cảnh"]
        end

        subgraph CORE["rust/crates/soma-core — logic, không phụ thuộc giao diện"]
            direction LR
            proj["Dự án<br/>projects · zipio · git<br/>workspace · folders"]
            build["Dựng<br/>build · buildrun · params<br/>previews · measure"]
            cfg["Cài đặt và dữ liệu<br/>settings · storage · paths"]
            ai["Trợ lý<br/>agents · somaai · skills<br/>aiauth · updates"]
            eng["Phân tích và tài liệu<br/>analysis · drawings · dxf<br/>animations · render · export"]
        end

        shared["rust/crates/shared-rs<br/>mã dùng chung, chuyển từ app/src/shared"]
    end

    subgraph PY["python/soma — thư viện và CLI (tiến trình con)"]
        direction TB
        cq["CadQuery · OCCT<br/>add_part · param · component"]
        cli["soma build · export · render<br/>analyze · drawing · mcp"]
        fem["FEM với CalculiX"]
    end

    files[("Tệp mô hình .soma<br/>model.py · Git · output/")]
    out[("STEP · GLB · model.map.json")]

    subgraph AGENTS["Trợ lý AI"]
        somaai["LazyCAD AI<br/>pi (Node, RPC)"]
        ext["Claude Code · Codex · OpenCode<br/>chạy trong terminal"]
        mcp["Trợ lý bên ngoài<br/>qua soma mcp"]
    end

    legacy["app/ — bản Electron gốc<br/>giữ làm tài liệu đối chiếu"]

    user --> APP
    APP <-->|"tin nhắn JSON"| VIEW
    APP --> CORE
    CORE --> shared
    CORE -->|"chạy tiến trình"| PY
    cq --> out
    cli --> out
    fem --> cli
    out -->|"GLB"| VIEW
    CORE <--> files
    PY <--> files
    chat <--> somaai
    term <--> ext
    mcp -->|"cầu nối bridges/pid.json"| APP
    ext -.->|"sửa model.py"| files
    somaai -.->|"sửa model.py"| files
    legacy -.->|"đối chiếu hành vi"| RUST

    classDef main fill:#fff3e0,stroke:#e5800f,color:#1b2027
    classDef outer fill:#eef0fb,stroke:#5a67e0,color:#1b2027
    class APP,VIEW,CORE,shared main
    class PY,AGENTS outer
```

Cấu trúc thư mục:

```
rust/
  app/             vỏ GPUI: cửa sổ, các bảng, theme.rs, i18n.rs, i18n_vi.rs, menus.rs, terminal.rs
  crates/
    soma-core/     logic: dự án, Git, dựng, cài đặt, trợ lý, phân tích, bản vẽ
    shared-rs/     mã dùng chung với bản Electron, đối chiếu với 4180 trường hợp đã ghi
  crates/viewer-rs/ khung nhìn 3D bằng Rust (wgpu), tùy chọn qua SOMA_VIEWER=native
  viewer/          khung nhìn 3D mặc định (three.js), dựng bằng esbuild thành dist/viewer.js
  vendor/gpui/     GPUI 0.2.2 kèm một chỉnh sửa nhỏ để chữ Việt không bị ngắt dòng giữa từ
python/soma/       thư viện và CLI: dựng, xuất, phân tích, bản vẽ, MCP
app/               ứng dụng Electron gốc (đối chiếu)
docs/              hình ảnh cho README
```

Các quyết định thiết kế nằm trong [`rust/DECISIONS.md`](rust/DECISIONS.md), lộ trình trong [`rust/ROADMAP.md`](rust/ROADMAP.md), hiện trạng từng phần trong [`rust/MAP.md`](rust/MAP.md), các vấn đề còn mở trong [`rust/ISSUES.md`](rust/ISSUES.md).

## Trạng thái

Đang phát triển, chưa có bản phát hành. Ứng dụng Rust mở, dựng, hiển thị và chỉnh sửa mô hình được, nhưng chưa ngang bằng ứng dụng Electron ở mọi tính năng.

- **Chỉ được thử trên Windows.** Bản dựng, kiểm thử và lượt chạy thử giao diện đều đã chạy trên Windows. macOS từng được dùng ở giai đoạn đầu, còn Linux chưa ai chạy thử.
- Chưa có bộ cài để tải về, hãy chạy từ mã nguồn (xem bên dưới).
- Danh sách việc còn dang dở nằm trong [`rust/ISSUES.md`](rust/ISSUES.md), ví dụ đo chính xác trong khung nhìn, đăng nhập LazyCAD AI bằng ChatGPT hoặc GitHub Copilot, nhập bằng giọng nói, đóng gói sẵn Python và Node, ký mã.
- Bản dịch tiếng Việt do AI soạn, đã được rà qua giao diện thật nhưng chưa có người bản ngữ kiểm tra từng câu. Nếu thấy chỗ nào chưa tự nhiên, hãy mở issue hoặc sửa trực tiếp trong `rust/app/src/i18n_vi.rs`.

## Chạy từ mã nguồn

Cần Rust bản stable mới, Node.js 22 (chỉ để dựng lại khung nhìn), Python 3.12 và trên Windows là Visual Studio Build Tools.

**Windows**

```powershell
# môi trường Python có CadQuery, soma và CalculiX (một lần)
powershell -File python/scripts/setup_env.ps1

# chạy ứng dụng
cd rust
$env:SOMA_PYTHON = "$env:LOCALAPPDATA\soma-dev\venv\Scripts\python.exe"
cargo run -p soma-app
```

**macOS / Linux**

```
uv venv --python 3.12 ~/.venvs/soma
uv pip install --python ~/.venvs/soma/bin/python -r python/requirements-base.txt
uv pip install --python ~/.venvs/soma/bin/python -e python

cd rust
SOMA_PYTHON=~/.venvs/soma/bin/python cargo run -p soma-app
```

Để thử khung nhìn 3D bằng Rust, đặt thêm `SOMA_VIEWER=native` (trên Windows PowerShell: `$env:SOMA_VIEWER='native'`).

Ứng dụng lưu dữ liệu trong thư mục riêng (`SOMA-rs`), tách khỏi ứng dụng Electron.

**Kiểm thử và dựng lại khung nhìn**

```
cd rust
cargo test --workspace      # kiểm thử logic và giao diện
cargo clippy --workspace
cargo fmt --check

# sau khi sửa rust/viewer/src
cd viewer && npm install && npm run build
```

Ứng dụng Electron vẫn chạy như cũ, xem [app/README.md](app/README.md).

## Đóng góp

Xem [CONTRIBUTING.md](CONTRIBUTING.md). Khi thêm chữ mới vào giao diện Rust, hãy bọc bằng `tr("English text")` hoặc `tf!(...)` và thêm bản dịch vào `rust/app/src/i18n_vi.rs`. Một bài kiểm thử sẽ báo lỗi nếu bạn quên.

## Giấy phép

Phần mềm tự do theo [GNU General Public License v3.0](LICENSE) hoặc bản mới hơn, giống bản gốc SOMA. Áp dụng [ngoại lệ mô hình](MODEL-EXCEPTION.md): những gì bạn thiết kế bằng LazyCAD thuộc về bạn, và các tệp xuất ra như STEP hay STL không bị ràng buộc bởi GPL. SOMA là của Kai Jungsthoefel, xem [kho gốc](https://github.com/Kai-Jungsthoefel/SOMA) và [somacad.app](https://somacad.app). Các thành phần bên thứ ba giữ giấy phép riêng, xem [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Bản GPUI kèm trong `rust/vendor/gpui` theo giấy phép Apache 2.0.
