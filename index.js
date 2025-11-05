import axios from "axios";
import express from "express"

const app = express();

app.get('/', async (req, res) => {
  
    const response = await axios.get('https://gogo.mn/cache/news-shinemedee?size=15')

    
    res.send(response.data)
  
})

app.listen(4000,() => {
    console.log("Server is running!")
})