var statsaved = document.getElementById("stat-saved");
var currentdatetime = document.getElementById("current-datetime");
var navItem = document.querySelectorAll(".nav-item");
var view = document.querySelectorAll(".view");
var globalcountry = document.getElementById("global-country");
var globalcity = document.getElementById("global-city");
var globalsearchbtn= document.getElementById("global-search-btn");
var globalcode;
var countryinfosec = document.getElementById("country-info-sec");
var selecteddestination= document.getElementById("selected-destination");
var countrylocaltime =document.getElementById("country-local-time");
var localtimezone =document.getElementById("local-time-zone");
var holidayscontent = document.getElementById("holidays-content");
var yearglobal=document.getElementById("global-year");
var holidaysview=document.getElementById("innerholiday");
var glovacity = document.getElementById("global-city");
var amountInput = document.getElementById("currency-amount");
var fromSelect = document.getElementById("currency-from");
var toSelect = document.getElementById("currency-to");
var convertBtn = document.getElementById("convert-btn");
var swapBtn = document.getElementById("swap-currencies-btn");

var resultDiv = document.getElementById("currency-result");

// pages
function showView(viewName) {
    // Hide all views
    for (let i = 0; i < view.length; i++) {
        view[i].classList.remove("active");
    }

    // Show target view
    var targetView = document.getElementById(viewName + "-view");
    if (targetView) {
        targetView.classList.add("active");
    }

    // Update nav items
    for (let i = 0; i < navItem.length; i++) {
        navItem[i].classList.remove("active");
        if (navItem[i].dataset.view === viewName) {
            navItem[i].classList.add("active");
        }
    }
}

// ===== NAV CLICK HANDLERS (HASH ROUTING) =====
for (let i = 0; i < navItem.length; i++) {
    navItem[i].addEventListener("click", function (e) {
        e.preventDefault();

        var viewName = this.dataset.view;
        showView(viewName);

        // HASH instead of pushState
        window.location.hash = viewName;
    });
}

// ===== HANDLE BACK / FORWARD =====
window.addEventListener("hashchange", function () {
    var viewName = window.location.hash.replace("#", "");
    if (viewName) showView(viewName);
});

// ===== INITIAL LOAD =====
window.addEventListener("load", function () {
    var viewName = window.location.hash.replace("#", "");
    if (viewName) {
        showView(viewName);
    } else if (navItem.length > 0) {
        showView(navItem[0].dataset.view);
    }
});


async function countries()
{
    var response= await fetch(`https://date.nager.at/api/v3/AvailableCountries`);
    var data = await response.json();
    return(data);
}

async function restcountries(countryCode)
{
    var response= await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
    var data = await response.json();
   return(data);
}


function flag(countryCode) {
  return `https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`;
}

async function Holiday( year, countryCode)
{
    var response= await fetch(   `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`);
    var data = await response.json();
return data;
}

async function LongWeekend( year, countryCode)
{
    var response= await fetch( `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}
`);
    var data = await response.json();
    return(data);
}


async function Weather ()
{
    var response= await fetch( `https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.006&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto
`);
    var data = await response.json();
    return (data);
}

async function suntime() {
    const response = await fetch(
        `https://api.sunrise-sunset.org/json?lat=40.7128&lng=-74.006&date=2026-01-25&formatted=0`
    );

    const data = await response.json();
    return data;
}

//DASHBOARD
function updateTimedynamic() {
  const now = new Date();
  const options = {
    timeZone: "Africa/Cairo",
    weekday: "short", 
    month: "short",   
    day: "2-digit",   
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  };

  const cairoTime = now.toLocaleString("en-US", options);
  currentdatetime.innerHTML = cairoTime;
}
 updateTimedynamic();
setInterval( updateTimedynamic,1000);

 async function displaycountry(){
 var  x = await countries();
 var cartona =` <option selected value="">Select Country</option>`;

 for(let i = 0 ; i<x.length;i++){
cartona+=`
 <option value="${x[i].countryCode}" >${x[i].countryCode}  ${x[i].name}</option>
`
 }
globalcountry.innerHTML=cartona;
}

