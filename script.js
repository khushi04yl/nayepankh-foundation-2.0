window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loader").style.display="none";

},1500);

});

window.addEventListener("scroll",()=>{

let scrollTop=document.documentElement.scrollTop;

let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

let progress=(scrollTop/height)*100;

document.getElementById("progressBar").style.width=progress+"%";

});
const counters = document.querySelectorAll(".counter");

const animateCounter = () => {

    counters.forEach(counter => {

        const target = +counter.dataset.target;

        const update = () => {

            const current = +counter.innerText;

            const increment = target / 150;

            if (current < target) {

                counter.innerText = Math.ceil(current + increment);

                setTimeout(update, 20);

            } else {

                counter.innerText = target + "+";

            }

        };

        update();

    });

};

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateCounter();

            observer.disconnect();

        }

    });

});

observer.observe(document.querySelector(".stats"));
const testimonials = document.querySelectorAll(".testimonial");

let current = 0;

function changeTestimonial() {

    testimonials[current].classList.remove("active");

    current++;

    if (current >= testimonials.length) {

        current = 0;

    }

    testimonials[current].classList.add("active");

}

setInterval(changeTestimonial, 4000);

/* FAQ */

document.querySelectorAll(".faq-question").forEach(btn=>{

btn.addEventListener("click",()=>{

const answer=btn.nextElementSibling;

answer.style.display=

answer.style.display==="block"?"none":"block";

});

});

/* Gallery Filter */

const filters=document.querySelectorAll(".filter-btn");

const items=document.querySelectorAll(".gallery-item");

filters.forEach(btn=>{

btn.onclick=()=>{

filters.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

const filter=btn.dataset.filter;

items.forEach(item=>{

if(filter==="all"||item.classList.contains(filter)){

item.style.display="";

}else{

item.style.display="none";

}

});

};

});

/* Dark Mode */

const dark = document.getElementById("darkToggle");

dark.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        dark.innerHTML="☀️";
    }else{
        dark.innerHTML="🌙";
    }

});

/* Back To Top */

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};
/* Scroll Reveal */

const reveals=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

reveals.forEach(sec=>{

const top=sec.getBoundingClientRect().top;

if(top<window.innerHeight-100){

sec.classList.add("active");

sec.classList.add("reveal");

}

});

});

/* Custom Cursor */

const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

});

/* Navbar Background */

window.addEventListener("scroll",()=>{

const nav=document.querySelector(".navbar");

if(window.scrollY>100){

nav.style.background="rgba(15,23,42,.85)";

nav.style.backdropFilter="blur(15px)";

}else{

nav.style.background="rgba(255,255,255,.1)";

}

});

/* Hero Typing Effect */

const hero=document.querySelector(".hero h1");

const text=hero.innerText;

hero.innerText="";

let i=0;

function type(){

if(i<text.length){

hero.innerHTML+=text.charAt(i);

i++;

setTimeout(type,40);

}

}

type();


const  sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

 sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

const sectionHeight=section.clientHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});

setInterval(() => {
    const students =
        document.getElementById("studentsCount");

    students.innerText =
        parseInt(students.innerText) + 1;
}, 5000);

setInterval(() => {
    const volunteers =
        document.getElementById("volunteersCount");

    volunteers.innerText =
        parseInt(volunteers.innerText) + 1;
}, 8000);

setInterval(() => {
    const projects =
        document.getElementById("projectsCount");

    projects.innerText =
        parseInt(projects.innerText) + 1;
}, 10000);

const volunteerForm =
document.getElementById("volunteerForm");

if(volunteerForm){

    volunteerForm.addEventListener(
        "submit",
        function(e){

            e.preventDefault();

            const name =
            document.getElementById(
                "volunteerName"
            ).value;

            const email =
            document.getElementById(
                "volunteerEmail"
            ).value;

            localStorage.setItem(
                "volunteerName",
                name
            );

            localStorage.setItem(
                "volunteerEmail",
                email
            );

            document.getElementById(
                "successMessage"
            ).innerText =
            `Thank you ${name}! Registration received.`;

            volunteerForm.reset();
        }
    );
}
const revealElements =
document.querySelectorAll(".reveal");

function revealOnScroll(){

    revealElements.forEach(element => {

        const windowHeight =
        window.innerHeight;

        const elementTop =
        element.getBoundingClientRect().top;

        const revealPoint = 120;

        if(elementTop < windowHeight - revealPoint){

            element.classList.add("active");

        }

    });

}


