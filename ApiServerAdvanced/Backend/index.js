import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const app = express();
const PORT = 8001;

app.use(cors({origin:'http://localhost:5500', credentials:true}));
app.use(cookieParser());
app.use(express.json());

app.post('/data',(req,res)=>{
    const {data} = req.body;
    const newData = data+'newData';
    res.setHeader('X-Author','Anirudh');
    res.cookie('token','1234klbhj234',{httpOnly:true, sameSite:'None', secure:true});//though secure should be false but modern browsers need it to be true to work efficiently
    res.status(200).json({"message":"Server's data API endpoint is working", newData});
})

app.get('/valid', (req,res)=>{
    const ttoken = req.cookies.token;
    res.status(200).json({"message":"Server's valid API endpoint is working", token:ttoken});
})

app.listen(PORT, ()=>{
    console.log(`Server is serving at port ${PORT}`);
})