displaycountry();

 async function displaycity(countryCode){
 var  x = await  restcountries(countryCode);
globalcity.innerHTML=`
    <option value="${x[0].capital[0]}" selected>${x[0].capital[0]}</option>
`;
}

 async function displaysidenation(countryCode)
{
     var  x = await  restcountries(countryCode);
selecteddestination.classList.add("selected-destination");

selecteddestination.innerHTML=`
    <div class="selected-flag" >
                  <img id="selected-country-flag" src="${x[0].flags.png}" alt="${x[0].name.common}">
                </div>
                <div class="selected-info">
                  <span class="selected-country-name" id="selected-country-name">${x[0].name.common}</span>
                  <span class="selected-city-name" id="selected-city-name">•   ${x[0].capital[0]}</span>
                </div>
                <button class="clear-selection-btn" id="clear-selection-btn">
                  <i class="fa-solid fa-xmark"></i>
                </button>
`
}

 globalcountry.addEventListener("change", function () {
    var countryCode = this.value;
    globalcode=this.value;
   displaycity(countryCode);
displaysidenation(countryCode)

});

globalsearchbtn.addEventListener('click',  async function(){
  var  x = await  restcountries(globalcode);
  const borders = x[0].borders
  ? x[0].borders.map(b => `<span class="extra-tag border-tag">${b}</span>`).join("")
  : "<span class='extra-tag'>None</span>";

const languages = x[0].languages
  ? Object.values(x[0].languages).map(lang => `<span class="extra-tag">${lang}</span>`).join("")
  : "<span class='extra-tag'>None</span>";

var key = Object.keys(x[0].currencies)[0];
  
countryinfosec.innerHTML=`<div id="dashboard-country-info-section">
            <div class="section-header">
              <h2><i class="fa-solid fa-flag"></i> Country Information</h2>
            </div>
            <div id="dashboard-country-info" class="dashboard-country-info">
              
              <div class="dashboard-country-header">
<img src="${x[0].flags.png}" alt="${x[0].name.common}" class="dashboard-country-flag">
                <div class="dashboard-country-title">
                  <h3>${x[0].name.common}</h3>
                  <p class="official-name">${x[0].name.official}</p>
                  <span class="region"><i class="fa-solid fa-location-dot"></i> ${x[0].subregion}</span>
                </div>
              </div>
              
              <div class="dashboard-local-time">
                <div class="local-time-display">
                  <i class="fa-solid fa-clock"></i>
                  <span class="local-time-value" id="country-local-time"></span>
                  <span class="local-time-zone" id="local-time-zon" ></span>
                </div>
              </div>
              


              <div class="dashboard-country-grid">
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-building-columns"></i>
                  <span class="label">Capital</span>
                  <span class="value">${x[0].capital ? x[0].capital[0] : "—"}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-users"></i>
                  <span class="label">Population</span>
                  <span class="value">${x[0].population.toLocaleString("de-DE")}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-ruler-combined"></i>
                  <span class="label">Area</span>
                  <span class="value">${x[0].area.toLocaleString("de-DE")}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-globe"></i>
                  <span class="label">Continent</span>
                  <span class="value">${x[0].continents}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-phone"></i>
                  <span class="label">Calling Code</span>
                  <span class="value">+123</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-car"></i>
                  <span class="label">Driving Side</span>
                <span class="value">${x[0].car.side}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-calendar-week"></i>
                  <span class="label">Week Starts</span>
                  <span class="value">${x[0].startOfWeek}</span>
                </div>
              </div>
              
              <div class="dashboard-country-extras">
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                  <div class="extra-tags">
                    <span class="extra-tag">${x[0].currencies[key].name}  (${key}  ${x[0].currencies[key].symbol})</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-language"></i> Languages</h4>
                  <div class="extra-tags">
                    ${languages}
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                  <div class="extra-tags">
                 ${borders}
                  </div>
                </div>
              </div>
              
              <div class="dashboard-country-actions">
                <a href="${x[0].maps.googleMaps}" target="_blank" class="btn-map-link">
                  <i class="fa-solid fa-map"></i> View on Google Maps
                </a>
              </div>
              
            </div>`
 
 const timezone = x[0].timezones[0]; 
  const sign = timezone.includes("+") ? 1 : -1;
  const offset = sign * parseInt(timezone.slice(3, 6), 10);

  function updateTimee() {
    const now = new Date();
    const utc = new Date(now.getTime() + now.getTimezoneOffset() * 60000);
    const local = new Date(utc.getTime() + offset * 60 * 60000);

    const timeStr = local.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });

    document.getElementById("country-local-time").textContent = timeStr;
    document.getElementById("local-time-zon").textContent = timezone;
  }

  updateTimee();           
  setInterval(updateTimee, 1000);


