const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.json([
        {
            id: 1,
            name: "Arthur Rodrigues",
            birth: "08/03/2006"
        },
        {
            id: 2,
            name: "Maria Silva",
            birth: "15/07/1990"
        },
        {
            id: 3,
            name: "João Pereira",
            birth: "22/11/1985"
        }
    ])
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})
