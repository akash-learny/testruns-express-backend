import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser'
import assetsRoutes from './routes/assets.js'
import instituteRoutes from './routes/institute.js'
import procedureRoutes from './routes/procedure.js'

const app = express();

app.use(express.json());
app.use(cors());

const PORT = 5000;

const MONGO_URI = "mongodb+srv://Saraswathidevi:Sar1410@cluster0.vykj5vm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
mongoose.connect(MONGO_URI)
.then(() => {
  console.log('Connected to MongoDB');
}).catch((error) => {
  console.error('MongoDB connection error:', error);
});

app.use(bodyParser.json());
app.use('/assets', assetsRoutes);
app.use('/institute', instituteRoutes);
app.use('/procedure', procedureRoutes);

app.get('/', (req, res) => {
    console.log('[GET ROUTE]');
    res.send('HELLO FROM HOMEPAGE');
})

app.listen(PORT, () => console.log(`Server running on port: http://localhost:${PORT}`));
