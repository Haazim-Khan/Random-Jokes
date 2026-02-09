import express from 'express';
import axios from 'axios';

const app = express();
const port = 3000;

let flag = false;
let setup;
let delivery;

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.get('/', (req, res)=>{
    if(!flag){
        res.render('index', {flag: false});
    }
    else{
        res.render('index' , {setup: setup, delivery: delivery, flag: true});
    }
})

app.get('/joke', async (req, res)=>{
    try{
        flag = true;
        const joke = await axios.get('https://v2.jokeapi.dev/joke/Any');
        setup = joke.data.setup;
        delivery = joke.data.delivery;
        res.redirect('/');
    }
    catch(err){
        console.error('Error Occured While Getting A Joke...', err);
        res.redirect('/');
    }
});

app.listen(port, ()=>{
    console.log('Server Is Running...');
})