displayholidayss(globalcode, yearglobal.value);
displayweather(globalcode,  yearglobal.value);
displaylongweekend(globalcode, yearglobal.value);
displaysunset(globalcode);
displayevent(globalcode ,glovacity)
}
)

// holidays
 async function displayholidayss(countryCode ,year){
   var  y = await  restcountries(countryCode);
 var x =await Holiday( year, countryCode)
 var t =await flag(countryCode);

 
var cartonaa=``;
for(let i=0 ; i<x.length; i++)
{
cartonaa+=` <div class="holiday-card">
              <div class="holiday-card-header">

                <div class="holiday-date-box">

                <div class="holiday-date-box">
  <span class="day">${new Date(x[i].date).getDate()}</span>
  <span class="month">${new Date(x[i].date).toLocaleString("en-US",{ month:"short" })}</span>
</div>
                </div>
              <button class="holiday-action-btn" data-type="holiday" data-name="${x[i].name}" data-date="${new Date(x[i].date).toLocaleDateString('en-US',{ weekday:'long' })}" data-capital="${y[0].capital[0]}">
    <i class="fa-regular fa-heart"></i>
</button>

              </div>
              <h3>${x[i].localName}</h3>
              <p class="holiday-name">${x[i].name}</p>
              <div class="holiday-card-footer">
                <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${new Date(x[i].date).toLocaleDateString("en-US", { weekday: "long" })}</span>
                <span class="holiday-type-badge">${x[i].types[0]}</span>
              </div>
            </div>
`
}
  holidayscontent.innerHTML= cartonaa;

 

   holidaysview.innerHTML=  `<div class="view-header-icon"><i class="fa-solid fa-calendar-days"></i></div>
            <div class="view-header-content">
              <h2>Public Holidays Explorer</h2>
              <p>Browse public holidays for ${y[0].name.common} and plan your trips around them</p>
            </div>
            <div class="view-header-selection" id="holidays-selection">

              <div class="current-selection-badge">

  
              <img src="${y[0].flags.png}" alt="${y[0].name.common}" class="selection-flag" >           
                   <span> ${y[0].name.common}</span>
                <span class="selection-year">${year}</span>
              </div>
            </div>
               
            `
document.querySelector(".view-header-selection").style.display="block"; 
     

}

//event
async function eventss(countryCode) {
  try {
    const url = `https://app.ticketmaster.com/discovery/v2/events.json?countryCode=${countryCode}&apikey=cOHA4WSfW80WMNXAGtVZAzoYlGtuCMHK`;
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    console.log(data); // optional, for debugging

    // Return events array or empty array if none found
    return data._embedded?.events || [];
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
}


async function displayevent(countryCode ,city)
{

  var events1 = await eventss(countryCode, city);
  var  y = await  restcountries(countryCode);
 console.log(events1);
 
       document.querySelector("#rerererqweqweqw").innerHTML=`     
       <div class="current-selection-badge">
              <img src="${y[0].flags.png}" alt="${y[0].name.common}" class="selection-flag" >           
                   <span> ${y[0].name.common}</span>
                <span class="selection-year">${y[0].name.common}</span>
              </div>`

document.querySelector("#rerererqweqweqw").style.display="block"; 

var box=``;

for (let i = 0; i < events1.length; i++) {

  box+=`
  <div class="event-card">
              <div class="event-card-image">
                <img src="${events1[i].images?.[0]?.url}" alt="${events1[i].name}">
                <span class="event-card-category">${events1[i].classifications[0].segment.name}</span>
               
               
               
                <button class="event-card-save" data-type="event" data-name="${events1[i].name}" data-date="${events1[i].dates.start.localDate}" data-capital="${events1[i]._embedded.venues[0].name}"><i class="fa-regular fa-heart"></i></button>
              </div>

              <div class="event-card-body">
                <h3>${events1[i].name}</h3>
                <div class="event-card-info">
                  <div><i class="fa-regular fa-calendar"></i>${events1[i].dates.start.localDate}</div>
                  <div><i class="fa-solid fa-location-dot"></i>${events1[i]._embedded.venues[0].name}</div>
                </div>
                <div class="event-card-footer">
                  <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
                  <a href="#" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
                </div>
              </div>
            </div>
 `
}

document.getElementById("events-content").innerHTML=box;


}





//displayweather
          async function displayweather(countryCode, year) {
               var  y = await  restcountries(countryCode);
               var wheaterdata = await Weather();
document.getElementById("wheatherrrrr").innerHTML= `<div class="view-header-icon"><i class="fa-solid fa-cloud-sun"></i></div>
            <div class="view-header-content">
              <h2>Weather Forecast</h2>

                 <p>Check 7-day weather forecasts for ${y[0].name.common}</p>
            </div>

           <div class="view-header-selection" id="qweqweq">
              <div class="current-selection-badge">
              
              <img src="${y[0].flags.png}" alt="${y[0].name.common}" class="selection-flag">

                <span> ${y[0].name.common}</span>
                <span class="selection-city">${y[0].name.common}</span>
              </div>
            </div>
               
            `

document.querySelector("#qweqweq").style.display="block"; 

const today = new Date();

const formatted = today.toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric"
});

