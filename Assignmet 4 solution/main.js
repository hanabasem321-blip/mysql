//====================> PART THREE <=====================
// PART 1 FROM PART 3
// const express = require("express");
// const mysql = require("mysql2");

// const app = express();
// app.use(express.json());

// const db = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "",
//     database: "StoreDB"
// });

// db.connect((err) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log("MySQL Connected");
//     }
// });

// // GET Products
// app.get("/products", (req, res) => {
//     db.query("SELECT * FROM Products", (err, result) => {
//         if (err) {
//             res.send(err);
//         } else {
//             res.json(result);
//         }
//     });
// });

// // POST Product
// app.post("/products", (req, res) => {
//     const { ProductName, Price, StockQuantity, SupplierID } = req.body;

//     db.query(
//         "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
//         [ProductName, Price, StockQuantity, SupplierID],
//         (err, result) => {
//             if (err) {
//                 res.send(err);
//             } else {
//                 res.send("Product Added Successfully");
//             }
//         }
//     );
// });

// // PUT Product
// app.put("/products/:id", (req, res) => {
//     const id = req.params.id;
//     const { ProductName, Price, StockQuantity, SupplierID } = req.body;

//     db.query(
//         "UPDATE Products SET ProductName=?, Price=?, StockQuantity=?, SupplierID=? WHERE ProductID=?",
//         [ProductName, Price, StockQuantity, SupplierID, id],
//         (err, result) => {
//             if (err) {
//                 res.send(err);
//             } else {
//                 res.send("Product Updated Successfully");
//             }
//         }
//     );
// });

// // DELETE Product
// app.delete("/products/:id", (req, res) => {
//     const id = req.params.id;

//     db.query(
//         "DELETE FROM Products WHERE ProductID=?",
//         [id],
//         (err, result) => {
//             if (err) {
//                 res.send(err);
//             } else {
//                 res.send("Product Deleted Successfully");
//             }
//         }
//     );
// });

// app.listen(3000, () => {
//     console.log("Server is running on port 3000");
// });
//=============================================================================================================================
//PART 2 FROM PART 3
//QUESTION 1
// const mysql = require("mysql2/promise");

// async function connectDB() {

//     const connection = await mysql.createConnection({
//         host: "localhost",
//         user: "root",
//         password: ""
//     });

//     await connection.query("CREATE DATABASE IF NOT EXISTS StoreDB");

//     await connection.end();

//     const db = mysql.createPool({
//         host: "localhost",
//         user: "root",
//         password: "",
//         database: "StoreDB",
//         waitForConnections: true,
//         connectionLimit: 10
//     });

//     await db.query(`
//         CREATE TABLE IF NOT EXISTS Suppliers (
//             SupplierID INT PRIMARY KEY AUTO_INCREMENT,
//             SupplierName VARCHAR(100),
//             ContactNumber VARCHAR(15)
//         )
//     `);

//     await db.query(`
//         CREATE TABLE IF NOT EXISTS Products (
//             ProductID INT PRIMARY KEY AUTO_INCREMENT,
//             ProductName VARCHAR(100),
//             Price DECIMAL(10,2),
//             StockQuantity INT,
//             SupplierID INT,
//             FOREIGN KEY (SupplierID)
//             REFERENCES Suppliers(SupplierID)
//         )
//     `);

//     await db.query(`
//         CREATE TABLE IF NOT EXISTS Sales (
//             SaleID INT PRIMARY KEY AUTO_INCREMENT,
//             ProductID INT,
//             QuantitySold INT,
//             SaleDate DATE,
//             FOREIGN KEY (ProductID)
//             REFERENCES Products(ProductID)
//         )
//     `);

//     console.log("Database and Tables Created Successfully");

//     return db;
// }

// connectDB();
//===================================================================================================================
//QUESTION 2
// const express = require("express");
// const app = express();

// app.use(express.json());

// // 1. CREATE PRODUCT
// app.post("/products", async (req, res) => {
//     const { ProductName, Price, StockQuantity, SupplierID } = req.body;

