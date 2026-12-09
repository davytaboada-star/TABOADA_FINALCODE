function searchSport() {

    var search = document.getElementById("searchInput").value.toLowerCase();

    var sports = document.getElementsByClassName("sport-card");

    var found = 0;

    for (var i = 0; i < sports.length; i++) {

        var sportName = sports[i].innerText.toLowerCase();

        if (sportName.includes(search)) {

            sports[i].style.display = "inline-block";
            found++;

        } else {

            sports[i].style.display = "none";

        }

    }

    if (found == 0) {

        document.getElementById("message").innerHTML = "Sport not found.";

    } else {

        document.getElementById("message").innerHTML = found + " sport(s) found.";

    }

}


function showAll() {

    var sports = document.getElementsByClassName("sport-card");

    for (var i = 0; i < sports.length; i++) {

        sports[i].style.display = "inline-block";

    }

    document.getElementById("searchInput").value = "";
    document.getElementById("message").innerHTML = "Showing all sports.";

}