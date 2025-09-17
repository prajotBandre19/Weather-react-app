import React, { use, useEffect, useRef, useState } from 'react'
import './Weather.css' 
import Search from '../assets/search.png'
import wind from '../assets/wind.png'
import snow from '../assets/snow.png'
import rain from '../assets/rain.png'
import drizzle from '../assets/drizzle.png'
import humidity from '../assets/humidity.png'
import cloud from '../assets/cloud.png'
import clear from '../assets/cloud.png'
function Weather() {
    const[weatherdata,setWeatherdata]=useState(false) 
    const[error,setError]=useState(null)
    const inputref=useRef()


    const allicons={
        '01d':clear,
        '01n':clear,
        '02d':cloud,
        '02n':cloud,
        '03d':cloud,
        '03n':cloud,
        '04d':drizzle,
        '04n':drizzle,
        '09d':rain,
        '09n':rain,
        '10d':rain,
        '10n':rain,
        '13d':snow,
        '13n':snow,
    }

    const search=async(city)=>{
        try{
            const api_key='Your-api-key'
            const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`

            const response=await fetch(url);
            
            if (!response.ok) {
        const errorData = await response.json(); // { cod: "404", message: "city not found" }
        throw errorData; // throw custom error
      }

            const data=await response.json();
            console.log(data)
            const icon=allicons[data.weather[0].icon] || clear;
            setWeatherdata({
                humidity:data.main.humidity,
                windspeed:data.wind.speed,
                temperature:Math.floor(data.main.temp),
                location:data.name,
                icon:icon

            })
        }catch(errorData){

            setError({
                code:errorData.cod,
                message:errorData.message
            })
            alert(error.message)

        }
    }
    useEffect(()=>{
        search()

    },[])
  return (
    <>
    <div className='Container'>
        <div className='search-bar'>
        <input  ref={inputref} type='text' id='city' placeholder='Enter city'/>
        <img src={Search} alt='search' onClick={()=>search(inputref.current.value)}/>
        </div>

        <img src={weatherdata.icon} alt='img' className='weather-icon'/>
        <p className='temp'>{weatherdata.temperature}<sup>o</sup>C</p>
        <p className='location'>{weatherdata.location}</p>

        <div className='weather-data'>
            <div className='col'>
                <img src={humidity} alt=''/>
                <div>
                    <p>{weatherdata.humidity} %</p>
                    <span>Humidity</span>
                </div>
            </div>

            <div className='col'>
                <img src={wind} alt=''/>
                <div>
                    <p>{weatherdata.windspeed} km/h</p>
                    <span>wind speed</span>
                </div>
            </div>
        </div>
    </div>


      
    </>
  )
}

export default Weather
