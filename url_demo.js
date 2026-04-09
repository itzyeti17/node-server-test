const url = require('url'); 

const myURL = new URL('https://mywebsite.com/hello.html?id=100&status=active');

console.log(myURL.href);

console.log(myURL.toString());

console.log(myURL.host);

console.log(myURL.hostname);

console.log(myURL.pathname);

console.log(myURL.search);

console.log(myURL.searchParams);

myURL.searchParams.append('abc', '123');