// Vietnamese for the viewer page. The Electron renderer code this page reuses writes English texts into the DOM (labels,
// titles, toasts, the structure tree), so instead of changing that shared code the page translates what it finds: the
// English text is the key, a MutationObserver keeps newly written texts in the chosen language, and switching back to English
// restores the original text. Texts that are not in the table stay English.

const VI: Record<string, string> = {
  '3D view': 'Khung nhìn 3D',
  "Add the disassembly order to the agent's input": 'Thêm thứ tự tháo rời vào ô nhập của agent',
  'Arrow': 'Mũi tên',
  'Arrow: drag from start to tip (with Shift: in 15° steps)': 'Mũi tên: kéo từ gốc đến đầu mũi (giữ Shift: nhảy 15°)',
  'Back': 'Sau',
  'Black': 'Đen',
  'Blank canvas': 'Nền trống',
  'Blue': 'Xanh dương',
  'Bottom': 'Dưới',
  'COLOR': 'MÀU',
  'Cancel': 'Hủy',
  'Cancel the preparation and close the tool (Escape)': 'Hủy bước chuẩn bị và đóng công cụ (Escape)',
  'Canvas': 'Nền vẽ',
  'Choose any color in the color dialog': 'Chọn một màu bất kỳ trong hộp thoại màu',
  'Circle': 'Hình tròn',
  'Circle or ellipse (with Shift: circle)': 'Hình tròn hoặc elip (giữ Shift: hình tròn)',
  'Click a side, edge or corner: view from there. Drag to rotate the view.': 'Bấm vào một mặt, cạnh hoặc góc để nhìn từ đó. Kéo để xoay khung nhìn.',
  'Close exploded view': 'Đóng hình tách rời',
  'Close exploded view (puts the model back together)': 'Đóng hình tách rời (ghép mô hình lại như cũ)',
  'Color': 'Màu',
  'Color (also applies to the selected shape)': 'Màu (áp dụng luôn cho hình đang chọn)',
  'Custom color …': 'Màu tùy chọn …',
  'Cut away the other side': 'Cắt bỏ phía bên kia',
  'Cyan': 'Lục lam',
  'DISPLAY': 'HIỂN THỊ',
  'Default view': 'Góc nhìn mặc định',
  'Default view (isometric)': 'Góc nhìn mặc định (trục đo)',
  'Delete': 'Xóa',
  'Delete the selected shape (Del)': 'Xóa hình đang chọn (Del)',
  'Discard the drawing (Escape)': 'Bỏ bản vẽ (Escape)',
  'Display': 'Hiển thị',
  'Display: edges, wireframe, transparent, origin and axes, and views': 'Hiển thị: cạnh, khung dây, trong suốt, gốc tọa độ và trục, các góc nhìn',
  'Distance': 'Khoảng cách',
  'Double-click the model to set the pivot. The mouse wheel zooms to the mouse position, the right mouse button pans. “Fit” next to the cube resets.': 'Bấm đúp vào mô hình để đặt tâm xoay. Con lăn chuột phóng to thu nhỏ tại vị trí con trỏ, chuột phải để kéo ngang. Nút “Vừa khung” cạnh khối lập phương sẽ đặt lại.',
  'Draw on a blank canvas instead of the viewer image': 'Vẽ trên nền trống thay vì ảnh của khung nhìn',
  'Edges': 'Cạnh',
  'Enter a value or a calculation (20 - 2.5, 1.5 in, 1-1/2 in) and press Enter. Arrow keys: 1 mm, with Shift 10 mm, with Alt 0.1 mm': 'Nhập một giá trị hoặc phép tính (20 - 2.5, 1.5 in, 1-1/2 in) rồi nhấn Enter. Phím mũi tên: 1 mm, giữ Shift: 10 mm, giữ Alt: 0,1 mm',
  'Explode': 'Tách rời',
  'Explode: pull the parts apart for display, standard parts along their axis': 'Tách rời: kéo các chi tiết ra xa nhau để xem, chi tiết tiêu chuẩn dịch dọc theo trục của nó',
  'Exploded view': 'Hình tách rời',
  'Explosion distance in percent': 'Khoảng cách tách rời, tính theo phần trăm',
  'Face': 'Mặt',
  'Fit': 'Vừa khung',
  'Fit all': 'Vừa toàn bộ',
  'Fit the exploded model into the view': 'Đưa toàn bộ mô hình đã tách rời vào khung nhìn',
  'Flip side': 'Đổi phía',
  'Front': 'Trước',
  'Green': 'Xanh lá',
  'Grid': 'Lưới',
  'If a shape is selected, it gets the color right away.': 'Nếu đang chọn một hình, hình đó đổi sang màu này ngay.',
  'Left': 'Trái',
  'Line': 'Đường thẳng',
  'Line: drag from start to end (with Shift: in 15° steps)': 'Đường thẳng: kéo từ điểm đầu đến điểm cuối (giữ Shift: nhảy 15°)',
  'Look at section': 'Nhìn vào mặt cắt',
  'Look straight at the cut face': 'Nhìn thẳng vào mặt cắt',
  'Mark up': 'Đánh dấu',
  'Mark up the viewer image and send it to the agent': 'Đánh dấu lên ảnh khung nhìn rồi gửi cho agent',
  'Markup': 'Đánh dấu',
  'Markup color': 'Màu đánh dấu',
  'Markup text': 'Chữ đánh dấu',
  'Measure': 'Đo',
  'Measure needs the exact geometry service, which the Rust app does not host yet': 'Chức năng đo cần dịch vụ hình học chính xác, ứng dụng Rust chưa chạy dịch vụ này',
  'One step back (assemble)': 'Lùi một bước (lắp lại)',
  'One step forward (disassemble)': 'Tiến một bước (tháo ra)',
  'Orange': 'Cam',
  'Origin and axes': 'Gốc tọa độ và trục',
  'Origin and axes: X red, Y green, Z blue': 'Gốc tọa độ và trục: X đỏ, Y xanh lá, Z xanh dương',
  'Parallel to a planar face: then click the face in the model': 'Song song với một mặt phẳng: sau đó bấm vào mặt đó trên mô hình',
  'Paths': 'Đường đi',
  'Pen': 'Bút',
  'Pen: draw freely': 'Bút: vẽ tự do',
  'Pink': 'Hồng',
  'Plane normal to the X axis': 'Mặt phẳng vuông góc với trục X',
  'Plane normal to the Y axis': 'Mặt phẳng vuông góc với trục Y',
  'Plane normal to the Z axis': 'Mặt phẳng vuông góc với trục Z',
  'Play assembly': 'Phát quá trình lắp',
  'Play disassembly': 'Phát quá trình tháo',
  'Play the assembly step by step': 'Phát quá trình lắp từng bước',
  'Play the disassembly step by step': 'Phát quá trình tháo từng bước',
  'Playback speed': 'Tốc độ phát',
  'Position of the section plane': 'Vị trí mặt phẳng cắt',
  'Rectangle': 'Hình chữ nhật',
  'Rectangle (with Shift: square)': 'Hình chữ nhật (giữ Shift: hình vuông)',
  'Red': 'Đỏ',
  'Remove section': 'Bỏ mặt cắt',
  'Right': 'Phải',
  'Save as PNG in .soma/feedback/ and add its path to the agent\'s input': 'Lưu thành PNG trong .soma/feedback/ và thêm đường dẫn vào ô nhập của agent',
  'Section': 'Mặt cắt',
  'Section plane': 'Mặt phẳng cắt',
  'Section: cut the model open at a plane (normal to X, Y, Z or parallel to a face)': 'Mặt cắt: cắt mở mô hình tại một mặt phẳng (vuông góc với X, Y, Z hoặc song song với một mặt)',
  'Select': 'Chọn',
  'Select: click a shape and drag it. Corners scale (Shift: keep aspect ratio), the dot on top rotates (Shift: 15° steps), Del deletes, double-click edits text': 'Chọn: bấm vào một hình rồi kéo. Kéo góc để đổi kích thước (Shift: giữ tỉ lệ), chấm phía trên để xoay (Shift: nhảy 15°), Del để xóa, bấm đúp để sửa chữ',
  'Send the order to the agent': 'Gửi thứ tự cho agent',
  'Send to agent': 'Gửi cho agent',
  'Show dashed paths from the assembled position to the current position': 'Hiện đường nét đứt từ vị trí đã lắp đến vị trí hiện tại',
  'Step back': 'Lùi một bước',
  'Step forward': 'Tiến một bước',
  'Structure tree': 'Cây cấu trúc',
  'Text': 'Chữ',
  'Text: click the spot, type, Enter. Click a text to edit it': 'Chữ: bấm vào vị trí, gõ nội dung rồi nhấn Enter. Bấm vào chữ có sẵn để sửa',
  'Tools': 'Công cụ',
  'Top': 'Trên',
  'Transparent': 'Trong suốt',
  'Turn the grid on and off. It is part of the image, lines, arrows and shapes snap to it (Alt while dragging: free)': 'Bật hoặc tắt lưới. Lưới là một phần của ảnh, đường thẳng, mũi tên và hình sẽ bám vào lưới (giữ Alt khi kéo: tự do)',
  'Undo': 'Hoàn tác',
  'Undo (Ctrl Z), redo with Ctrl Y': 'Hoàn tác (Ctrl Z), làm lại bằng Ctrl Y',
  'VIEW': 'GÓC NHÌN',
  'View cube': 'Khối lập phương góc nhìn',
  'Violet': 'Tím',
  'White': 'Trắng',
  'Wireframe': 'Khung dây',
  'Yellow': 'Vàng',
  'Model': 'Mô hình',
  'Show all': 'Hiện tất cả',
  'Hide all': 'Ẩn tất cả',
};

