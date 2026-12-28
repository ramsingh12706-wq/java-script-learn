  //console.log("deepak");
 /*a=34;
console.log( typeof a);
c=-"34000.4575321";
console.log( typeof c);
let name= "deepak singh"
let d = true;
let f = 67;
console.log(name+d);
console.log(typeof d);
console.log(typeof f);
g= 56**3;
console.log(g);
let age= 23;
 age=age+2;
console.log(age);
let hindi= 80;
let eng= 100;
let math= 90;
let avg=(hindi+eng+math)/3
console.log(avg)
let dip=35;
let isdip= "deepak";
console.log(typeof isdip);
let  gh=45;
console.log(typeof gh);
let dik= "deepak";
console.log(dik[5]);
let firstName= "deepak "
let lastName="singh"
let fullName= firstName+lastName;
console.log(fullName);
let profilephoto=null;
console.log(profilephoto)
let myname= "deepak singh"
console.log('my name is '+ myname);
let myfathername="dhupendra singh"
console.log('my father name'+ myfathername)
let pencilprice= 34;
let names= "deepal";
console.log(`my name is${names} and my pencilprice ${pencilprice}`)
let deepak=23;
let ram= 34;
console.log(`ram and deepak ka pura hesb hoga ${deepak+ram} `)

let str= 'a';
let str1= 'A'
console.log(str>str1)

let color= "green";
if(color=="yellow"){
    console.log("you are wating for few second");
}
    if(color=="red"){
        console.log("you are wating for 2 min");
    }
        if(color=="green"){
            console.log("you are go ");
        }
let marks= 95;
  if(marks<=95){
     console.log("A+");
        }
     if(marks<=90){
            console.log("A")
        }
        if (marks<=70){
            console.log("b+")
        }
        if(marks<=60){
            console.log("b")
        }
        if(marks<=40) {
            console.log("c+")
        }
        if(marks<=23){
            console.log(c)
        }
        if (marks<=22){
            console.log("you are fail")
        }

let usernames= "deepaksing" ;
let pin=1234567;
let balanced= 234689;
 if(usernames==="deepaksingh" && pin=== 1234567 ){
    console.log( "your balanced is balanced" + balanced  )
 }
 else if (usernames!="deepaksingh"){
console.log("user names is incorrect")
 }
 else if (pin!=1234567){
console.log("user pin is incorrect")
 }


 let deepa= 20;
 if(deepa>=23){
    console.log("you are eligible for voating")

 }
 else if(deepa<=23){
    console.log("you are not eligible for voating")
 }

 let player= "deepak";
 let score= 700;
 let lavel= 15;

 if(score==850 && lavel==15){
    console.log("you are legand ranked ")
 }
 else if(score>=800 && lavel>=10){
    console.log("your ranked is daymond ")
 }
else if(score>=600 && lavel>=8){
    console.log("gold ranked  ")
 }
 else if(score>=400 && lavel>=6){
    console.log("silver ranked  ")
 }
 else if(score>=200 && lavel>=4){
    console.log("brone ranked  ")
 }
else if(score<150 && lavel>=2){
    console.log("you are bignerrs ")
 }

let nam= "deepaksingh"
let ages=244;
let salery= 35000;
let cibil= 900;
let jobs= "private"

if (age>=22 && salery>=3500 && cibil>850 && jobs=="private" ){
    console.log("you are eligible for loan ")
}
else if (age<=22 && salery>=30000 && cibil>750 && jobs=="private" ){
    console.log("you are not  eligible for loan apply ")
}


let ag= 16;
if (ag>18){
    console.log("you are eligible for voating")
}
else{
    console.log("you can not voating")
}


//eaise he hoga sab me jaise trafic light ya kahi bhe jaha par last me kuch ho jai ya kuch alag likhna ho to aap else ka use kar sakte ho
 //


 // practis qquestion//
  let size="l"
  if (size=="xl"){
    console.log("pop corn price is 250")
  }
  else if (size=="l"){
    console.log("pop corn price is 200")
  }
  else if (size=="m"){
    console.log("pop corn price is 100")
  }
  else if (size=="s"){
    console.log("pop corn price is 50")
  }
  else{
    console.log("product is not avablable ")
  }


  // nesting forms of if else//
// eak code ke andar eak code likhne ke preakriya ko he nestiing form kahate hai //



// truthy and false  java script me har value truthy and falsy nahi hota hai par truthu and false ke tarah treat karta hai //
//ex//
let string= 0;
if(string){
console.log("it has true value ")
}
else{
    console.log("it has false value")
}

// switch statemant //
//switch statemant if else ke tarah he kaam karta hai par likhne ka taeika alag hai //
  let colors= "yellow "
  switch(colors){
    case "red" :
    console.log("you are stop ")
    break;
    case "yellow" :
        console.log("you are wating for 2 min ")
        break;
        case "green" :
            console.log("you are go go go ")
            break;
              default :
            console.log("you chose the different color ")

  }

  let day= 5;
  switch(day){
    case 1:
    console.log("sunday")
    break;
    case 2:
    console.log("monday")
    break;
    case 3 :
    console.log("tusday")
    break
         case 4:
         console.log("wednsday")
         break;
         case 5 :
         console.log("thrusday")
      break;
      case 5 :
      console.log("friday")
      break;
      case 6 :
      console.log("saturday")
      break;
      case 7:
      console.log("sunday")
      default:
        console.log(" please you entire the days name ")

  }


  let food= "momoesprice"
  let quantity= 5;
  let price= 0;
let total= 0;

 let pizzaprice= 100;
 let burgerprice= 50;
 let momoesprice= 250;
let sandwitchprice= 120;

switch(food){
    case "pizza":
    price= pizzaprice;
 break;
 case "burger":
 price= burgerprice;
 break;
case "momoesprice":
    price=momoesprice;
    break;
    case "sandwitchprice" :
        price= sandwitchprice
   break;
   default:
}
   console.log("product is not avablable")
   let totalprice= price* quantity;
   console.log("totalprice:", totalprice )

//alert ka upog ham user ko web sites khulne se pahle kuch bata ya kuch likh kar ous ko dikha sakte hai //

//and prompt ka upog user se kuch input lane ke liya karte hai //
   

let num=5;
if (num%2===0){
    console.log("you choss the good number")
}
else{
    console.log("you choss the wrong number ")
}


let months=3;
switch(months){
    case 1:
        console.log(" this month is january ")
        break;
  case 2:
    console.log("this month is fabuary ")
    break;
    case 3:
    console.log("this month is march ")
    break;
    default:
    console.log("invaled quaters");
}

let strin= "Appl "
if(strin [0]==="A" || strin.length >[5]){
    console.log("your string is good string ")

}
else{
    console.log("your string is bad string ")
}

let number= 1234;
let number1= 235;
let number2= 30998358;
if(number>= number1 && number1>= number2 ){
    console.log("these are the first number of grater " )
}
else if(number1 >= number && number1 >= number2){
    console.log("these  are the no1 are the grater number ")

    
}
else {
    console.log ("these arw the third number are grater ")
}


let numb= 15;
let numbe=20;
if (numb%10===0 && numbe%2===0){
    console.log("you choss the correct number ")
}else{
    console.log ("you choss the different number ")
}

//string method //
//string method  eak pre defined process hai jis se app use kar ke trime .indexof ,slice ya replace ke use kar sakte hai ye sab string method hai //

let msg ="        deepaksingh"   
 let trimedmessage = msg.trim()
console.log(trimedmessage);

let newname= "deepaksingh     "
let news= newname.trim()
console.log(news)
let deeo= "deepssint"
 let newa= deeo.toLowerCase()
console.log(newa)
// string method me argument pass kar ke check kiya jata hai ke lattters or words kis asthan par hai 
let stringo= "deepak singh "
 let result= stringo.indexOf("k")
 console.log(result);

 let namess = "ramsingh ka ghhar"
 let results= namess.indexOf("h")
 console.log(results)

 // method chening eas me ham log eak sath multiple kaam ko karte hai jaise esk sath message ko trime karna our upper case me convert karna 

 let copy= '      rough'
 let newcopy= copy.toUpperCase().trim()
 console.log(newcopy)

 //slice method  slice method kisi word ya string ka kuch part kaat kar ke deta hai //

let animals= "elephant and dog "

console.log(animals.slice(8));

// these are the replace 
let con= "i love you "
console.log(con.replace("love","v"))

let dee= "i love you janu";
console.log(dee.replace("janu","jaaaanu"))

let deek= "deepak singh"
console.log(deek.repeat(5));

// question
let msgg= "   helps!"
console.log(msgg.trim().toUpperCase());


///  arrays is a collection of things or arrays is a collection of element 

 */  let arrays= ["ram","singh", "deepak", "singh"]
