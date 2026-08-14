
module.exports = (sequelize, Sequelize) => {

    const Musica = sequelize.define("musica", {
        carnet: {
            type: Sequelize.STRING
        },
        nombreCancion: {
            type: Sequelize.STRING
        },
        descripcion: {
            type: Sequelize.STRING
        },
        artista: {
            type: Sequelize.STRING
        },
        duracion: {
            type: Sequelize.INTEGER
        },
        
        extencion: {
            type: Sequelize.STRING
        },
        album:{
            type: Sequelize.STRING
        },
        amolansamiento: {
            type: Sequelize.DATE
        }
    });
    return Musica;
};