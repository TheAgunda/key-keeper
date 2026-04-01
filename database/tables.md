CREATE TABLE platform_passwords (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
	notes TEXT,
    platform_name VARCHAR(150) NOT NULL,
    website_url VARCHAR(255),
    username VARCHAR(150),
    encrypted_password TEXT,
    category VARCHAR(100),
    is_favorite BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);