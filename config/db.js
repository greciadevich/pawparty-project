const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'pawparty'
});

connection.connect(function(err){
    if(err){
        console.error('error conectando con la bd' + err.stack);    
    }else{
        console.log('Conexión con db ok');   
    }
})

module.exports=connection;



