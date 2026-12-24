import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { RecordData } from "../details";

import { Button, Divider, Grid, Typography } from "@mui/material";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';


import AirplaneInfo from "./AirplaneInfo";
import LodgingInfo from "./LodgingInfo";
import JourneyInfo from "./JourneyInfo";
import { KeyboardArrowLeft } from "@mui/icons-material";

export default function ClassicDetails({data:inputData}:{data:RecordData}) {
  const navigate = useNavigate()
  const [showTopButton, setShowTopButton] = useState(false);

  const scrollToJourney = (journeyIndex: number) => {
    const target = document.getElementById(`journey-day-${journeyIndex}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <Grid container padding={'10px'}>
        <Grid item xs={12} marginBottom={'3rem'}>
          <Button variant="contained" onClick={() => {
          navigate('/');}}>
            <ArrowBackIosIcon></ArrowBackIosIcon>返回
          </Button>
        </Grid>
        <Grid item xs={12} textAlign={'center'}>
          <Typography variant="h4">{inputData.title}</Typography>
          <Divider />
          <p style={{fontSize: '1.2rem'}}>
            {inputData.date}
          </p>
          <Typography variant="h4" marginTop={10} align="center">地區</Typography>
          <Typography variant="h6" marginTop={3} align="center">{inputData.location}</Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h6" marginTop={10} marginBottom={3} align="center">快速索引</Typography>
          {
            inputData.journey && inputData.journey.length > 0 && (
              <Grid container spacing={1} justifyContent="center" marginBottom={4}>
                {inputData.journey.map((day, i) => (
                  <Grid item key={`journey-jump-${i}`}>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => scrollToJourney(i)}
                    >
                      {day.date} {day.title}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            )
          }
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h4" marginTop={10} align="center">機票</Typography>
          {
            inputData.flight &&
            inputData.flight.map((plane, i) => {
              return (
                <AirplaneInfo key={`flight${i}`} plane={plane} />
              )
            })
          }
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h4" marginTop={10} align="center">住宿</Typography>
          {
            inputData.lodging &&
            inputData.lodging.map((hotel, i) => {
              return(
                <LodgingInfo key={`lodging${i}`} hotel={hotel} />
              )
            })
          }
        </Grid>
        {!!inputData.cost.list?.length && <Grid item xs={12}>
          <Typography variant="h4" marginTop={10} align="center">開支</Typography>
          <ul>{inputData.cost.list.map((item,i) => <li key={i}>{item}</li>)}</ul>
        </Grid>}
        <Grid item xs={12}>
          <Typography variant="h4" marginTop={10} marginBottom={10} align="center">行程</Typography>
          {
            inputData.journey &&
            inputData.journey.map((day, i) => {
              return(
                <JourneyInfo key={`journey${i}`} day={day} id={`journey-day-${i}`} />
              )
            })
          }
        </Grid>
      </Grid>
      {showTopButton && (
        <>
          <Button
            variant="contained"
            onClick={() => { navigate('/'); }}
            style={{ position: 'fixed', left: '20px', bottom: '20px', zIndex: 1000 }}
          >
            <KeyboardArrowLeft />
            {/* 返回 */}
          </Button>
          <Button
            variant="contained"
            onClick={scrollToTop}
            style={{ position: 'fixed', right: '20px', bottom: '20px', zIndex: 1000 }}
          >
            <KeyboardArrowUpIcon />
            回到最上
          </Button>
        </>
      )}
    </>
  );
}
