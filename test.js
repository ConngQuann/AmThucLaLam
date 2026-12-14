// let names = ["An", "Bình", "Chi"]; 
// console.log (names)
// names.splice (names.length,0,"Dũng")
// console.log (names)
// names.splice(1,1,"Bảo")
// console.log (names)
// names.splice(0,1)
// console.log (names)

// let subjects = ["Toán", "Văn", "Anh"];
// let req = "";
// let findstudent = ""
// let foundstudent = ""
// let killstudent = ""
// let studenttobekilled = ""
// for (let i = 0; i < subjects.length; i++){
//     console.log(subjects[i])
// }

// const click = document.getElementById('clickme')
// click.addEventListener ('click', () => {
//   req = (prompt('add student'));
//   findstudent = (prompt('student you want to find'))
//   killstudent = (prompt('student you want to delete'))
//   if (req !== ""){
//     subjects[subjects.length] = req
//   }
// console.log(subjects[subjects.length-1])
// foundstudent = subjects.indexOf(findstudent)
// if (foundstudent != -1){
// console.log("Student " + findstudent + " is at " + subjects.indexOf(findstudent) )
// }
// else {
//     console.log("Student " + findstudent + " does not exist yet")

// }
// studenttobekilled = subjects.indexOf(killstudent);
// if (studenttobekilled != -1){
// subjects.splice(studenttobekilled,1)
// }
// console.log(studenttobekilled)
// console.log (subjects)
// })

// let fruits = ["Táo", "Cam", "Xoài", "Chuối"];
// console.log(fruits[2])
// fruits.splice(fruits.indexOf("Cam"),1,"Nho")
// fruits[fruits.length] = "Dưa hấu"
// console.log(fruits.indexOf("Xoài"))
// fruits.splice(fruits.indexOf("Nho"),1)
// console.log(fruits)

// let me ={
//     name : "quan",
//     age : "14",
//     LivesAt : "TpHCM",
// }
// me.gender = "male"
// me['height'] = '168cm'

// console.log(me)
// console.log(me.name)
// console.log(me['age'])








// let book = {
//     title: "Dế Mèn phiêu lưu ký",
//     author: "Tô Hoài",
//     year: 1941
// };
// let count = 0;
// for (let i in book){
//     count++;
//     console.log(i + ' : ' + book[i])
    
// }
// book['price'] = 500000;
// console.log(count)
// console.log(book)

// let game = {
//     name: "Minecraft",
//     genre: "Sinh tồn",
//     players: 4,
//     price: 150000
// };

// let count = 0
// for (let i in game){
//     console.log(i)
//     console.log(i + ' : ' + game[i])
//     count++
// }
// game.publisher = 'Mojang'
// console.log(count)
// console.log(game)

// let students = [
//     { name: "An", score: 8 },
//     { name: "Bình", score: 9 },
//     { name: "Chi", score: 7 }
// ];
// console.log(students[0].name)
// console.log(students[1].score)
// for (let i = 0; i < students.length; i++){
//     console.log(students[i].name)
// }

// i = 0
// for (let j in students[0]){
//     console.log(j + ' : ' + students[0][j])
//     i++
// }
// i = students.length
// students.push ({
//     name: 'Dũng',
//     score: 10
// })
// console.log(students)

// let products = [
//     { name: "Bút", price: 5000, quantity: 10 },
//     { name: "Vở", price: 12000, quantity: 5 },
//     { name: "Thước", price: 7000, quantity: 8 }
// ];
// for(let i = 0; i < products.length; i++){
//     console.log(products[i].name)
// }
// console.log('')

// for(i = 0; i < products.length; i++){
//     console.log(products[i].name + ' : ' + products[i].price)
// }
// console.log('')

// products.push({
//     name:"Tẩy",
//     price: 3000,
//     quantity: 20
// })
// console.log(...products)
// console.log('')

// for(i = 0; i < products.length; i++){
//     if (products[i].name === "Vở")
//     products[i].price = 15000
// }
// console.log(...products)
// console.log('')

// for(i = 0; i < products.length; i++){
//     if (products[i].name === "Thước" )
//     console.log(products[i].quantity)
// }
// console.log('')

// for(i = 0; i < products.length; i++){
//     if (products[i].name === "Bút" )
//     products.splice(i,1)
// }
// console.log(...products)
// console.log('')

// let totalPrice = 0
// for(i = 0; i < products.length; i++){
//     totalPrice = totalPrice + products[i].price * products[i].quantity
// }
// console.log(totalPrice)



