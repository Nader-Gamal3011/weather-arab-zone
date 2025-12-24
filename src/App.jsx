
import { useEffect, useState } from 'react';

// Material UI Import 

import { createTheme, ThemeProvider } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';


// IMPORT FILES TO STYLES


import './index.css'


// Anther Libararies

import { PropagateLoader } from "react-spinners";

import axios from 'axios';

import moment from "moment";

import "moment/dist/locale/ar";

import { useTranslation } from 'react-i18next';

moment.locale("ar");



const theme = createTheme({
  typography: {
    fontFamily:["IMB"]
  }
})



const arabCities = [
  { key: "cairo", country: "مصر", capital: "القاهرة", lat: 30.0333, lon: 31.2333 },
  { key: "riyadh", country: "السعودية", capital: "الرياض", lat: 24.7136, lon: 46.6753 },
  { key: "abu_dhabi", country: "الإمارات", capital: "أبو ظبي", lat: 24.4539, lon: 54.3773 },
  { key: "doha", country: "قطر", capital: "الدوحة", lat: 25.2854, lon: 51.5310 },
  { key: "kuwait", country: "الكويت", capital: "الكويت", lat: 29.3759, lon: 47.9774 },
  { key: "manama", country: "البحرين", capital: "المنامة", lat: 26.2285, lon: 50.5860 },
  { key: "muscat", country: "عُمان", capital: "مسقط", lat: 23.5880, lon: 58.3829 },
  { key: "baghdad", country: "العراق", capital: "بغداد", lat: 33.3152, lon: 44.3661 },
  { key: "damascus", country: "سوريا", capital: "دمشق", lat: 33.5138, lon: 36.2765 },
  { key: "beirut", country: "لبنان", capital: "بيروت", lat: 33.8938, lon: 35.5018 },
  { key: "amman", country: "الأردن", capital: "عمّان", lat: 31.9539, lon: 35.9106 },
  { key: "jerusalem", country: "فلسطين", capital: "القدس", lat: 31.9070, lon: 35.2030 },
  { key: "tripoli", country: "ليبيا", capital: "طرابلس", lat: 32.8872, lon: 13.1913 },
  { key: "tunis", country: "تونس", capital: "تونس", lat: 36.8065, lon: 10.1815 },
  { key: "algiers", country: "الجزائر", capital: "الجزائر", lat: 36.7538, lon: 3.0588 },
  { key: "rabat", country: "المغرب", capital: "الرباط", lat: 34.0209, lon: -6.8416 },
  { key: "nouakchott", country: "موريتانيا", capital: "نواكشوط", lat: 18.0783, lon: -15.9740 },
  { key: "khartoum", country: "السودان", capital: "الخرطوم", lat: 15.5007, lon: 32.5599 },
  { key: "mogadishu", country: "الصومال", capital: "مقديشو", lat: 2.0469, lon: 45.3182 },
  { key: "djibouti", country: "جيبوتي", capital: "جيبوتي", lat: 11.8251, lon: 42.5903 },
  { key: "moroni", country: "جزر القمر", capital: "موروني", lat: -11.7022, lon: 43.2551 }
];




