DROP TABLE IF EXISTS product;
DROP TABLE IF EXISTS supplier;

CREATE TABLE supplier (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(80) NOT NULL
);

INSERT INTO supplier (name, email) VALUES
    ('alewalds', 'aw@mail.se'),
    ('bergfreunde', 'bf@mail.de');

CREATE TABLE product (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    description VARCHAR(120),
    price DECIMAL(15, 2) NOT NULL,
    quantity SMALLINT NOT NULL,
    supplier_id INT,
    FOREIGN KEY (supplier_id) REFERENCES supplier (id)
);

INSERT INTO product (name, description, price, quantity, supplier_id) VALUES
    ('North face puffer', 'Puffer jacket', 2499.99, 30, 1),
    ('Petzl grigri', 'An assisted rope climbing belay device', 599.99, 20, 2),
    ('Edelrid ohm', 'Braking assistance device for climbing', 249.99, 20, 2),
    ('Scarpa instinct lace', 'Climbing shoes', 1600, 10, 2),
    ('La sportiva skwama', 'CLimbing shoes', 1700, 15, 2);
