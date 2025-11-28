const urlParams = new URLSearchParams(window.location.search);
const cludId = urlParams.get('id');
console.log(cludId);

let playerData = [];

async function displayDetails() {
    let person = await fetch(`https://www.thesportsdb.com/api/v1/json/3/lookupplayer.php?id=${cludId}`)
    let respict = await person.json()
    playerData = respict.players[0];
    displayCulbDetailes()

}
displayDetails()



function displayCulbDetailes() {

    var Cartona = `   <div class="col-md-5 plyerss ">
    
                <img src="${playerData.strRender}" class="w-100 img_detiles player_img " alt="${playerData.strPlayer}">
            </div>
            <div class="col-md-7">
                <h4 class="h2 name_club">${playerData.strPlayer}</h4>
              <p class="desc_caption"> ${playerData.strDescriptionEN.split(/\s+/).slice(0, 50).join(' ')}</p>
                <p class="desc_caption"><b>Team: </b>${playerData.strTeam}</p>
                <p class="desc_caption"><b>Nationality: </b>${playerData.strNationality}</p>
                <p class="desc_caption"><b>Position: </b>${playerData.strPosition}</p>
                <p class="desc_caption"><b>FormedYear: </b>${playerData.dateBorn}</p>
                <p class="desc_caption"><b>  market worth: </b>${playerData.strWage}</p>


                <div class="icons_detiles">
                     <a href="https://${playerData.strInstagram}">   <i class="fa-brands fa-instagram icon_social_s_g"></i></a>  
                   <a href="https://${playerData.strTwitter}">   <i class="fa-brands fa-twitter icon_social_f_w "></i></a>  
                </div>
              
            </div>
`
    document.getElementById('playersDetailes').innerHTML = Cartona;
}