//     const [result] = await db.query(
//         "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
//         [ProductName, Price, StockQuantity, SupplierID]
//     );

//     res.send("Product Added Successfully");
// });

// // 2. GET ALL PRODUCTS
// app.get("/products", async (req, res) => {

//     const [result] = await db.query(
//         "SELECT * FROM Products"
//     );

//     res.json(result);
// });

// // 3. GET PRODUCT BY ID
// app.get("/products/:id", async (req, res) => {

//     const id = req.params.id;

//     const [result] = await db.query(
//         "SELECT * FROM Products WHERE ProductID = ?",
//         [id]
//     );

//     res.json(result);
// });

// // 4. UPDATE PRODUCT
// app.put("/products/:id", async (req, res) => {

//     const id = req.params.id;

//     const { ProductName, Price, StockQuantity, SupplierID } = req.body;

//     await db.query(
//         "UPDATE Products SET ProductName = ?, Price = ?, StockQuantity = ?, SupplierID = ? WHERE ProductID = ?",
//         [ProductName, Price, StockQuantity, SupplierID, id]
//     );

//     res.send("Product Updated Successfully");
// });

// // 5. DELETE PRODUCT
// app.delete("/products/:id", async (req, res) => {

//     const id = req.params.id;

//     await db.query(
//         "DELETE FROM Products WHERE ProductID = ?",
//         [id]
//     );

//     res.send("Product Deleted Successfully");
// });

// app.listen(3000, () => {
//     console.log("Server is running on port 3000");
// });
//=============================================================================================================
//QUESTION 3
// const express = require("express");
// const app = express();

// app.use(express.json());
 //Create a supplier
// app.post("/suppliers", async (req, res) => {
//     const { SupplierName, ContactNumber } = req.body;

//     await db.query(
//         "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
//         [SupplierName, ContactNumber]
//     );

//     res.send("Supplier added successfully");
// });


// // Retrieve all suppliers
// app.get("/suppliers", async (req, res) => {
//     const [suppliers] = await db.query("SELECT * FROM Suppliers");

//     res.json(suppliers);
// });


// // Update supplier information
// app.put("/suppliers/:id", async (req, res) => {
//     const id = req.params.id;
//     const { SupplierName, ContactNumber } = req.body;

//     await db.query(
//         "UPDATE Suppliers SET SupplierName = ?, ContactNumber = ? WHERE SupplierID = ?",
//         [SupplierName, ContactNumber, id]
//     );

//     res.send("Supplier updated successfully");
// });


// // Delete a supplier
// app.delete("/suppliers/:id", async (req, res) => {
//     const id = req.params.id;

//     await db.query(
//         "DELETE FROM Suppliers WHERE SupplierID = ?",
//         [id]
//     );

//     res.send("Supplier deleted successfully");
// });
//=================================================================================================
//QUESTION 4
// const express = require("express");
// const app = express();

// app.use(express.json());

//  // Record a sale
// app.post("/sales", async (req, res) => {
//     const { ProductID, QuantitySold, SaleDate } = req.body;

//     await db.query(
//         "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
//         [ProductID, QuantitySold, SaleDate]
//     );

//     res.send("Sale recorded successfully");
// });


// // Retrieve all sales
// app.get("/sales", async (req, res) => {
//     const [sales] = await db.query("SELECT * FROM Sales");

//     res.json(sales);
// });


// // Retrieve sales for a specific product
// app.get("/sales/product/:id", async (req, res) => {
//     const id = req.params.id;

//     const [sales] = await db.query(
//         "SELECT * FROM Sales WHERE ProductID = ?",
//         [id]
//     );

//     res.json(sales);
// });
//====================================================================================================
//QUESTION 5
// const express = require("express");
// const app = express();

// app.use(express.json());

 // Add Category column
// app.post("/products/add-category", async (req, res) => {
//     await db.query(
//         "ALTER TABLE Products ADD COLUMN Category VARCHAR(100)"
//     );

//     res.send("Category added successfully");
// });


// // Remove Category column
// app.delete("/products/remove-category", async (req, res) => {
//     await db.query(
//         "ALTER TABLE Products DROP COLUMN Category"
//     );

