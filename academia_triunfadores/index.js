const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use('/css', express.static(__dirname + '/css'));
app.use('/img', express.static(__dirname + '/img'));
app.use('/galeria', express.static(__dirname + '/galeria'));
app.use('/js', express.static(__dirname + '/js'));
app.use(express.static(__dirname));

let conexion = mysql.createConnection({
    /*
    host: "localhost",
    database: "academia",
    user: "root",
    password: ""
    */

    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    database: process.env.MYSQLDATABASE,
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD
});

// Crea la tabla 'datos' automáticamente en Railway si aún no existe
const crearTabla = `
CREATE TABLE IF NOT EXISTS datos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombres VARCHAR(150) NOT NULL,
    direccion VARCHAR(200) NOT NULL,
    correo VARCHAR(150) NOT NULL,
    comentarios TEXT NOT NULL
)`;
conexion.query(crearTabla, function (err) {
    if (err) {
        console.error('Aviso al verificar tabla datos:', err.message);
    }
});

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', function (req, res) {
    res.sendFile(__dirname + '/index.html');
});

function guardarContacto(req, res) {
    const datos = req.body;
    console.log(datos);
    let nombres = datos.nombres || '';
    let direccion = datos.direccion || datos.celular || '';
    let correo = datos.correo || '';
    let comentarios = datos.comentarios || datos.mensaje || '';

    let registrar = 'INSERT INTO datos (nombres, direccion, correo, comentarios) VALUES (?, ?, ?, ?)';
    conexion.query(registrar, [nombres, direccion, correo, comentarios], function (error) {
        if (error) {
            console.error('Error al insertar en MySQL:', error);
            res.status(500).send(`
                <script>
                    alert("Problemas al enviar los datos: ${error.message}");
                    window.location.href="/contactos.html";
                </script>
            `);
        } else {
            res.send(`
                <script>
                    alert("Datos enviados correctamente");
                    window.location.href="/contactos.html";
                </script>
            `);
        }
    });
}

app.post('/validar', guardarContacto);
app.post('/envio.php', guardarContacto);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('Servidor creado en puerto ' + PORT);
});
