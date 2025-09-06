const express = require("express");
const app = express();
const PORT = 8081;

app.listen(PORT, ()=>{
    console.log(`Servidor de pedido rodando na em http://localhost:${PORT}`);
});