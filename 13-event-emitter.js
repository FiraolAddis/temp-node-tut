const eventEmmiter = require('events');
const costemEmmiter = new eventEmmiter();

costemEmmiter.on('response',(name,id)=>{
  console.log(`Here is our req ${name} ${id}`)})

costemEmmiter.emit('response','john','32')