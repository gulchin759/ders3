const fs = require("fs");

fs.readFile("./data.json", "utf8", (err, data) => {
    if (err) {
        console.log(err);
    } else {

        const mehsullar = JSON.parse(data);


        mehsullar.forEach((element) => {
         console.log(`MEHSUL ${element.id}`)
            const mehsul = `
Mehsulun adi:${element.name}
Mehsulun qiymeti:${element.price} AZN
Mehsulun kataqoriyasi:${element.category} 
Mehsulun melumati:${element.description}
Mehsulun sayi:${element.quantity}  
            `

            console.log(mehsul)
        })












    }


})