export default function App() {





  const { t, i18n } = useTranslation();

  const [temp, setTemp] = useState({
    number: null,
    min: null,
    max: null,
    icon: null,
    description:null
  });

  const [selectCity, setSelectCity] = useState({
    lat: 30.0333, 
    lon: 31.2333,
    city : "cairo"
  })


  const [dateAndTime, setDateAndTime] = useState("");


  const [locale, setLocale] = useState("en");


  const [loading, setLoading] = useState(false);



  let cancelAxios = null;
  

  useEffect(() => {
    i18n.changeLanguage("en")
  }, [])





  // EVENT CLICK

  function handleLanguageClick() {
    if (locale == "en") {
      setLocale("ar")
      i18n.changeLanguage("ar")
      moment.locale("ar");
    } else {
      setLocale("en")
      i18n.changeLanguage("en")
      moment.locale("en");
    }
    setDateAndTime(moment().format('MMMM Do YYYY | h:mm:ss a'))
  }


  useEffect(() => {

    setLoading(true);


    setDateAndTime(moment().format('MMMM Do YYYY | h:mm:ss a'))


// Make a request for a user with a given ID
axios.get(
  `https://api.openweathermap.org/data/2.5/weather?lat=${selectCity.lat}&lon=${selectCity.lon}&appid=d4532e613611ddc9855d9b949a6cd7fa`,
  {
  cancelToken: new axios.CancelToken((c) => {
    cancelAxios = c;
    })
  }).then(function (response) {


    setLoading(false);
    
    // handle success

    const celsius = Math.round(response.data.main.temp - 272.15);
    const min = Math.round(response.data.main.temp_min - 272.15);
    const max = Math.round(response.data.main.temp_max - 272.15);

    const description = response.data.weather[0].description

    const icon = `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`

    setTemp({
      number: celsius,
      min: min,
      max: max,
      icon: icon,
      description: description
    }); 

  })
  .catch(function (error) {
    // handle error
    console.log(error);
  })
    
    return () => {
      cancelAxios();
    }
  }, [selectCity])

function handelChange(event) {
  const cityName = event.target.value;
  const city = arabCities.find((city) => city.key === cityName);
  setSelectCity({ lat: city.lat, lon: city.lon, city: city.key });
}

  return (
    <ThemeProvider theme={theme}>
        <div >
        <Container maxWidth="sm" >
          <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column"}}>
            <select style={{width:"100%", padding:"10px", marginBottom:"10px", direction:"rtl"}} onChange={handelChange }>
              <option disabled>{t("app.selectCity")}</option>
              {arabCities.map((city) => {
                return <option value={city.key} key={city.key}>{city.capital} — {city.country}</option>
              })}
            </select>
            <div className="card" style={{ width:"100%", background: "rgb(27 52 91 / 36%)", color:"white" , borderRadius:"8px", boxShadow: "0px 11px 1px rgba(0, 0, 0, ,0.05)", direction: locale == "en" ? "ltr" :"rtl" }}>
            <div className="card-header" style={{display:"flex", direction:"rtl", justifyContent:"start", alignItems:"end"}}>
                <Typography variant="h2" style={{ marginRight: "20px" }}>{t(`cities.${selectCity.city}`)}</Typography>
                <Typography variant="h5" style={{ marginRight: "20px" }}>{ dateAndTime}</Typography>
            </div>
            <hr />
            <div className="card-body" style={{display:"flex", justifyContent:"space-around", alignItems:"center", direction: locale == "en" ? "ltr" :"rtl"}}>
              <div className="card-body-temp">
                  <div className="card-body-temp-nums" style={{
                    marginBottom: "0", display: "flex", alignItems: "center",
                }}>
                    <Typography variant="h1" style={{ marginBottom: "0" }}>{ temp.number}</Typography>
                  <img src={temp.icon} alt="this url to decription the weather" />
                </div>
                  <Typography variant="h5">
                      {t(`weatherDescriptions.${temp.description}`, temp.description)}
                </Typography>
                  <div style={{margin:"10px 0"}}>
                    <Typography variant="h6">{t("temperature.min")} : {temp.min} | {t("temperature.max")} : {temp.max}</Typography>
                </div>

              </div>
              
                <CloudIcon style={{fontSize:"200px"}}/>
              
            </div>
            </div>
              <div
                style={{
                  width: "100%",
                  marginTop: "10px",
                  display: "flex",
                  justifyContent: locale === "en" ? "flex-start" : "flex-end"
                }}
              >
              <Button variant="text" style={{ color: "white" }} onClick={handleLanguageClick}>{ locale == "en" ? "Arabic" : "انجليزي"}</Button>
            </div>
          </div>
          
        </Container>
        {loading && (
        <div className="loading-overlay">
          <PropagateLoader color="#ffffff" size={30} />
        </div>
      )}
        </div>
    </ThemeProvider>
  )
}
