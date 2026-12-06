function addRecommendation() {
  // Get the message of the new recommendation
  let recommendation = document.getElementById("new_recommendation");
  let recommendation_namer = document.getElementById("optional_name");
  // If the user has left a recommendation, display a pop-up
  if (recommendation.value != null && recommendation.value.trim() != "") {
    console.log("New recommendation added");
    //Call showPopup here
   showPopup(true);


    // Create a new 'recommendation' element and set it's value to the user's message
    var element = document.createElement("div");
    element.setAttribute("class","recommendation");
    element.innerHTML = "\<span\>&#8220;\</span\>" + recommendation.value + "\<span\>&#8221;\</span\>" + " ..." + recommendation_namer.value;
    // Add this element to the end of the list of recommendations
    document.getElementById("all_recommendations").appendChild(element); 
    
    // Reset the value of the textarea
    recommendation.value = "";
    recommendation_namer.value = "";
  }
}

function showPopup(bool) {
  if (bool) {
    document.getElementById('popup').style.visibility = 'visible'
  } else {
    document.getElementById('popup').style.visibility = 'hidden'
  }
}
let ticking = false;

window.addEventListener("scroll", function() {

    if (!ticking) {

        requestAnimationFrame(function() {

            // Get the elements
            let developer = document.getElementById("developer-animation");
            let aboutText = document.getElementById("about-text");

            // Get vertical scroll position
            let scrollPosition = window.scrollY;

            // Calculate movement
            let horizontalMovement = scrollPosition * -0.3;
            let verticalMovement = scrollPosition * 0.2;

            // Apply transformations
            developer.style.transform =
                `translate(${horizontalMovement}px, ${verticalMovement}px)`;

            aboutText.style.transform =
                `translate(${-horizontalMovement}px, ${verticalMovement}px)`;

            ticking = false;

        });

        ticking = true;
    }

}, { passive: true });

