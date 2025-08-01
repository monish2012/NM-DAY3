const express = require('express');
const app = express();
const port = 3000;
app.use(express.static(__dirname)); 
app.use(express.json())
app.post('/submit', (req, res) => {
  console.log('feedback received:', req.body);
  res.sendstatus{200};
});

app.listen(port, () => {
    console.log{'server running at http://localhost:${port}'};
})