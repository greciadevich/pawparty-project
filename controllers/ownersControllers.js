const connection = require("../config/db");
const bcrypt = require("bcrypt");

class ownersControllers {

  renderRegister = (req, res) => {
    res.render("register");
  };


  renderLogin = (req, res) => {
    res.render("login");
  };

  register = (req, res) => {
    const { owner_name, owner_lastname, email, password, owner_description, owner_phone } = req.body;
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{9,}$/;
    if (!owner_name || !owner_lastname || !email || !password || !owner_description || !owner_phone) {
      res.render("register", { message: "All fields are required" });
    } else {
      if (!req.file) {
        res.render("register", { message: "You need to upload a picture." });
      }
      const { filename } = req.file;
      let sql =
        "INSERT INTO owner (owner_name, owner_lastname, email, password, owner_description, owner_phone, owner_img) VALUES (?,?,?,?,?,?,?)";
      bcrypt.hash(password.trim(), 10, (errHash, hash) => {
        if (errHash) {
          throw errHash;
        } else {
          let values = [owner_name.trim(), owner_lastname.trim(), email.trim(), hash, owner_description.trim(), owner_phone.trim(), filename];
          connection.query(sql, values, (err, result) => {
            if (err) {
              console.log(err);
              if (err.errno == 1062) {
                res.render("register", { message: "Duplicated Email" });
              } else {
                throw err;
              }
            } else {
              res.render('confirmRegister')
            }
          });
        }
      });
    }
  };


  login = (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      res.render('login', { message: "Please complete both field." })
    } else {
      let sql = 'SELECT * FROM owner WHERE email=?';
      connection.query(sql, [email], (errQuery, result) => {
        if (errQuery) {
          throw errQuery;
        } else {
          if (result.length == 0) {
            res.render('login', { message: "The email address is not valid." })
          } else {
            let hash = result[0].password;
            bcrypt.compare(password, hash, (errCompare, resultCompare) => {
              if (errCompare) {
                throw errCompare;
              } else {
                if (resultCompare) {
                  res.render('index');
                } else {
                  res.render("login", { message: "The password you entered is incorrect." })
                };
              }
            });
          }
        }
      })
    }
  }


  allOwners = (req, res) => {
    let sql = 'SELECT * FROM owner'

    connection.query(sql, (err, result) => {
      if (err) {
        throw err
      } else {
        res.render('allOwners', { result })
      }
    })
  }



  oneOwner = (req, res) => {
    const { id } = req.params;
    let sqlOwner = 'SELECT * FROM owner WHERE owner_id = ?'
    let sqlPets = 'SELECT * FROM pet WHERE owner_id = ? AND pet_is_deleted = 0'

    connection.query(sqlOwner, [id], (errOwner, resultOwner) => {
      if (errOwner) {
        throw errOwner;
      } else {
        connection.query(sqlPets, [id], (errPets, resultPets) => {
          if (errPets) {
            throw errPets
          } else {
            res.render('oneOwner', { result: resultOwner[0], pets: resultPets })
          }
        })
      }
    })
  }

}

module.exports = new ownersControllers();
