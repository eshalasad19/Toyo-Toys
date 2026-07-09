// let image = document.getElementById('img-1');

// image.addEventListener('click', function() {
//   window.location.href = './index.html';
// });



document.addEventListener('DOMContentLoaded', function() {
    var setBabyImgElement = document.querySelector('.set-baby-img');
    
    setBabyImgElement.addEventListener('click', function() {
      window.scrollTo(0, window.innerHeight);
    });
  });


//   document.addEventListener("DOMContentLoaded", function() {
//     document.addEventListener("click", function(event) {
//       if (event.target.classList.contains("but-button")) {
//         var result = confirm("Are you sure you want to buy?");
//         if (result) {
//           alert("Purchase confirmed!");
//           location.reload();
//         }
//       }
//     });
//   });




document.addEventListener("DOMContentLoaded", function() {
    // Quick-view: clicking a product image opens the details modal.
    // (The BUY button was replaced with "ADD TO CART" — see cart.js)
    var quickViewImgs = document.querySelectorAll(".new-arrival-div-2 img");

    quickViewImgs.forEach(function(img) {
        img.addEventListener("click", function() {
            var imageSrc = this.src;

            var modalImageEl = document.querySelector("#modalImage");
            if (!modalImageEl) return;
            modalImageEl.src = imageSrc;

            var imageModal = new bootstrap.Modal(document.getElementById("imageModal"));
            imageModal.show();
        });
    });
});


    
 
const formdiv = document.getElementById("formdiv");
const forminput = document.getElementById("forminput");


function closeform(){
    formdiv.style.top ="-100%"
    forminput.value = ""
}
function openform(){
    formdiv.style.top ="0%"
}
function sendform(){
    if(forminput.value.trim() === ""){
        alert("Please write your feedback before sending.");
        return;
    }
    var subject = encodeURIComponent("Feedback from Toyo Toys Website");
    var body = encodeURIComponent(forminput.value);
    window.location.href = "mailto:support@toyotoys.com?subject=" + subject + "&body=" + body;
    closeform();
}


AOS.init();