


let DataNews = [];

var LinksBtn = document.querySelectorAll('.btn_search');
for (let i = 0; i < LinksBtn.length; i++) {
    LinksBtn[i].addEventListener('click', function (e) {
        var currentClub = e.currentTarget.id;
        getClubs(currentClub);

    })

}
document.getElementById("leagueInput").addEventListener("input", function () {
    if (this.value.trim() === "") {
        getClubs("English Premier League");
    } else {
        getClubs(this.value);
    }
    
    console.log(getClubs);
});

async function getClubs(teamName) {
    let respons = await fetch(`https://www.thesportsdb.com/api/v1/json/3/search_all_teams.php?l=${teamName}`)
    let respict = await respons.json();
    console.log(respons);


    DataNews = respict.teams
    displayClubs()

}
getClubs('English Premier League')

function displayClubs() {

    var Cartona = ``;
    for (var i = 0; i < DataNews.length; i++) {
        Cartona += `       
                <div class="col-md-6 col-lg-4  ">

                <div id="card_contant" onclick="window.location.href='teamDetails.html?id=' + ${DataNews[i].idTeam}"
                    class="card_contant mt-2 ">
                    <div class="card mx-auto" style="width: 18rem;">
                        <img src="${DataNews[i].strBadge}" class="card-img-top pt-2 img_card w-75 mx-auto" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">${DataNews[i].strTeam}</h5>
                            <p class="card-text">${DataNews[i].strLocation}</p>

                            <div class="main w-50 mx-auto">
                                <div class="up">
                                    <a href="https://${DataNews[i].strInstagram}">
                                        <button class="card1">
                                            <svg class="instagram" fill-rule="nonzero" height="20px" width="30px"
                                                viewBox="0,0,256,256" xmlns:xlink="" xmlns="http://www.w3.org/2000/svg">
                                                <g style="mix-blend-mode: normal" text-anchor="none" font-size="none"
                                                    font-weight="none" font-family="none" stroke-dashoffset="0"
                                                    stroke-dasharray="" stroke-miterlimit="10" stroke-linejoin="miter"
                                                    stroke-linecap="butt" stroke-width="1" stroke="none"
                                                    fill-rule="nonzero">
                                                    <g transform="scale(8,8)">
                                                        <path
                                                            d="M11.46875,5c-3.55078,0 -6.46875,2.91406 -6.46875,6.46875v9.0625c0,3.55078 2.91406,6.46875 6.46875,6.46875h9.0625c3.55078,0 6.46875,-2.91406 6.46875,-6.46875v-9.0625c0,-3.55078 -2.91406,-6.46875 -6.46875,-6.46875zM11.46875,7h9.0625c2.47266,0 4.46875,1.99609 4.46875,4.46875v9.0625c0,2.47266 -1.99609,4.46875 -4.46875,4.46875h-9.0625c-2.47266,0 -4.46875,-1.99609 -4.46875,-4.46875v-9.0625c0,-2.47266 1.99609,-4.46875 4.46875,-4.46875zM21.90625,9.1875c-0.50391,0 -0.90625,0.40234 -0.90625,0.90625c0,0.50391 0.40234,0.90625 0.90625,0.90625c0.50391,0 0.90625,-0.40234 0.90625,-0.90625c0,-0.50391 -0.40234,-0.90625 -0.90625,-0.90625zM16,10c-3.30078,0 -6,2.69922 -6,6c0,3.30078 2.69922,6 6,6c3.30078,0 6,-2.69922 6,-6c0,-3.30078 -2.69922,-6 -6,-6zM16,12c2.22266,0 4,1.77734 4,4c0,2.22266 -1.77734,4 -4,4c-2.22266,0 -4,-1.77734 -4,-4c0,-2.22266 1.77734,-4 4,-4z">
                                                        </path>
                                                    </g>
                                                </g>
                                            </svg>
                                        </button>
                                    </a>
                                    <a href="https://${DataNews[i].strFacebook}">
                                        <button class="card2">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                height="20px" class="facebook" width="24">
                                                <path
                                                    d="M9.19795 21.5H13.198V13.4901H16.8021L17.198 9.50977H13.198V7.5C13.198 6.94772 13.6457 6.5 14.198 6.5H17.198V2.5H14.198C11.4365 2.5 9.19795 4.73858 9.19795 7.5V9.50977H7.19795L6.80206 13.4901H9.19795V21.5Z">
                                                </path>
                                            </svg>
                                        </button>
                                    </a>

                                </div>
                                <div class="down">
                                    <a href="https://${DataNews[i].strTwitter}">
                                        <button class="card3">
                                            <i class="fa-brands fa-twitter tw-clubs"></i>
                                        </button>
                                    </a>
                                    <a href="https://${DataNews[i].strWebsite}">
                                        <button class="card4">
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                                height="20px" class="gmail" width="24">
                                                <path
                                                    d="M6 12C6 15.3137 8.68629 18 12 18C14.6124 18 16.8349 16.3304 17.6586 14H12V10H21.8047V14H21.8C20.8734 18.5645 16.8379 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C15.445 2 18.4831 3.742 20.2815 6.39318L17.0039 8.68815C15.9296 7.06812 14.0895 6 12 6C8.68629 6 6 8.68629 6 12Z">
                                                </path>
                                            </svg>
                                        </button>
                                    </a>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
          
                   `
    }
    document.getElementById('newsData').innerHTML = Cartona;
}






