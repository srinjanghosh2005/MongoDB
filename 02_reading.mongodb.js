use("ecommerce");

// find key or key-value pair
db.products.find({"name": "Wireless Mouse"})
db.products.find({ category: "Electronics" })

db.products.find({ price: { $gt: 1000 } })

db.products.find({ price: { $gte: 1000, $lte: 50000 } })

// OR operation
db.products.find({ $or: [{ category: "Electronics" }, { stock: { $lt: 50 } }] })

// Projection(for specific field data)
db.products.find({}, { name: 1, price: 1, _id: 0 })

// Sorting and Limiting(pagination)
db.products.find().sort({ price: -1 }).skip(0).limit(1)