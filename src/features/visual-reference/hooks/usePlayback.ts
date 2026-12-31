'use client';
import {useEffect,useState} from 'react';
export function usePlayback(index:number,count:number,go:(index:number)=>void){const [playing,setPlaying]=useState(true),[auto,setAuto]=useState(false),[speed,setSpeed]=useState(1);useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)setPlaying(false)},[]);useEffect(()=>{if(!auto||!playing||index>=count-1)return;const timer=setTimeout(()=>go(index+1),8500/speed);return()=>clearTimeout(timer)},[auto,playing,index,count,speed,go]);return {playing,setPlaying,auto,setAuto,speed,setSpeed}}
