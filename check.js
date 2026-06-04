const express=require('express');
const clients=new Map();
//logic for rate limit
//60*1000 ms = 1 min
function ratelim(lim=10,windowMs=60*1000){
    //store clients
    
    

    return(req,res,next)=>{
        const ip=req.ip;
        const now=Date.now();

        //check if client exists in map
        if(!clients.has(ip)){
            clients.set(ip,{
                count: 1,
                windowStart: now
            })
            return next();
        }
    }
    const client=clients.get(ip);
    //check if client is within window and if not, reset count and window start
    if(now-client.windowStart>windowMs){
        client.count=0;
        client.windowStart=now;
        return next;
    }
    //increase counter
    client.count++;

    //check if client has exceeded limit
    if(client.count>lim){
        return res.status(429).json({message:"Too many requests, please try again later."});
    }

    next();
}

//exporting to server.js
module.exports=ratelim;

