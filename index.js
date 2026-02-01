const express = require("express");
const app = express();
const port = 8000;
const path = require("path");
const { v4: uuid4 } = require("uuid");
//uuidv4();  // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'
const methodOverride = require("method-override");




app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride("_method"));
let posts = [
    {
        id: uuid4(),
        username: "Anchalsingh",
        content: "I am content creator",
        image:"2.jpg",
    },
    {
        id: uuid4(),
        username: "Anchalsingh",
        content: "I am content creator",
        image:"1.jpg",
    },
]

app.get("/posts", (req,res) =>{
    res.render("index.ejs", {posts});
});

app.get("/posts/new", (req, res) =>{
    res.render("new.ejs");
});

app.post("/posts", (req, res) =>{
    let { username, content,image } = req.body;
    let id = uuid4();
    posts.push({ id, username,content,image});
    //res.send("post requests working");
    res.redirect("/posts");
});
app.get("/posts/:id", (req, res) =>{
    let { id } = req.params;
   // console.log(id);
   let post = posts.find((p) => id === p.id);
   res.render("show.ejs", { post });
});


app.patch("/posts/:id", (req, res) =>{
     let { id } = req.params;
     let newContent = req.body.content;
     let post = posts.find((p) => id === p.id);
     post.content = newContent;
     console.log(post);
    res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) =>{
    let { id } = req.params; 
     let post = posts.find((p) => id === p.id);
     res.render("edit.ejs", {post});
});

app.delete("/posts/:id", (req, res) =>{
    let { id } = req.params; 
      posts = posts.filter((p) => id !== p.id);
     res.redirect("/posts");
});





app.listen(port, () =>{
    console.log("listening to port : 8000");
});