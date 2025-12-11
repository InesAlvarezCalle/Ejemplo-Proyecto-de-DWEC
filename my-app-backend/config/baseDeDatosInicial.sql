CREATE DATABASE IF NOT EXISTS products_db;

USE products_db;

CREATE TABLE products (
    id INT PRIMARY KEY AUTO_INCREMENT,
    color VARCHAR(255) NOT NULL,
    image VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    brand VARCHAR(255) NOT NULL,
    product VARCHAR(255) NOT NULL,
    details VARCHAR(255) NOT NULL
);