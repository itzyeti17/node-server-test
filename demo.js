const fs = require('fs');
const path = require('path');

// fs.mkdir(path.join(__dirname, '/test'), {}, err => {
//     if (err) throw err;
//     console.log('Directory created');
// });


fs.writeFile(path.join(__dirname, '/test', 'hello.txt'), 'Hellow world', err => {
    if (err) throw err;
    console.log('File created');
});

fs.appendFile(path.join(__dirname, '/test', 'hello.txt'), '  love nodejs', err => {
    if (err) throw err;
    console.log('File updated');
});


fs.readFile(path.join(__dirname, '/test', 'hello.txt'), 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});