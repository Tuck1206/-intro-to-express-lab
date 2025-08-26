const express = require('express')

const app = express()

app.get('/greetings/:name', (req, res) => {
   // const name = req.params.name;
   // const greetings = (`hello, there`)
    console.log(req.params.name)
  res.send(`Hello, There ${req.params.name}`);
});


app.get('/roll/:number', (req, res) => {
    const num = parseInt(req.params.number,10);
    if(isNaN(num)) {
        res.send('Needs to be a number!');
        return;
    }
const rolled = Math.floor(Math.random() *( num + 1 ));
res.send(`You rolled a ${rolled}.`);
});


app.get('/collectibles/:index', (req, res) => {
      const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];
  const index = parseInt(req.params.index)
if (isNaN(index)) {
    res.send('This item is not yet in stock. Check back soon!')
    return;
}
console.log(index)
res.send(`So You Want The ${collectibles[index].name}? For ${collectibles[index].price} It's All Yours Buddy! `)
})




app.get('/shoes', (req, res) => {
      const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];
  // res.send(req.query)
//  console.log(req.query)
  const max = parseInt (req.query.maxPrice)
  const min = parseInt (req.query.minPrice)
  const type = req.query.type
  // 3 diff if statements use filter method 

  let results = shoes 

if (max){
  results = results.filter((shoe) => shoe.price <= max)
 }
 if (min) {
    results = results.filter((shoe) => shoe.price >= min)
 }

 if (type) {
    results = results.filter((shoe) => shoe.type === type)
 }
 res.send(results)

// check to see if we have any of the query's that we are expecting 
// if you have a price query, fliter the shoes [] based of the price vaule your were given


});



  












app.listen(3000, () => {
  console.log('Listening on port 3000')
})