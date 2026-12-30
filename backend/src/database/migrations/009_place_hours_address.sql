-- Giờ mở cửa và địa chỉ của địa điểm. Cả hai không bắt buộc: chưa tra được thì để trống, không đoán.
-- Mở cả ngày thì ghi 00:00 đến 24:00. Đóng cửa sau nửa đêm (chợ đêm 18:00 đến 01:00) thì giờ đóng nhỏ hơn giờ mở.
ALTER TABLE places
  ADD COLUMN opens   TIME,
  ADD COLUMN closes  TIME,
  ADD COLUMN address VARCHAR(200) NOT NULL DEFAULT '',
  ADD CONSTRAINT places_hours_check CHECK (
    (opens IS NULL AND closes IS NULL) OR (opens IS NOT NULL AND closes IS NOT NULL AND opens <> closes)
  );
