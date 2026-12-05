const express = require('express');
const os = require('os');
const app = express();

app.get('/', (req, res) => {
    res.send(`Cloud Instance ID Processing Request: [${os.hostname()}]\n`);
});

app.listen(3000, () => console.log('Instance Active'));