// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreCancionModelo".   
const db = require("../model");
const Spotify = db.spotify;
const Op = db.Sequelize.Op;

// Create and Save a new cancion
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el nombreCancion, de lo contrario returna error
    if (!req.body.nombreCancion) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a cancion, definiendo una variable con la estructura del reques para luego solo ser enviada como parametro mas adelante. 
    const Spotifyob = {
        carnet: req.body.carnet,
        nombreCancion: req.body.nombreCancion,
        descripcion: req.body.descripcion,
        artista: req.body.artista, 
        duracion: req.body.duracion,
        extencion: req.body.extencion,
        album: req.body.album,
        // utilizando ? nos ayuda a indicar que el paramatro puede ser opcional dado que si no viene, le podemos asignar un valor default
        amolansamiento: req.body.amolansamiento
    };

    // Save a new cancion into the database
    Spotify.create(Spotifyob)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the cancion."
            });
        });
};

// Retrieve all cancion from the database.
exports.findAll = (req, res) => {
    const nombreCancion = req.query.nombreCancion;
    var condition = nombreCancion ? { nombreCancion: { [Op.iLike]: `%${nombreCancion}%` } } : null;

    Spotify.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving cancion."
            });
        });
};

// Find a single Tutorial with an id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Spotify.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Spotify with id=" + id
            });
        });
};

// Update a Tutorial by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Spotify.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Spotify was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update cancion with id=${id}. Maybe cancion was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating cancion with id=" + id
            });
        });
};

// Delete a cancion with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos 
    Spotify.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "cancion was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete cancion with id=${id}. El Spotify no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Tutorial with id=" + id
            });
        });
};

// Delete all cancions from the database.
exports.deleteAll = (req, res) => {
    Spotify.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} cancion were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all cancion."
            });
        });
};

// find all active cancion, basado en el atributo status vamos a buscar que solo los Spotifys activos
exports.findAllStatus = (req, res) => {
    Spotify.findAll({ where: { status: true } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving cancion."
            });
        }); 
};