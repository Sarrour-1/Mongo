// database.js
import mongoose from "mongoose";

mongoose.connect("mongodb://127.0.0.1:27017/bibliotheque")
  .then(() => console.log("Connexion MongoDB réussie"))
  .catch(err => console.error("Erreur connexion MongoDB", err));

export default mongoose;