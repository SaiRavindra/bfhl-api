const express = require("express");
const app = express();

app.use(express.json());

// Your details
const FULL_NAME = "ByteeniSaiRavidra"; 
const DOB = "1812004";       
const EMAIL = "sairavindra.b2022@vitstudent.ac.in"; 
const ROLL = "22BCE3474";        


function alternatingCaps(str) {
  let result = "";
  let upper = true;
  for (let ch of str) {
    if (/[a-zA-Z]/.test(ch)) {
      result += upper ? ch.toUpperCase() : ch.toLowerCase();
      upper = !upper;
    }
  }
  return result;
}

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body.data || [];
    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;

    for (let item of data) {
      if (/^-?\d+$/.test(item)) { 
        let num = parseInt(item);
        if (num % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) { 
        alphabets.push(item.toUpperCase());
      } else { // special character
        special_characters.push(item);
      }
    }

    // concat string: reverse alphabets joined, alternating caps
    let concat_string = alternatingCaps(alphabets.join("").split("").reverse().join(""));

    res.status(200).json({
      is_success: true,
      user_id: `${FULL_NAME}_${DOB}`,
      email: EMAIL,
      roll_number: ROLL,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string,
    });
  } catch (err) {
    res.status(500).json({ is_success: false, message: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

app.get("/", (req, res) => {
  res.send("BFHL API is running!");
});

module.exports = app;
