// console.log("Hello, World!");
// let a =10;
// let num = 20 ;
//  console.log(typeof(num))
// console.log(a);
// const ytLecture = {
//     video : 'https://hbhlgelevhl',
//     thumbnail:"https://ngkfddsc",
//     descriptionn:"iuw3tyvnwrvgtcncathtvamhnlv",
//     tags: "lec26, js course, basic to advance",
// }
// console.log( ytLecture)
// let sum = 4 + 7 ;
// console.log(sum)

// const num1 = 5 ;
// const num2  = 20 ;

// let multi = num1 * num2 ;
// console.log(multi)


// let div  = 3 % 2 ;
// console.log(div)

// let pow = 2 ** 5;
// console.log(pow);

// let com = 4 !== '4' ;
// console.log(com);

// let sum = '1' + 1 + 1  ;
// console.log(sum);
// let b;
// console.log( typeof(typeof(b)))
// const product = {
//     name:"Parker Jotter Standard CT Ball Pen",  
//     colour : "(black)",
//     rating: 4.1,

// }
// class human {
//     //properties
//     age=13;
//     #wt=80;
//     ht=180;
//     //Behaviour
//     Walking(){
//         console.log("I am walking.",this.#wt)
//     }
//     running (){
//         console.log("I am running.")
//     }
//     get fetchweight(){
//         return this.#wt;
//     }
//     set modifyweight(val){
//         this.#wt=val;
//     }
//     constructor(newage,newweight,newheight){
//         this.#wt=newweight;
//         this.age=newage;
//         this.ht=newheight;
//     }
// }
// let obj =new human();
// console.log(obj.age);
// obj.Walking();
// console.log(obj.fetchweight);
// function sayname(myname="Adi"){
//     console.log("my name is ",myname);
// }
// sayname();
// function getage(){
//     return 18;
// }
// function details(name,age=getage()){
//     console.log(name,age);
// }
// details();
//3 method of object cloning : spread,assign,iterator
// let a= {
//     val:12,
//     age:18,
//     name:"aditya",
// };
//let b=a;//only reference created no clones,i.e.,a n b both point or refer to a single object
//let copy ={...a};//{...obj}spread operator
 //if i change the values in a after this no value change in copy clone obj
// let copy1=Object.assign({},a);//assignmethod{object.assign(targetobj,srcobj)}
// console.log(copy1);
// let dest={};
// for (let key in a){
//     let newkey=key;
//     let newvalue=a[key];
//     dest[newkey]=newvalue;
// };
// console.log(dest);
// a.val=80;
// console.log(a);
// there is in built garbage collector in js 
//Math.PI for pi value,Math.max(85,75,74,582,),min//same goes for min as max 
//console.log(Math.round(1.5))=2
// Math.floor(),ceil(),abs(),random(),sqrt(),pow(),sin(),cos(),tan()
// let newdate=new Date();
// let date=new Date(2006,2,20,8);
// console.log(date);
// date.getDate();
// date.setTime();
//console.log)1;//compile time error(syntax)
//console.log(x);runtime error(reference error)as x is not defined yet
// try{
//     console.log("TRY block starts her !");
//     console.log(6+3);
// console.log(x);//reference error
// //a
// //b
// // //c
// }
// catch(error){
// //catches error //defined what to do with error
// //retry logic //fallback mechanism //logging 
// //custom error
// console.log("Error detected.")
// console.log(error);
// throw new Error("First declare variable ");//custom error 
// }
// finally{
//     //executes eveeytime
//     console.log("I run every time, Executing finally block");
// }