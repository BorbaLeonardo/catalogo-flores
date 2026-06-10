CREATE DATABASE IF NOT EXISTS catalogoflores;

USE catalogoflores;

CREATE TABLE IF NOT EXISTS flores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL
);

INSERT INTO flores (nome, categoria, descricao, preco) VALUES
('Rosa Vermelha', 'Rosas', 'Simboliza universalmente o amor, a paixão, o romance e a beleza.', 29.90),
('Tulipa Amarela', 'Tulipas', 'Simboliza felicidade, alegria, amizade e prosperidade.', 24.50),
('Girassol', 'Flores do Campo', 'Simboliza principalmente a felicidade, a vitalidade, a energia positiva e a luz.', 18.00);