arrays.push("deepak");

let numbr= [ 1,2,3 ,4.5,6]
console.log(numbr)

//empty arrays
let ary=[]
ary.push("aman and sonam")
console.log(ary.length)
ary.push("deepak and sst all those avobe")
console.log(ary.length)
let frouts= ['mango','apple','banana','litchi']
console.log(frouts)

let students= ["ram",'deepak','raja','rambabu']
console.log(students)

let collages= ['deepak','deepu','dksingh','dinkar','study']
console.log(collages);
// practic question 

let start= ['january','july','march','august']
let final= ['july','june','march','august']
console.log(start)

let lang= [ 'c', 'c++', 'html','javascript','python','java','c#','sql']
console.log(lang)

// arrays reference 
// ye arrays ke andar ka element ko nahi check karta balki ous ke addresh ko compare karta hai our aap jante hai ke kisi bhe memory me do addresh same nahi ho sakate hai isliya [1]===[1] ya [1]==[1] ka answer false out put atta hai  example like 

let arrays1= [1]
let arrays2= [1]
console.log(arrays1===arrays2)
console.log(arrays1==arrays2)

let arr= [1,2];
let arrcopy= arr;
console.log(arr)

const dip=[1, 2, 3]
console.log(dip)

const value =8;
console.log(value)

let dipp= [ [ 1,2,3] ,[1,4,6,78] , [ 45.45]]
console.log(dipp)

let tic= [  ["x","null", "0"],   ["0", "x","null"],['null','0','x']];
console.log(tic);


// these are the first  question of given of arrays 
let arry= [1,2,3,4,5,6,7,8];
let num= 2;
for(let i=0; i<=arry.length; i++){
    if(arry[i]==num){
        arry.splice(i,1);
    }
}
console.log(arry)


//question no 2 ka answer 

let numb= 123456;
let count=0;
let copy= numb;
while(copy>0){
    count++;
    copy= Math.floor (copy / 10);
}
console.log(count)

let number= 12345;
let add=0;
let cop= number;
while(cop>0) {
 add+=copy%10;
 copy=Math.floor(cop/10);
}
console.log(add);
