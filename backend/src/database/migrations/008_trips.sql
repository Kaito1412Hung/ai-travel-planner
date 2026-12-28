-- Chuyến đi. Mỗi chuyến là của riêng một người, xoá tài khoản thì chuyến mất theo
CREATE TABLE trips (
  id         INTEGER      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    INTEGER      NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  city_id    INTEGER      NOT NULL REFERENCES cities (id), -- điểm đến chính
  name       VARCHAR(100) NOT NULL,
  start_date DATE         NOT NULL,
  end_date   DATE         NOT NULL,
  people     SMALLINT     NOT NULL CHECK (people BETWEEN 1 AND 50),
  note       VARCHAR(500) NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ  NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ  NOT NULL DEFAULT now(),
  -- Đi về trong ngày cũng được, dài nhất 30 ngày
  CONSTRAINT trips_dates_check CHECK (end_date BETWEEN start_date AND start_date + 29)
);

-- Lấy các chuyến của một người, xếp theo ngày đi
CREATE INDEX trips_user_start_idx ON trips (user_id, start_date);
