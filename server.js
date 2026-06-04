// call express and ratelim form ./ratelimiter
const express = require('express');
const ratelim = require('./check');

const app = express();

app.get('/',ratelim,(req,res)=>{
    res.json({message:"Welcome to Payotest"});

});

//listen on port 3000, sent there
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});
