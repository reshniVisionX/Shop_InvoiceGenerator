const Product = require('../Models/Product');


exports.getProducts = async (req, res) => {
    try {
        // Fetch products
        const products = await Product.find();

        // Log DB and collection name
        console.log(`Data fetched from Database: ${Product.db.name}, Collection: ${Product.collection.name}`);

        res.json(products);
    } catch (err) {
        console.error("Error fetching products from DB:", err.message, err.stack); 
        res.status(500).json({ error: "Database fetch failed", details: err.message });
    }
};

const generateNextPid = async () => {
  const lastProduct = await Product.findOne().sort({ pid: -1 }).exec();

  if (!lastProduct) {
    return "P001"; // First product
  }

  // Extract number part from pid (e.g., "P012" → 12)
  const lastNumber = parseInt(lastProduct.pid.substring(1));

  // Increment
  const nextNumber = lastNumber + 1;

  // Format with leading zeros (3 digits)
  return "P" + nextNumber.toString().padStart(3, "0");
};

// POST create product
exports.postProducts = async (req, res) => {
  try {
    const { P_name, price } = req.body;

    const pid = await generateNextPid();

    const newProduct = new Product({
      pid,
      P_name,
      price,
    });

    await newProduct.save();
    res.status(201).json({ message: `Product ${pid} created successfully!` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