const weatherText = {
    0: "Clear sky",

    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",

    45: "Fog",
    48: "Depositing rime fog",

    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",

    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",

    71: "Slight snowfall",
    73: "Moderate snowfall",
    75: "Heavy snowfall",

    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",

    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Severe thunderstorm with hail"
  };


document.getElementById("wheathq").innerHTML= `
  <div class="weather-location">
                <i class="fa-solid fa-location-dot"></i>
                <span>${y[0].name.common}</span>
                <span class="weather-time">${formatted}</span>
              </div>
              
              <div class="weather-hero-main">
                <div class="weather-hero-left">
                  <div class="weather-hero-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="weather-hero-temp">
                    <span class="temp-value">${wheaterdata.current.temperature_2m}</span>
                    <span class="temp-unit">°C</span>
                  </div>
                </div>
                <div class="weather-hero-right">
                  <div class="weather-condition">${weatherText[wheaterdata.current.weather_code]}</div>
                  <div class="weather-feels">feeks like${wheaterdata.current.apparent_temperature}</div>
                  <div class="weather-high-low">
                    <span class="high"><i class="fa-solid fa-arrow-up"></i> ${wheaterdata.daily.temperature_2m_max[0]}</span>
                    <span class="low"><i class="fa-solid fa-arrow-down"></i> ${wheaterdata.daily.temperature_2m_min[0]}</span>
                  </div>
                </div>
              </div>
`;

document.querySelector(".weather-details-grid").innerHTML=`
  <div class="weather-detail-card">
                <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Humidity</span>
                  <span class="detail-value">${wheaterdata.current.relative_humidity_2m}%</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Wind</span>
                  <span class="detail-value">${wheaterdata.current.wind_speed_10m} km/h</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
                <div class="detail-info">
                  <span class="detail-label">UV Index</span>
                  <span class="detail-value">6</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Precipitation</span>
                  <span class="detail-value">0%</span>
                </div>
              </div>
`


document.querySelector(".hourly-scroll").innerHTML=`

  <div class="hourly-item now">
                  <span class="hourly-time">Now</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">22°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">10 AM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">23°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">11 AM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">24°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">12 PM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">25°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">1 PM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">25°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">2 PM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-cloud-sun"></i></div>
                  <span class="hourly-temp">24°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">3 PM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-cloud-sun"></i></div>
                  <span class="hourly-temp">23°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">4 PM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-cloud"></i></div>
                  <span class="hourly-temp">21°</span>
                </div>

`

          }



