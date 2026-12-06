const confirmbtn1 = document.getElementById("confirm2")
let getvalue = localStorage.getItem("data1")
const build = document.getElementById("build")
document.addEventListener('selectstart', (e) => e.preventDefault());
document.addEventListener('dragstart', (e) => e.preventDefault());
let selected;

const upward1 = document.getElementById("upward1")
const downward1 = document.getElementById("downward1")
const upward2 = document.getElementById("upward2")
const downward2 = document.getElementById("downward2")
const upward3 = document.getElementById("upward3")
const downward3 = document.getElementById("downward3")
const image1 = document.getElementById("SLOT1")
const image2 = document.getElementById("SLOT2")
const image3 = document.getElementById("SLOT3")


const goldoptions = document.getElementById("gold")
const ironoptions = document.getElementById("iron")
const diamondoptions = document.getElementById("diamond")
const netheriteoptions = document.getElementById("netherite")
let store;
const goldimage = [{
   image:"/armor/Iboots3.jpeg",
   keyword:"E" 
}
  ,{
  
  
  image:"/armor/ghelmet.jpg",
                    keyword: 'M'
},{
   image:"/armor/Ichest3.jpeg",
   keyword:"Q"
},
{
 image: "/armor/Ileg3.jpeg",
 keyword: "W"
},]
const ironimage = [{
   image:"/armor/Iboots.jpeg",
   keyword:"U" 
},
  
  {image:"/armor/Ihelmet.jpg",
                    keyword: 'R'
},{
   image:"/armor/Ichest.jpeg",
   keyword:"T"
},
{
 image: "/armor/Ileg.jpeg",
 keyword: "Y"
},]
const diamondimage = [
  {
   image:"/armor/Iboot2.jpeg",
   keyword:"L" 
},
  {image:"/armor/dhelmet.jpg",
                    keyword: 'I'
},{
   image:"/armor/Ichest2.jpeg",
   keyword:"O"
},
{
 image: "/armor/lleg2.jpeg",
 keyword: "P"
},] 
const neitheriteimage = [
  {image:"/armor/Ileg4.jpeg",
    keyword:"G"
  },
  {image:"/armor/nhelmet.jpg",
     keyword: "K"
    },
 {image:"/armor/Ichest4.jpeg",
    keyword:"J"
 },
   
   {image:"/armor/Iboot4.jpeg",
    keyword:"H"
   },
  ]
  console.log(goldimage.length)
const images2 = [
  {image:"/ingots/g.jpeg",
keyword:"@"
},
{image:"/ingots/d.jpeg",
keyword:"#"
},
{image:"/ingots/i.jpeg",
keyword:"$"
},
{image:"/ingots/N.jpeg",
keyword:"*"
}
  ]
const images3 = [{image:"/trims/trim1.jpeg",
  keyword:"1"
},{image:"/trims/trim2.jpeg",
  keyword:"2"
},{image:"/trims/trim3.jpeg",
  keyword:"3"
},{image:"/trims/trim4.jpeg",
  keyword:"4"
},{image:"/trims/trim5.jpeg",
  keyword:"5"
},{image:"/trims/trim6.jpeg",
  keyword:"6"
},{image:"/trims/trim7.jpeg",
  keyword:"7"
},{image:"/trims/trim8.jpeg",
  keyword:"8"
}]
    
function main(array) {
    let no1 = 0;
    function increase() {
      no1 = (no1+1) % array.length
      return no1
    }
    function decrease() {
      no1 = (no1-1+array.length) % array.length
      return no1
    }
    function score() {
     
      return no1
    }
   return{increase,decrease,score}
}

const main2 = main(images2)
const main3 = main(images3)
const metals = {

  "gold": main(goldimage),  // help to use main all fun for goldimage
  "iron": main(ironimage), // help to use main all fun for ironimage
  "diamond": main(diamondimage),// help to use main all fun for diamondimage
  "netherite": main(neitheriteimage)// help to use main all fun for neitherite image
}

const images = {
   "gold": goldimage, // give access to goldimage all images
    "iron": ironimage, // give access to ironimage all images
    "diamond": diamondimage, // give access to diamondimage all images
    "netherite": neitheriteimage, // give access to neitheriteimage all images
}
document.addEventListener("click", function(event) {
  if(event.target.dataset.metal != null) {  // checks if any metal is null or not
      console.log(event.target.dataset.metal)
      selected = event.target.dataset.metal // give metal value to selected
  }
  
})
//let selectedimg = images[selected]
confirmbtn1?.addEventListener("click",()=>{
if(image1.src.endsWith("slot1.jpeg")|| image2.src.endsWith("slot1.jpeg") || image3.src.endsWith("slot2.jpeg")) {
 build.textContent = "select the details"
  return
}else if (!selected) {
  build.textContent = "select the details"
  return
}else if(images[selected][metals[selected].score()].keyword+images2[main2.score()].keyword+images3[main3.score()].keyword == getvalue) {
    location.assign("/method2/porto.html")
  }else{
   build.textContent = "wrong, try again"
  }
 console.log(images[selected][metals[selected].score()].keyword+images2[main2.score()].keyword+images3[main3.score()].keyword)
 
})
goldoptions.addEventListener("click",() =>{

  downward1.onclick = () => {
    
    image1.src = images[selected][metals[selected].increase()].image
  
  }
  upward1.onclick = () => {
    image1.src = images[selected][metals[selected].decrease()].image
  }
 downward2.onclick = ()=>{
  image2.src = images2[main2.increase()].image
}
upward2.onclick = ()=>{
  image2.src = images2[main2.decrease()].image
}
downward3.onclick = ()=>{
  image3.src = images3[main3.increase()].image
}
upward3.onclick = ()=>{
  image3.src = images3[main3.decrease()].image
}
})
ironoptions.addEventListener("click",()=>{
     downward1.onclick = () => {
    
    image1.src =  images[selected][metals[selected].increase()].image
  }
  upward1.onclick = () => {
    image1.src = images[selected][metals[selected].decrease()].image
  }
  downward2.onclick = ()=>{
  image2.src = images2[main2.increase()].image
  
}
upward2.onclick = ()=>{
  image2.src = images2[main2.decrease()].image
}
downward3.onclick = ()=>{
  image3.src = images3[main3.increase()].image
}
upward3.onclick = ()=>{
  image3.src = images3[main3.decrease()].image
}
})
diamondoptions.addEventListener("click",() =>{
downward1.onclick = () => {
    
    image1.src = images[selected][metals[selected].increase()].image
  }
  upward1.onclick = () => {
    image1.src = images[selected][metals[selected].decrease()].image
  }
  downward2.onclick = ()=>{
  image2.src = images2[main2.increase()].image
}
upward2.onclick = ()=>{
  image2.src = images2[main2.decrease()].image
}
downward3.onclick = ()=>{
  image3.src = images3[main3.increase()].image
}
upward3.onclick = ()=>{
  image3.src = images3[main3.decrease()].image
}
})
netheriteoptions.addEventListener("click",()=>{
 
    downward1.onclick = () => {
     image1.src = images[selected][metals[selected]?.increase()].image
    
  }
  upward1.onclick = () => {
   image1.src = images[selected][metals[selected]?.decrease()].image
  }
  downward2.onclick = ()=>{
  image2.src = images2[main2.increase()].image
}
upward2.onclick = ()=>{
  image2.src = images2[main2.decrease()].image
}
downward3.onclick = ()=>{
  image3.src = images3[main3.increase()].image
}
upward3.onclick = ()=>{
  image3.src = images3[main3.decrease()].image
}
})
 





