import test from 'node:test';
import assert from 'node:assert/strict';
import { extract, fits, pronounce, realtyPrompt } from '../realty.js';

test('Không suy diễn số căn hoặc ngày bàn giao từ chỉ số khác',()=>{
  const info=extract('Quy mô dân số 45.000 người\nTiêu chuẩn bàn giao xây thô\nThời điểm khởi công 16/09/2026\nTổng mức đầu tư\nTổng mức đầu tư 30.000 tỷ');
  const field=key=>info.find(f=>f.label===key).value;
  assert.equal(field('Tổng số căn'),'');
  assert.equal(field('Thời gian bàn giao'),'');
  assert.match(field('Tổng vốn'),/30.000/);
  assert.match(field('Khởi công'),/2026/);
});
test('Phân biệt bảng giá và mô tả sản phẩm',()=>{
  const info=extract('### Shophouse thương mại\nDiện tích 90m² – 150m²\n| Shophouse đại lộ | 90m² – 135m² |\nChiết khấu:\n10% nếu thanh toán sớm');
  assert.match(info.find(f=>f.label==='Shophouse').value,/Kiểm tra.*150.*135/);
  assert.match(info.find(f=>f.label.startsWith('Ưu')).value,/10%/);
});
test('Loại ảnh khác loại hình hoặc dùng phối cảnh tổng thể thay tiến độ',()=>{
  assert.equal(fits('Liền kề','Căn hộ'),false);
  assert.equal(fits('Ngày khởi công','Phối cảnh tổng thể'),false);
  assert.equal(fits('Shophouse','Shophouse đại lộ'),true);
});
test('Chuẩn hóa lời và chỉ dẫn cho kịch bản có sẵn',()=>{
  assert.equal(pronounce('Q1/2027 2PN 268,8 ha 75–120 m²'),'quý 1 năm 2027 2 phòng ngủ 268 phẩy 8 héc ta 75 đến 120 mét vuông');
  assert.match(realtyPrompt({edit:'keep',angle:'Loại hình sản phẩm'}),/Giữ nguyên từng chữ/);
});
