import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const uri =
      "mongodb://user_43yrpa68j:p43yrpa68j@bytexldb.com:5050/db_43yrpa68j";

    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(" MongoDB connected");
  } catch (err) {
    console.error(" MongoDB connection error:", err.message);
    process.exit(1);
  }
};

export default connectDb;
