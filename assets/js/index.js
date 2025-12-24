// scroll nav-links
let sections = document.querySelectorAll("section");
let links = document.querySelectorAll(".link");
let darkLight = document.getElementById("theme-toggle-button");
let scrollToTop = document.getElementById("scroll-to-top")

window.addEventListener("scroll", function () {

  let nowSection = "";

  
  for (let i = 0; i < sections.length; i++) {

    let sectionTop = sections[i].offsetTop;
    let sectionHeight = sections[i].offsetHeight;

    if (scrollY >= sectionTop - sectionHeight / 2) {
      nowSection = sections[i].id;
    }
  }

  
  for (let i = 0; i < links.length; i++) {
    links[i].classList.remove("active");

    if (links[i].getAttribute("href") === "#" + nowSection) {
      links[i].classList.add("active");
    }
  }
});


// dark and light mode
if(localStorage.getItem("mode")){
    if(localStorage.getItem("mode")== "dark"){
       document.querySelector("html").classList.add("dark");
    }
    else{
        document.querySelector("html").classList.remove("dark");
    }

}
else{
    localStorage.setItem("mode","dark")
}


darkLight.addEventListener("click",function(){
  document.querySelector("html").classList.toggle("dark");

  if(localStorage.getItem("mode")=="dark"){
    localStorage.setItem("mode","light")
  }
  else{
    localStorage.setItem("mode","dark")
  }
});



// settings-toggle
document.getElementById("settings-toggle").addEventListener("click",function(){
    document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
})
document.getElementById("xmark").addEventListener("click",function(){
    document.getElementById("settings-sidebar").classList.add("translate-x-full")
})




// scroll-to-top
window.addEventListener("scroll",function(){
    if(window.scrollY > 300){
        scrollToTop.classList.remove("opacity-0", "invisible")
    }
    else{
         scrollToTop.classList.add("opacity-0", "invisible") 
    }
})
    scrollToTop.addEventListener("click",function(){
        window.scrollTo({
            top:0,
            behavior:"smooth"
        })
    })



//nav & tabs
let tabs = document.querySelectorAll(".portfolio-filter");
let content = document.querySelectorAll(".portfolio-item")


tabs.forEach(btn =>{
  btn.addEventListener("click", function(){

    tabs.forEach(btn =>{
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed","false");
    });

    btn.classList.add("active");
    btn.setAttribute("aria-pressed","true");

    let filter = btn.dataset.filter;

content.forEach(item => {
  let category = item.dataset.category;

  if (filter === 'all' || category === filter) {
    item.style.display = 'block';
  } else {
    item.style.display = 'none';
  }
});


  });
});