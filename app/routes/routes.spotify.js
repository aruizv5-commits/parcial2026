module.exports = app => {
    const spotify = require("../controller/controller.spotify.js");
    var router = require("express").Router();
    // Create a new Client
    router.post("/create/", spotify.create);
    // Retrieve all Client
    router.get("/", spotify.findAll);
    // Retrieve all published Client
    router.get("/status", spotify.findAllStatus);
    // Retrieve a single Client with id
    router.get("/:id", spotify.findOne);
    // Update a Client with id
    router.put("/update/:id", spotify.update);
    // Delete a Client with id
    router.delete("/delete/:id", spotify.delete);
    // Delete all Cliente
    router.delete("/delete/", spotify.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use("/api/spotify", router);
};