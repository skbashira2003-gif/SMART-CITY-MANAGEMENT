
CREATE DATABASE IF NOT EXISTS smart_city_db;

USE smart_city_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('citizen', 'admin') DEFAULT 'citizen',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    service_name VARCHAR(100) NOT NULL,
    description TEXT,
    status VARCHAR(30) DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(30) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_type VARCHAR(100) NOT NULL,
    payment_status VARCHAR(30) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

INSERT INTO services (service_name, description)
SELECT 'Water Supply', 'Water supply and maintenance services'
WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE service_name = 'Water Supply'
);

INSERT INTO services (service_name, description)
SELECT 'Electricity', 'Electricity maintenance services'
WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE service_name = 'Electricity'
);

INSERT INTO services (service_name, description)
SELECT 'Waste Management', 'Garbage collection and waste management'
WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE service_name = 'Waste Management'
);

INSERT INTO services (service_name, description)
SELECT 'Public Transport', 'Public transportation services'
WHERE NOT EXISTS (
    SELECT 1 FROM services WHERE service_name = 'Public Transport'
);