//     res.send("Category removed successfully");
// });


// // Change ContactNumber to VARCHAR(15)
// app.put("/suppliers/change-contact-number", async (req, res) => {
//     await db.query(
//         "ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)"
//     );

//     res.send("ContactNumber changed successfully");
// });


// // Add NOT NULL constraint to ProductName
// app.put("/products/required-name", async (req, res) => {
//     await db.query(
//         "ALTER TABLE Products MODIFY ProductName VARCHAR(100) NOT NULL"
//     );

//     res.send("ProductName changed successfully");
// });
//==========================================================================================================
//QUESTION 6
// const express = require("express");
// const app = express();

// app.use(express.json());

// app.post("/insert-data", async (req, res) => {

//     // Add supplier
//     const [supplier] = await db.query(
//         "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
//         ["FreshFoods", "01001234567"]
//     );

//     const supplierID = supplier.insertId;

//     // Add Milk
//     const [milk] = await db.query(
//         "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
//         ["Milk", 15.00, 50, supplierID]
//     );

//     // Add Bread
//     await db.query(
//         "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
//         ["Bread", 10.00, 30, supplierID]
//     );

//     // Add Eggs
//     await db.query(
//         "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
//         ["Eggs", 20.00, 40, supplierID]
//     );

//     // Add sale for Milk
//     await db.query(
//         "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
//         [milk.insertId, 2, "2025-05-20"]
//     );

//     res.send("Data inserted successfully");
// });
//========================================================================================================
//QUESTION 7
// const express = require("express");
// const app = express();

// app.use(express.json());

// app.put("/products/update-bread-price", async (req, res) => {

//     await db.query(
//         "UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'"
//     );

//     res.send("Bread price updated successfully");
// });
//======================================================================================================
//QUESTION 8
// const express = require("express");
// const app = express();

// app.use(express.json());

// app.delete("/products/delete-eggs", async (req, res) => {

//     await db.query(
//         "DELETE FROM Products WHERE ProductName = 'Eggs'"
//     );

//     res.send("Eggs deleted successfully");
// });
//=======================================================================================================
//QUESTION 9
// const express = require("express");
// const app = express();

// app.use(express.json());

// app.get("/reports/total-sales", async (req, res) => {

//     const [sales] = await db.query(`
//         SELECT Products.ProductName,
//                SUM(Sales.QuantitySold) AS TotalQuantitySold
//         FROM Products
//         LEFT JOIN Sales
//         ON Products.ProductID = Sales.ProductID
//         GROUP BY Products.ProductID, Products.ProductName
//     `);

//     res.json(sales);
// });

//================================================================================================
//QUESTION 10
// const express = require("express");
// const app = express();

// app.use(express.json());

// app.get("/reports/highest-stock", async (req, res) => {

//     const [product] = await db.query(
//         "SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1"
//     );

//     res.json(product);
// });
//================================================================================================
//QUESTION 11
// const express = require("express");
// const app = express();

// app.use(express.json());

// app.get("/reports/suppliers-start-with-f", async (req, res) => {

//     const [suppliers] = await db.query(
//         "SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'"
//     );

//     res.json(suppliers);
// });
//==========================================================================================
//QUESTION 12
// const express = require("express");
// const app = express();

// app.use(express.json());

// app.get("/reports/unsold-products", async (req, res) => {

//     const [products] = await db.query(
//         `SELECT * FROM Products
//          WHERE ProductID NOT IN (
//              SELECT ProductID FROM Sales
//          )`
//     );

//     res.json(products);
// });
//======================================================================================================================================
//QUESTION 13
// const express = require("express");
// const app = express();

// app.use(express.json());

// app.get("/reports/all-sales-details", async (req, res) => {

//     const [sales] = await db.query(`
//         SELECT Products.ProductName,
//                Sales.QuantitySold,
//                Sales.SaleDate
//         FROM Sales
//         JOIN Products
//         ON Sales.ProductID = Products.ProductID
//     `);

//     res.json(sales);
// });

//==========================================================================================