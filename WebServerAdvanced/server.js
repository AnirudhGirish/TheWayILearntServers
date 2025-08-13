import express from "express";
import path from 'path';
import {fileURLToPath} from 'url';

const app = express();
const PORT = 8000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname,'public')));

app.get('/',(req,res)=>{
    return res.status(200).sendFile(path.join(__dirname,'public','index.html'));
})

app.get('/about',(req,res)=>{
    return res.status(200).sendFile(path.join(__dirname,'public','about.html'));
})

app.use((req, res) => {
    return res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});  

app.listen(PORT, ()=>{
    console.log(`Server up and serving at ${PORT}`);
});