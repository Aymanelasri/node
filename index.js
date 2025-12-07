const express=require("express");

const mongoose=require("mongoose");

mongoose.connect("mongodb+srv://aymanelasri:Aymanelasri1234@firstmongo.ak7921w.mongodb.net/?appName=firstMongo")
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});
const Article = require("./models/Article");

const app = express();
app.use(express.json());

app.listen(3000, () => {
    console.log('Server started on port 3000');
});
app.get('/', (req, res) => {
    console.log(req.body);
    console.log(req.query);
    res.send(`hello ${req.body.name}, age ${Number(req.query.age)}`);
});
app.get('/home/:id1/:id2', (req, res) => {
    const num1 = req.params.id1;
    const num2 = req.params.id2;
    const sum = parseInt(num1) + parseInt(num2);
    res.send(`The sum of ${num1} and ${num2} is ${sum}`);
   
})
app.post('/articles', async (req, res) => {

    const newArticle = new Article({

        title: "yousefn",
        content: "yeydyn",
        numbers: 41
    });
    await newArticle.save();
    res.send("article saved");
});

app.get('/articles', async (req, res) => {
    const articles = await Article.find();
    res.json(articles);
});
app.get('/articles/:id', async (req, res) => {
    const id = req.params.id;
    
    const article = await Article.findById(id);
    res.json(article);
    
})
app.delete('/articles/:id', async (req, res) => {
    const id = req.params.id;

    const article = await Article.findByIdAndDelete(id);
    res.json(article);
    
})

app.get('/showArticles', async (req, res) => {
    const articles = await Article.find();
    res.render('allArticles.ejs', { Allarticles: articles });
});