const express = require("express");
const app = express();
const PORT = 80;

app.listen(PORT, ()=>{
    console.log(`Servidor de usuarios rodando em http://localhost:${PORT}`);
});