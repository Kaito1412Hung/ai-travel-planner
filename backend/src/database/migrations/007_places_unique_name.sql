-- Một điểm đến không có hai địa điểm trùng tên, kể cả khi bấm nút Thêm hai lần liền
CREATE UNIQUE INDEX places_city_name_idx ON places (city_id, lower(name));
