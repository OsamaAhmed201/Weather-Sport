const urlParams = new URLSearchParams(window.location.search);
const cludId = urlParams.get('id');
console.log(cludId);

let ClusDetails = [];
let CurrentPlayer = [];


// async function getClubDetailes(cludId) {
//     let respons = await fetch(`https://www.thesportsdb.com/api/v1/json/3/lookupteam.php?id=${cludId}`)
//     respict = await respons.json();
//     ClusDetails = respict.teams[0];
//     displayCulbDetailes()

// }
// getClubDetailes('133602')

async function player() {
    let person = await fetch(`https://www.thesportsdb.com/api/v1/json/3/lookup_all_players.php?id=${cludId}`)
    respict = await person.json();
    CurrentPlayer = respict.player;
    
    displayPlayer()

}
player()

function displayCulbDetailes() {

    var Cartona = `
                    <div class="col-md-6">
                        <img src="${ClusDetails.strFanart1}" class="w-100 img_detiles" alt="">
                    </div>
                    <div class="col-md-6">
                        <h4 class="h2 name_club">${ClusDetails.strTeamAlternate}</h4>
                        <p class="desc_caption">${ClusDetails.strDescriptionNO}</p>
                        <p class="desc_caption"><b>League: </b>${ClusDetails.strLeague}</p>
                        <p class="desc_caption"><b>Country: </b>${ClusDetails.strCountry}</p>
                        <p class="desc_caption"><b>FormedYear: </b>${ClusDetails.intFormedYear}</p>
                        <p class="desc_caption"><b>Location: </b>${ClusDetails.strLocation}</p>
    
                        <div class="icons_detiles">
                            <i class="fa-brands fa-facebook icon_social_f_w"></i>
                            <i class="fa-brands fa-instagram icon_social_s_g"></i>
                            <i class="fa-brands fa-twitter icon_social_f_w "></i>
                            <i class="fa-brands fa-google icon_social_s_g"></i>
                        </div>
    
    
                    </div>
               
                
    `
    document.getElementById('culbDetails').innerHTML = Cartona;
}

function displayPlayer() {
    var Cartona = ``;
    for (var i = 0; i < CurrentPlayer.length; i++) {
        Cartona += `  <div class="col-lg-3 col-md-6 gx-3 gy-3  img_detilesPalyer" >
                <div  onclick="window.location.href='Players.html?id=' + ${CurrentPlayer[i].idPlayer} "  class="all_contant_player position-relative p-3 overflow-hidden ">
                    <img src="${CurrentPlayer[i].strCutout}" class="w-100 mx-auto plyerimg" alt="${ CurrentPlayer[i].strPlayer}">
                    <div class="caption_palyer ">
                        <h4 class="text-center pb-2 name_player_c">${CurrentPlayer[i].strPlayer}</h4>
                        <p><b>Team :</b>${CurrentPlayer[i].strTeam}</p>
                        <p><b>Position :</b> ${CurrentPlayer[i].strPosition}</p>
                        <p><b>Nationality :</b>${CurrentPlayer[i].strNationality}</p>
                        <p><b> Born in :</b>${CurrentPlayer[i].dateBorn}</p>

                        <div class="icon_player text-center  w-100">
                        <a href="https://${CurrentPlayer[i].strTwitter}"> <i class="fa-brands fa-twitter Icon_tw m-1"></i></a>   
                          <a href="https://${CurrentPlayer[i].strInstagram}"> <i class="fa-brands fa-instagram Icon_ins m-1"></i></a> 
                        </div>
                    </div>
                    
                </div>
               
            </div>`
    }
    document.getElementById('data_player').innerHTML = Cartona;
}
