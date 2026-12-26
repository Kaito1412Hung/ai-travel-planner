-- Điểm đến: Đà Lạt, Hội An, Côn Đảo...
CREATE TABLE cities (
  id       INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug     VARCHAR(60) NOT NULL UNIQUE, -- tên không dấu, nằm trên địa chỉ ?noi=da-lat
  name     VARCHAR(60) NOT NULL UNIQUE,
  province VARCHAR(60) NOT NULL,        -- theo 34 tỉnh, thành từ 1/7/2025
  region   VARCHAR(20) NOT NULL CHECK (region IN ('Miền Bắc', 'Miền Trung', 'Miền Nam'))
);

-- Địa điểm. Mỗi địa điểm thuộc đúng một điểm đến
CREATE TABLE places (
  id         INTEGER          GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  city_id    INTEGER          NOT NULL REFERENCES cities (id), -- điểm đến còn địa điểm thì không xoá được
  slug       VARCHAR(120)     NOT NULL UNIQUE,                 -- nằm trên địa chỉ /dia-diem/cau-rong
  name       VARCHAR(100)     NOT NULL,
  type       VARCHAR(20)      NOT NULL CHECK (type IN ('bien', 'nui-rung', 'di-tich', 'pho-cho')),
  note       VARCHAR(150)     NOT NULL,                        -- một câu ngắn trên thẻ
  photo      VARCHAR(300)     NOT NULL,                        -- mã ảnh Unsplash, hoặc commons/... là Wikimedia Commons
  photo_by   VARCHAR(100)     NOT NULL,
  license    VARCHAR(50)      NOT NULL DEFAULT '',
  lat        DOUBLE PRECISION NOT NULL CHECK (lat BETWEEN 6 AND 24),    -- ngoài khoảng này là không ở Việt Nam
  lng        DOUBLE PRECISION NOT NULL CHECK (lng BETWEEN 102 AND 118),
  best       VARCHAR(100)     NOT NULL,                        -- nên đi lúc nào
  stay       VARCHAR(60)      NOT NULL,                        -- chơi bao lâu
  ticket     VARCHAR(100)     NOT NULL,
  area       VARCHAR(100)     NOT NULL,
  about      TEXT[]           NOT NULL,                        -- mỗi phần tử là một đoạn giới thiệu
  created_at TIMESTAMPTZ      NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ      NOT NULL DEFAULT now(),
  -- Ảnh Commons bắt buộc ghi giấy phép
  CHECK (photo NOT LIKE 'commons/%' OR license <> '')
);

-- Lọc theo điểm đến là việc làm nhiều nhất
CREATE INDEX places_city_id_idx ON places (city_id);