//long weekend

     async function displaylongweekend(countryCode, year) {
               var  y = await  restcountries(countryCode);
               var LongWeekenddata = await LongWeekend( year, countryCode)
              var box =``;
              const options = { month: "short", day: "numeric", year: "numeric" };




document.querySelector("#qwasdaasd").innerHTML=`
  <img id="selected-country-flag" src="${y[0].flags.png}" alt="${y[0].name.common}">
                <span>${y[0].name.common}</span>
                <span class="selection-year">${year}</span>
`
document.querySelector("#qqq123").style.display="block"; 

               for(let i =0 ; i<LongWeekenddata.length;i++)
              {
                const startDate = new Date(LongWeekenddata[i].startDate );

const endDate = new Date(LongWeekenddata[i].endDate);

   const badgeClass = LongWeekenddata[i].needBridgeDay ? "success" : "warning";

        const bridgeMsg = LongWeekenddata[i].needBridgeDay
            ? `<div class="lw-bridge-msg success">
                   <i class="fa-solid fa-circle-check"></i>
                   No extra days off needed!
               </div>`
            : `<div class="lw-bridge-msg warning">
                   <i class="fa-solid fa-circle-info"></i>
                   Requires taking a bridge day off
               </div>`;

          
               box+=`<div class="lw-card">
              <div class="lw-card-header">
                <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${LongWeekenddata[i].dayCount } Days</span>
                <button class="holiday-action-btn" data-type="longweekend" data-name="Long Weekend #${i+1}" data-date="$${startDate.toLocaleDateString("en-US", options)} - ${endDate.toLocaleDateString("en-US", options)}" data-capital="${y[0].capital[0]}"><i class="fa-regular fa-heart"></i></button>
              </div>
              <h3>Long Weekend #${i+1}</h3>
              <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${startDate.toLocaleDateString("en-US", options)} - ${endDate.toLocaleDateString("en-US", options)}</div>
              <div class="lw-info-box ${badgeClass} ">  ${bridgeMsg}  </div>
              <div class="lw-days-visual">
                <div class="lw-day"><span class="name">Wed</span><span class="num">7</span></div>
                <div class="lw-day"><span class="name">Thu</span><span class="num">8</span></div>
                <div class="lw-day weekend"><span class="name">Fri</span><span class="num">9</span></div>
                <div class="lw-day weekend"><span class="name">Sat</span><span class="num">10</span></div>
              </div>
            </div>`
              }

          document.getElementById("lw-content").innerHTML=box;
              
              }



//sun times
 async function displaysunset(countryCode)
 {

     var  x = await  restcountries(countryCode);
     var  y= await suntime();

     document.getElementById("suntimelol").innerHTML=`
    <img src="${x[0].flags.png}" alt="${x[0].name.common}" class="selection-flag">

     <span>${x[0].name.common}</span>
     <span class="selection-city"> ${x[0].capital[0]}</span>

     `
document.querySelector("#qwertyu").style.display="block"; 
     


const dateObj = new Date();

const fullDate = dateObj.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
});

const dayName = dateObj.toLocaleDateString("en-US", {
    weekday: "long"
});
function formatTime(isoStr) {
  const date = new Date(isoStr);
  return date.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });
}

    const hours = Math.floor(y.results.day_length / 3600);
    const minutes = Math.floor((y.results.day_length % 3600) / 60);

document.querySelector("#sun-times-content").innerHTML=`
     
      <div class="sun-main-header">
        <div class="sun-location">
 <h2><i class="fa-solid fa-location-dot"></i> ${x[0].capital[0]}</h2>
          <p>Sun times for your selected location</p>
        </div>
        <div class="sun-date-display">
             <div class="date">${fullDate}</div>
            <div class="day">${dayName}</div>
        </div>
      </div>
   </div>

              <div class="sun-times-grid">
                <div class="sun-time-card dawn">
                  <div class="icon"><i class="fa-solid fa-moon"></i></div>
                  <div class="label">Dawn</div>
                  <div class="time">${formatTime(y.results.civil_twilight_begin)} </div>
                  <div class="sub-label">Civil Twilight</div>
                </div>
                <div class="sun-time-card sunrise">
                  <div class="icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="label">Sunrise</div>
                  <div class="time">${formatTime(y.results.sunrise)}  </div>
                  <div class="sub-label">Golden Hour Start</div>
                </div>
                <div class="sun-time-card noon">
                  <div class="icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="label">Solar Noon</div>
                  <div class="time">${formatTime(y.results.solar_noon)} </div>
                  <div class="sub-label">Sun at Highest</div>
                </div>
                <div class="sun-time-card sunset">
                  <div class="icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="label">Sunset</div>
                  <div class="time">${formatTime(y.results.sunset)} </div>
                  <div class="sub-label">Golden Hour End</div>
                </div>
                <div class="sun-time-card dusk">
                  <div class="icon"><i class="fa-solid fa-moon"></i></div>
                  <div class="label">Dusk</div>
                  <div class="time">${formatTime(y.results.civil_twilight_end)} </div>
                  <div class="sub-label">Civil Twilight</div>
                </div>
                <div class="sun-time-card daylight">
                  <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
                  <div class="label">Day Length</div>
                  <div class="time">${hours}h  ${minutes} m</div>
                  <div class="sub-label">Total Daylight</div>
                </div>
              </div>


                
   <div class="day-length-card">
              <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
              <div class="day-progress">
                <div class="day-progress-bar">
                  <div class="day-progress-fill" style="width: 44.6%"></div>
                </div>
              </div>
              <div class="day-length-stats">
                <div class="day-stat">
                  <div class="value">9h 56 m</div>
                  <div class="label">Daylight</div>
                </div>
                <div class="day-stat">
                  <div class="value">41.6%</div>
                  <div class="label">of 24 Hours</div>
                </div>
                <div class="day-stat">
                  <div class="value">14h 4m</div>
                  <div class="label">Darkness</div>
                </div>
              </div>
         
              `
 }




