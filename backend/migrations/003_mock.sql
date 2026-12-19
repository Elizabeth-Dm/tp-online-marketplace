INSERT INTO accounts (
    id, login, password_hash, first_name, last_name, kind, email, address, phone_number
)
VALUES
    (1, 'anastasia', 'mock_hash', 'Анастасия', 'С.', 'buyer', 'anastasia@example.com', 'г. Томск, ул. Лыткина, д. 10', '+7 900 000-00-00'),
    (2, 'tomsk_souvenirs', 'mock_hash', 'Томские', 'сувениры', 'seller', 'seller@example.com', 'г. Томск, ул. Ленина, 1', '+7 999 000-00-02'),
    (10, 'albert_u', 'mock_hash', 'Альберт', 'У.', 'buyer', 'albert@example.com', NULL, NULL),
    (11, 'matvey_a', 'mock_hash', 'Матвей', 'А.', 'buyer', 'matvey@example.com', NULL, NULL),
    (12, 'andrey_k', 'mock_hash', 'Андрей', 'К.', 'buyer', 'andrey@example.com', NULL, NULL),
    (13, 'ivan_i', 'mock_hash', 'Иван', 'И.', 'buyer', 'ivan@example.com', NULL, NULL),
    (14, 'olga_s', 'mock_hash', 'Ольга', 'С.', 'buyer', 'olga@example.com', NULL, NULL),
    (15, 'maria_l', 'mock_hash', 'Мария', 'Л.', 'buyer', 'maria@example.com', NULL, NULL),
    (16, 'dmitry_p', 'mock_hash', 'Дмитрий', 'П.', 'buyer', 'dmitry@example.com', NULL, NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (
    id, seller_id, name, description, kind, status,
    seller_name, seller_avatar_url, photos,
    price, rating, reviews_count,
    last_bid_price, bids_count, auction_end_date
)
VALUES
    (
        1, 2,
        'Фигурка сувенирная «Краб»',
        'Коллекционная сувенирная фигурка ручной работы',
        'collectible', 'auction',
        'Томские сувениры', '/uploads/products/crab.svg', ARRAY['/uploads/products/crab.svg'],
        4293, 3, 2,
        4293, 7, '2026-12-25T18:00:00.000Z'
    ),
    (
        2, 2,
        'Фигурки итальянские мемы',
        'Набор коллекционных мини-фигурок',
        'collectible', 'auction',
        'Томские сувениры', '/uploads/products/meme.svg', ARRAY['/uploads/products/meme.svg'],
        123, 0, 0,
        123, 3, '2026-12-22T12:00:00.000Z'
    ),
    (
        3, 2,
        'Статуэтка «Краб»',
        'Декоративная статуэтка для интерьера',
        'home', 'active',
        'Томские сувениры', '/uploads/products/figurine.svg', ARRAY['/uploads/products/figurine.svg'],
        2150, 5, 14,
        NULL, 0, NULL
    ),
    (
        4, 2,
        'Лапы настоящей вязанки',
        'Тёплый вязаный аксессуар',
        'clothing', 'active',
        'Томские сувениры', '/uploads/products/paws.svg', ARRAY['/uploads/products/paws.svg'],
        3890, 5, 32,
        NULL, 0, NULL
    ),
    (
        5, 2,
        'Набор статуэток «Краб»',
        'Подарочный набор из трёх статуэток',
        'collectible', 'auction',
        'Томские сувениры', '/uploads/products/set.svg', ARRAY['/uploads/products/set.svg'],
        350, 0, 0,
        350, 7, '2026-12-28T12:00:00.000Z'
    ),
    (
        6, 2,
        'Краб в подводном мире',
        'Декоративный ночник с подсветкой',
        'electronic', 'active',
        'Томские сувениры', '/uploads/products/lamp.svg', ARRAY['/uploads/products/lamp.svg'],
        890, 5, 9,
        NULL, 0, NULL
    )
ON CONFLICT (id) DO NOTHING;

INSERT INTO product_questions (id, product_id, question, answer)
VALUES
    (1, 1, 'Есть ли гарантия на роспись?', 'роспись стойкая, гарантия 14 дней.'),
    (2, 1, 'Можно ли забрать самовывозом?', 'да, в Томске по договорённости.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO product_bids (id, product_id, user_id, amount)
VALUES
    (1, 1, 16, 2100),
    (2, 1, 15, 2300),
    (3, 1, 14, 2600),
    (4, 1, 13, 2952),
    (5, 1, 12, 3409),
    (6, 1, 11, 3953),
    (7, 1, 10, 4293)
ON CONFLICT (id) DO NOTHING;

INSERT INTO reviews (id, product_id, first_name, last_name, rating, comment)
VALUES
    (1, 1, 'Руслан', 'Б.', 5, 'Прекрасная фигурка. Поставил рядом с компьютером и пишу код на Rust'),
    (2, 1, 'Евгений', 'Ж.', 1, 'Хотел поставить рядом со статуэткой удава, но краб клешнями столкнул её с полки')
ON CONFLICT (id) DO NOTHING;

INSERT INTO orders (
    id, status, address, phone_number, comment,
    creation_date, delivery_date, delivered_date,
    product_id, product_price, delivery_price
)
VALUES
    (
        1042, 'awaitPayment', 'г. Томск, ул. Ленина, 1', '+7 999 123-45-67', '',
        '2023-10-25T00:00:00.000Z', '2023-10-28T00:00:00.000Z', NULL,
        1, 4643, 0
    ),
    (
        1038, 'delivering', 'г. Томск, ул. Ленина, 1', '+7 999 123-45-67', '',
        '2023-10-24T00:00:00.000Z', '2023-10-26T00:00:00.000Z', NULL,
        2, 3890, 0
    ),
    (
        1031, 'complete', 'г. Томск, ул. Ленина, 1', '+7 999 123-45-67', '',
        '2023-10-20T00:00:00.000Z', '2023-10-23T00:00:00.000Z', '2023-10-23T12:00:00.000Z',
        3, 350, 0
    )
ON CONFLICT (id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('accounts', 'id'), COALESCE((SELECT MAX(id) FROM accounts), 1));
SELECT setval(pg_get_serial_sequence('products', 'id'), COALESCE((SELECT MAX(id) FROM products), 1));
SELECT setval(pg_get_serial_sequence('product_questions', 'id'), COALESCE((SELECT MAX(id) FROM product_questions), 1));
SELECT setval(pg_get_serial_sequence('product_bids', 'id'), COALESCE((SELECT MAX(id) FROM product_bids), 1));
SELECT setval(pg_get_serial_sequence('reviews', 'id'), COALESCE((SELECT MAX(id) FROM reviews), 1));
SELECT setval(pg_get_serial_sequence('orders', 'id'), COALESCE((SELECT MAX(id) FROM orders), 1));
