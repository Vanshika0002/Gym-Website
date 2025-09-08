
  
  window.addEventListener("scroll", function() {
      const navbar = document.querySelector("nav.first_section");
      if (window.scrollY > 50) {
        navbar.classList.add("shrink");
      } else {
        navbar.classList.remove("shrink");
      }
    });


const Data = [
    {img:"./images/img1.webp",
        Titile: "Phase 9, Mohali",
        Description:"Burn Gym was founded with the belief that fitness should be accessible to everyone. Our founder, John, struggled to find a gym that he felt comfortable in, so he decided to create his own. Today, Burn Gym is a thriving community of members who share John's vision.",
        btn: "GET A FREE TRAIL",
    },
       {img:"./images/img2.webp",
        Titile: "Phase 5, Mohali",
        Description:"BURN believes in empowering you to take care of your body, strengthening and improving your potency at the same time. We believe that while exercising is important to maintain a good shape, it should also be a way of life. who share John's vision",
        btn: "GET A FREE TRAIL"
    },
       {img:"./images/img3.webp",
        Titile: "Sector 8, Chandigarh",
        Description:"At Burn Gym, we give you the option to employ a personal trainer who would exclusively work with you to help achieve your fitness goals. We employ the best personal trainers in Chandigarh for keeping track of your fitness. who share john`s vision",
        btn: "GET A FREE TRAIL"
    },
       {img:"./images/img4.webp",
        Titile: "Ghumar Mandi, Ludhiana",
        Description:"Take your workout to the next level with best gym in Ludhiana. Go one-on-one in our dedicated studios, where the most talented teachers meet the best equipment.Our premium health clubs and fitness clubs in Chandigarh are specially equipped to take care of your work regime. space for our members to work out in. who share John's vision",
        btn: "GET A FREE TRAIL"
    },
       {img:"./images/img5.webp",
        Titile: "Sector 8, Panchkula",
        Description:"Although you can start practicing yoga at home, but it is advised to ramp up your knowledge from an experienced tutor. And what’s better than to have your local gym giving you the option of learning yoga too. We at BURN Gym always strive to take your fitness goals up by a notch and for that we have installed the latest gym equipments at our gyms in Panchkula.",
        btn: "GET A FREE TRAIL"
    },
       {img:"./images/img6.webp",
        Titile: "Sector 32A, Ludhiana",
        Description:"Burn Gym Sector 32 Ludhiana is undoubtedly the best gym in Ludhiana. This premium & luxurious gym is equipped with best-in-class equipment from Lifefitness (USA). The gym has highly qualified & certified training team to plan your workout in a scientific manner after assessment with a BCA machine to help you achieve personalised fitness goals. ",
        btn: "GET A FREE TRAIL"
    },
    
]


let CardsFromMap = document.getElementById("CardsFromMap");
Data.map((card) => {
    let div = document.createElement("div");
    div.className = "DataCards";

    div.innerHTML = `
        <img src="${card.img}" alt="${card.Titile}">
        <h4>${card.Titile}</h4>
        <p>${card.Description}</p>
        <a href="../contact/contact.html" class="card_link">${card.btn}</a>
    `;

   CardsFromMap.appendChild(div);
});