async function displaycurrency() {

    const res = await fetch(`https://v6.exchangerate-api.com/v6/affc08766d1136f10afb8388/latest/USD`);
    const data = await res.json();
    const rates = data.conversion_rates;



  for (let i = 0; i < Object.keys(data.conversion_rates).length; i++) {

  
    const optionFrom = document.createElement("option");
    optionFrom.value = Object.keys(data.conversion_rates)[i];
    optionFrom.text = Object.keys(data.conversion_rates)[i];
    fromSelect.appendChild(optionFrom);

    const optionTo = document.createElement("option");
    optionTo.value = Object.keys(data.conversion_rates)[i];
    optionTo.text = Object.keys(data.conversion_rates)[i];
    toSelect.appendChild(optionTo);
}
  

 const amount = parseFloat(amountInput.value);
    const from = fromSelect.value;
    const to   = toSelect.value;

    if (isNaN(amount)) {
        resultDiv.innerHTML = `<p>Please enter a valid amount.</p>`;
        return;
    }
    const amountInUSD = amount / rates[from];
    const convertedAmount = amountInUSD * rates[to];
    const exchangeRate = rates[to] / rates[from];


    resultDiv.innerHTML = `
        <div class="conversion-display">
            <div class="conversion-from">
                <span class="amount">${amount.toFixed(2)}</span>
                <span class="currency-code">${from}</span>
            </div>
            <div class="conversion-equals"><i class="fa-solid fa-equals"></i></div>
            <div class="conversion-to">
                <span class="amount">${convertedAmount.toFixed(2)}</span>
                <span class="currency-code">${to}</span>
            </div>
        </div>
        <div class="exchange-rate-info">
            <p>1 ${from} = ${exchangeRate.toFixed(4)} ${to}</p>
            <small>Last updated: ${new Date(data.time_last_update_utc).toLocaleDateString()}</small>
        </div>
    `;




const currencies = [
  { code: "EUR", name: "Euro", rate: 0.8355, flag: "https://flagcdn.com/w40/eu.png" },
  { code: "GBP", name: "British Pound", rate: 0.7247, flag: "https://flagcdn.com/w40/gb.png" },
  { code: "EGP", name: "Egyptian Pound", rate: 46.9486, flag: "https://flagcdn.com/w40/eg.png" },
  { code: "AED", name: "UAE Dirham", rate: 3.6725, flag: "https://flagcdn.com/w40/ae.png" },
  { code: "SAR", name: "Saudi Riyal", rate: 3.75, flag: "https://flagcdn.com/w40/sa.png" },
  { code: "JPY", name: "Japanese Yen", rate: 153.136, flag: "https://flagcdn.com/w40/jp.png" },
  { code: "CAD", name: "Canadian Dollar", rate: 1.3559, flag: "https://flagcdn.com/w40/ca.png" },
  { code: "INR", name: "Indian Rupee", rate: 92.0077, flag: "https://flagcdn.com/w40/in.png" }
];




const container = document.getElementById("popular-currencies");

let html = '';
currencies.forEach(cur => {
  html += `
    <div class="popular-currency-card">
      <img src="${cur.flag}" alt="${cur.code}" class="flag">
      <div class="info">
        <div class="code">${cur.code}</div>
        <div class="name">${cur.name}</div>
      </div>
      <div class="rate">${cur.rate}</div>
    </div>
  `;
});

container.innerHTML = html;


}
displaycurrency()

