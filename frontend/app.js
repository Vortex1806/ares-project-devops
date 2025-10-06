const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
const URL = process.env.BACKEND_URL || 'http://localhost:8000/api';

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'views')));

app.get('/', async (req, res) => {
    try {
        const response = await fetch(URL);
        const data = await response.json();

        console.log('Fetched data:', data);

        res.render('index', { names: data.message }); 
    } catch (error) {
        console.error('Error fetching data:', error);
        res.status(500).send('Error fetching data');
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