type Lang = 'en' | 'vi';
let lang: Lang = 'en';
const ATTRS = ['title', 'aria-label', 'placeholder'] as const;
const originalText = new WeakMap<Node, string>();
const originalAttr = new WeakMap<Element, Record<string, string>>();
let applying = false;

function translateText(node: Node): void {
  const cur = node.nodeValue ?? '';
  const known = originalText.get(node);
  // A text the page wrote again (not our own translation) is a new original
  const english = known !== undefined && (cur === known || cur === VI[known.trim()]) ? known : cur;
  const key = english.trim();
  if (!key) return;
  const to = lang === 'vi' ? VI[key] : undefined;
  const next = to === undefined ? english : english.replace(key, to);
  if (to !== undefined || known !== undefined) originalText.set(node, english);
  if (next !== cur) node.nodeValue = next;
}

function translateAttrs(el: Element): void {
  let orig = originalAttr.get(el);
  for (const a of ATTRS) {
    const cur = el.getAttribute(a);
    if (cur === null) continue;
    const known = orig?.[a];
    const english = known !== undefined && (cur === known || cur === VI[known]) ? known : cur;
    const to = lang === 'vi' ? VI[english] : undefined;
    if (to !== undefined || known !== undefined) {
      if (!orig) originalAttr.set(el, (orig = {}));
      orig[a] = english;
    }
    const next = to ?? english;
    if (next !== cur) el.setAttribute(a, next);
  }
}

function walk(root: Node): void {
  if (root.nodeType === Node.TEXT_NODE) { translateText(root); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const el = root as Element;
  if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
  translateAttrs(el);
  for (let c = el.firstChild; c; c = c.nextSibling) walk(c);
}

const observer = new MutationObserver((records) => {
  if (applying) return;
  applying = true;
  try {
    for (const r of records) {
      if (r.type === 'characterData') translateText(r.target);
      else if (r.type === 'attributes') translateAttrs(r.target as Element);
      else r.addedNodes.forEach(walk);
    }
  } finally {
    // our own writes are queued as records: drop them so they are not translated twice
    observer.takeRecords();
    applying = false;
  }
});

/** Switches the page between English and Vietnamese. Safe to call repeatedly. */
export function setLanguage(next: Lang): void {
  lang = next;
  applying = true;
  try {
    walk(document.body);
    document.title = 'LazyCAD viewer';
  } finally {
    observer.takeRecords();
    applying = false;
  }
  observer.disconnect();
  observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
}