convertBtn.addEventListener("click",  displaycurrency);

swapBtn.addEventListener("click", () => {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
    displaycurrency(); 
});


























//mysaved


let savedPlans = JSON.parse(localStorage.getItem('savedPlans')) || [];
let filteredPlans = [...savedPlans];


const filterButtons = document.querySelectorAll(".plan-filter");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    filterPlans(btn.dataset.filter);
  });
});


function filterPlans(type) {
  if (type === "all") {
    filteredPlans = [...savedPlans];
  } else {
    filteredPlans = savedPlans.filter(plan => plan.type === type);
  }

  displayMySavedPlans();
}


function savePlan(type, details) {
  const exists = savedPlans.some(plan =>
    plan.type === type &&
    plan.name === details.name &&
    plan.datee === details.datee &&
    plan.capital === details.capital
  );

  if (exists) {
    console.log("This plan is already saved!");
    return;
  }

  const newPlan = {
    id: Date.now(),
    type,
    name: details.name,
    datee: details.datee,
    capital: details.capital
  };

  savedPlans.push(newPlan);
  localStorage.setItem("savedPlans", JSON.stringify(savedPlans));

  filterPlans(document.querySelector(".plan-filter.active")?.dataset.filter || "all");
}


document.addEventListener("click", e => {
  const btn =
    e.target.closest(".event-card-save") ||
    e.target.closest(".holiday-action-btn");

  if (!btn) return;

  savePlan(btn.dataset.type, {
    name: btn.dataset.name,
    datee: btn.dataset.date,
    capital: btn.dataset.capital
  });
});


function removePlan(id) {
  savedPlans = savedPlans.filter(plan => plan.id !== id);
  localStorage.setItem("savedPlans", JSON.stringify(savedPlans));

  filterPlans(document.querySelector(".plan-filter.active")?.dataset.filter || "all");
}

document.querySelector(".btn-white-outline")?.addEventListener("click", () => {
  savedPlans = [];
  filteredPlans = [];
  localStorage.setItem("savedPlans", JSON.stringify(savedPlans));
  displayMySavedPlans();
});


document.addEventListener("click", e => {
  const btn = e.target.closest(".btn-plan-remove");
  if (!btn) return;

  removePlan(Number(btn.dataset.id));
});


function displayMySavedPlans() {

  document.querySelector("#filter-all-count").textContent = savedPlans.length;
  document.querySelector("#filter-holiday-count").textContent =
    savedPlans.filter(p => p.type === "holiday").length;
  document.querySelector("#filter-event-count").textContent =
    savedPlans.filter(p => p.type === "event").length;
  document.querySelector("#filter-lw-count").textContent =
    savedPlans.filter(p => p.type === "longweekend").length;
  document.querySelector("#stat-saved").textContent = savedPlans.length;

  const container = document.querySelector("#plans-content");


  if (savedPlans.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
        <h3>No Saved Plans Yet</h3>
        <p>Start exploring and save holidays, events, or long weekends you like!</p>
      </div>`;
    return;
  }

  
  let box = "";
  filteredPlans.forEach(plan => {
    box += `
      <div class="plan-card">
        <span class="plan-card-type ${plan.type}">${plan.type}</span>

        <div class="plan-card-content">
          <h4>${plan.name}</h4>

          <div class="plan-card-details">
            <div><i class="fa-regular fa-calendar"></i> ${plan.datee}</div>
            <div><i class="fa-solid fa-location-dot"></i> ${plan.capital}</div>
          </div>

          <div class="plan-card-actions">
            <button class="btn-plan-remove" data-id="${plan.id}">
              <i class="fa-solid fa-trash"></i> Remove
            </button>
          </div>
        </div>
      </div>`;
  });

  container.innerHTML = box;
}

filterPlans("all");
