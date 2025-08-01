import express from 'express'
import cors from 'cors'
import "dotenv/config"
import connectDB from './config/db.js';
import adminRoutes from './routes/adminRoutes.js'
import agentRoutes from './routes/agentRoutes.js'

const app = express();
const PORT = process.env.PORT || 5000

await connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.get('/', (req, res)=> {
   res.send("api working");
})

app.use('/api/admin', adminRoutes);
app.use('/api/agent', agentRoutes);

app.listen(PORT, (err) => {
   if(err) return console.log(err.message);
   console.log(`Server is running at PORT: ${PORT}`)
} )