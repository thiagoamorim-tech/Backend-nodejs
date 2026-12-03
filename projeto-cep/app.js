const express = require('express');
const cors = require('cors');
const router = require('./router');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use('/api', router);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
