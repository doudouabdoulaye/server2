const {log} = require('console');
const fs = require('fs');


fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then(response => response.json())
    .then((json) => {
        const containt = JSON.stringify(json);
        fs.mkdir('log', (err) => {
            if (err) {
                console.log('Error creating directory:', err);
            } 
            else {
                        fs.writeFile('./log/log.txt', `${containt}`, () => {
                                console.log('File written successfully');
                            }
                );
            }
        });
    })
