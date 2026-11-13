import Express from "express";

const app = Express();

//MIDDLEWARES
app.use(Express.json());
app.use(Express.urlencoded({ extended: true }));

//ROUTRES
app.use("api/v1", )

//server connection

const PORT = Number(process.env.PORT) || 4000;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
