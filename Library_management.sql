CREATE DATABASE LibraryDB;

USE LibraryDB;

CREATE TABLE Books (
    book_id INT PRIMARY KEY AUTO_INCREMENT,
    book_name VARCHAR(100) NOT NULL,
    author VARCHAR(100),
    category VARCHAR(50),
    quantity INT NOT NULL
);

CREATE TABLE Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    user_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(15)
);

CREATE TABLE Transactions (
    transaction_id INT PRIMARY KEY AUTO_INCREMENT,
    book_id INT NOT NULL,
    user_id INT NOT NULL,
    issue_date DATE NOT NULL,
    return_date DATE,
    status VARCHAR(20) DEFAULT 'Issued',

    FOREIGN KEY (book_id)
    REFERENCES Books(book_id),

    FOREIGN KEY (user_id)
    REFERENCES Users(user_id)
);

INSERT INTO Books
(book_name, author, category, quantity)
VALUES
('Python Programming', 'John', 'Programming', 5),
('Web Development', 'David', 'Technology', 3),
('Database Systems', 'Korth', 'Database', 4),
('Java Programming', 'James', 'Programming', 2);

INSERT INTO Users
(user_name, email, phone)
VALUES
('Arun', 'arun@gmail.com', '9876543210'),
('Priya', 'priya@gmail.com', '9876543211'),
('Kumar', 'kumar@gmail.com', '9876543212');

SELECT * FROM Books;

SELECT * FROM Users;

START TRANSACTION;

UPDATE Books
SET quantity = quantity - 1
WHERE book_id = 1 AND quantity > 0;

INSERT INTO Transactions
(book_id, user_id, issue_date, status)
SELECT 1, 1, CURDATE(), 'Issued'
WHERE ROW_COUNT() = 1;

COMMIT;

START TRANSACTION;

UPDATE Transactions
SET status = 'Returned',
    return_date = CURDATE()
WHERE transaction_id = 1
AND status = 'Issued';

UPDATE Books
SET quantity = quantity + 1
WHERE book_id = 1;

COMMIT;

SELECT
    Transactions.transaction_id,
    Books.book_name,
    Users.user_name,
    Transactions.issue_date,
    Transactions.return_date,
    Transactions.status
FROM Transactions
JOIN Books
ON Transactions.book_id = Books.book_id
JOIN Users
ON Transactions.user_id = Users.user_id;

SELECT *
FROM Books
WHERE quantity > 0;

SELECT *
FROM Transactions
WHERE status = 'Issued';