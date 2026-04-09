const os = require('os');

// Get the platform
console.log('Platform:', os.platform()); 

console.log('CPU Architecture:', os.arch());

console.log('CPU Cores:', os.cpus().length); 

console.log('Free Memory:', os.freemem());  

console.log('Total Memory:', os.totalmem());

console.log('Home Directory:', os.homedir());

console.log('Uptime (seconds):', os.uptime());
