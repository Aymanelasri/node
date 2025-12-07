const mongoose = require("mongoose");
const articleSchema = new mongoose.Schema({
    title: String,
    content: String,
    numbers: Number
});
const Article = mongoose.model("Article", articleSchema);
module.exports = Article;