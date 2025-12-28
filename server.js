const express = require("express");
const fs = require("fs");
const app = express();



function mehsulToHtml(element) {
    return `
<br>
MEHSUL ${element.id}<br>
Mehsulun adi: ${element.name}<br>
Mehsulun qiymeti: ${element.price} AZN <br>
Mehsulun kateqoriyasi: ${element.category} <br>
Mehsulun melumati: ${element.description} <br>
Mehsulun sayi: ${element.quantity}  <br><br><br>
    `;
}




app.get("/mehsul", (req, res) => {
    fs.readFile("./data.json", "utf8", (err, data) => {

        const mehsullar = JSON.parse(data);

        let cixis = ''
        mehsullar.forEach(element => {
            cixis = cixis + mehsulToHtml(element)
          

        });
        
        res.send(cixis)
        
    })
    
    
});


app.get("/:id", (req, res) => {
    fs.readFile("./data.json", "utf8", (err, data) => {
       

        const mehsullar = JSON.parse(data);
        const index = parseInt(req.params.id) - 1;


        res.send(mehsulToHtml(mehsullar[index]));
    });
});


app.listen(3001, () => {
    console.log("Server işləyir ");
});