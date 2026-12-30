-- Ảnh địa điểm admin tải từ máy lên. places.photo ghi "upload/<id>" là trỏ tới bảng này.
-- Bảng riêng để đọc danh sách địa điểm không phải kéo theo cả tấm ảnh
CREATE TABLE place_photos (
  id         INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  image      BYTEA       NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
