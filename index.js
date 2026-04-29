const express = require('express');
const app = express();
app.get('/', (req, res) => res.json({message:'fastify-server running',version:'1.0.0'}));
app.listen(3000, () => console.log('fastify-server listening'));
module.exports = app;
