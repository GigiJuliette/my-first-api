import express from 'express';
import cors from 'cors';

const app = express()
app.use(cors({ origin: ["http://localhost:5173"] }));

const port = 3310;

app.listen(port, ()=>{
  console.log(`hello i'm listening on port ${port}`)
})

const sampleEmployee = {
 
};

const result = [
  {
    name: {
    first: "Charlie",
    last: "Thompson",
  },
  email: "charlie.thompson@example.com",
  picture: {
    medium: "https://randomuser.me/api/portraits/med/men/40.jpg",
  },
  }
]
app.get('/api/employees',(req, res)=>{
  res.json(result[0])
})