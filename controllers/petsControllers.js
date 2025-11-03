const connection = require("../config/db");
const bcrypt = require("bcrypt");

class petsController {


  renderAddPet = (req, res) => {
    let sql = "SELECT owner_id, owner_name, owner_lastname FROM owner";
    let values = [];  // no placeholders in this query, so an empty array

    connection.query(sql, values, (err, result) => {
      if (err) {
        console.error("DB error fetching owners:", err);
        return res.status(500).send("Database error");
      }
      res.render("addPet", { owners: result });
    });
  };

  addPet = (req, res) => {
    const { owner_id, pet_name, pet_description, pet_type, pet_adoption_year } = req.body;

    if (!owner_id || !pet_name || !pet_description || !pet_type || !pet_adoption_year) {
      res.render("addpet", { message: "All fields are required" });
    } else {
      let sql = "INSERT INTO pet (owner_id, pet_name, pet_description, pet_type, pet_adoption_year) VALUES (?,?,?,?,?)";
      let values = [owner_id.trim(), pet_name.trim(), pet_description.trim(), pet_type.trim(), pet_adoption_year.trim()];
      if (req.file) {
        const { filename } = req.file;
        sql = "INSERT INTO pet (owner_id, pet_name, pet_description, pet_type, pet_adoption_year, pet_img) VALUES (?,?,?,?,?,?)";
        values = [owner_id.trim(), pet_name.trim(), pet_description.trim(), pet_type.trim(), pet_adoption_year.trim(), filename];
      }

      connection.query(sql, values, (err, result) => {
        if (err) {
          console.log(err);
          throw err;
        } else {
          res.render('petAdded')
        }
      });
    }
  };

  deletePet = (req, res) => {
    const { pet_id } = req.params;
    let sql = 'DELETE FROM pet WHERE pet_id = ?'
    connection.query(sql, [pet_id], (err, result) => {
      if (err) {
        throw err
      } else {
        res.render('petDeleted')
      }
    })
  };

  renderEditPet = (req, res) => {
    const { pet_id } = req.params;
    let sql = 'SELECT * FROM pet WHERE pet_id = ?'
    connection.query(sql, [pet_id], (err, result) => {
      if (err) {
        throw err;
      } else {
        res.render('formEditPet', { result: result[0] })
      }
    })
  };

  editPet = (req, res) => {
    const { pet_id } = req.params;
    const { owner_id, pet_name, pet_description, pet_type, pet_adoption_year } = req.body;

    if (!owner_id || !pet_name || !pet_description || !pet_type || !pet_adoption_year) {
      res.render("formEditPet", { message: "All fields are required" });
    } else {
      let sql = 'UPDATE pet SET owner_id=?, pet_name=?, pet_description=?, pet_type=?, pet_adoption_year=? WHERE pet_id = ?';
      let values = [owner_id, pet_name, pet_description, pet_type, pet_adoption_year, pet_id];
      if (req.file) {
        sql = "UPDATE pet SET owner_id=?, pet_name=?, pet_description=?, pet_type=?, pet_adoption_year=?, pet_img=? WHERE pet_id = ?";
        values = [owner_id.trim(), pet_name.trim(), pet_description.trim(), pet_type.trim(), pet_adoption_year.trim(), req.file.filename, pet_id];
      }

      connection.query(sql, values, (err, result) => {
        if (err) {
          console.log(err);
          throw err;
        } else {
          res.render('petEdited')
        }
      });
    }
  };

}

module.exports = new petsController();