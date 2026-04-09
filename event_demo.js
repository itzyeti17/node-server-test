const EvenEmitter = require('events');

class MyEmitter extends EvenEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('event', () => {
  console.log('an event occurred!');
}); 

myEmitter.emit('event');