const adamAudioFile_1 = document.getElementById("Adam__audio");
let adamPlayButtonSvg_1 = document.getElementById("Adam__svg");
var adamIsPlaying_1 = false;
function adamTogglePlay_1() {
  adamIsPlaying_1 ? adamAudioFile_1.pause() : adamAudioFile_1.play();
}

adamAudioFile_1.onplaying = function () {
  adamIsPlaying_1 = true;
  adamPlayButtonSvg_1.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
adamAudioFile_1.onpause = function () {
  adamIsPlaying_1 = false;
  adamPlayButtonSvg_1.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
adamAudioFile_1.onended = function () {
  adamIsPlaying_1 = false;
  adamPlayButtonSvg_1.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const aliceAudioFile_2 = document.getElementById("alice__audio");
let alicePlayButtonSvg_2 = document.getElementById("alice__svg");
var aliceIsPlaying_2 = false;
function aliceTogglePlay_2() {
  aliceIsPlaying_2 ? aliceAudioFile_2.pause() : aliceAudioFile_2.play();
}

aliceAudioFile_2.onplaying = function () {
  aliceIsPlaying_2 = true;
  alicePlayButtonSvg_2.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
aliceAudioFile_2.onpause = function () {
  aliceIsPlaying_2 = false;
  alicePlayButtonSvg_2.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
aliceAudioFile_2.onended = function () {
  aliceIsPlaying_2 = false;
  alicePlayButtonSvg_2.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const antoniAudioFile_3 = document.getElementById("antoni__audio");
let antoniPlayButtonSvg_3 = document.getElementById("antoni__svg");
var antoniIsPlaying_3 = false;
function antoniTogglePlay_3() {
  antoniIsPlaying_3 ? antoniAudioFile_3.pause() : antoniAudioFile_3.play();
}

antoniAudioFile_3.onplaying = function () {
  antoniIsPlaying_3 = true;
  antoniPlayButtonSvg_3.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
antoniAudioFile_3.onpause = function () {
  antoniIsPlaying_3 = false;
  antoniPlayButtonSvg_3.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
antoniAudioFile_3.onended = function () {
  antoniIsPlaying_3 = false;
  antoniPlayButtonSvg_3.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const arnoldAudioFile_4 = document.getElementById("arnold__audio");
let arnoldPlayButtonSvg_4 = document.getElementById("arnold__svg");
var arnoldIsPlaying_4 = false;
function arnoldTogglePlay_4() {
  arnoldIsPlaying_4 ? arnoldAudioFile_4.pause() : arnoldAudioFile_4.play();
}

arnoldAudioFile_4.onplaying = function () {
  arnoldIsPlaying_4 = true;
  arnoldPlayButtonSvg_4.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
arnoldAudioFile_4.onpause = function () {
  arnoldIsPlaying_4 = false;
  arnoldPlayButtonSvg_4.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
arnoldAudioFile_4.onended = function () {
  arnoldIsPlaying_4 = false;
  arnoldPlayButtonSvg_4.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const billIsAudioFile_5 = document.getElementById("bill__audio");
let billIsPlayButtonSvg_5 = document.getElementById("bill__svg");
var billIsIsPlaying_5 = false;
function billTogglePlay_5() {
  billIsIsPlaying_5 ? billIsAudioFile_5.pause() : billIsAudioFile_5.play();
}

billIsAudioFile_5.onplaying = function () {
  billIsIsPlaying_5 = true;
  billIsPlayButtonSvg_5.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
billIsAudioFile_5.onpause = function () {
  billIsIsPlaying_5 = false;
  billIsPlayButtonSvg_5.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
billIsAudioFile_5.onended = function () {
  billIsIsPlaying_5 = false;
  billIsPlayButtonSvg_5.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const brainIsAudioFile_6 = document.getElementById("brain__audio");
let brainIsPlayButtonSvg_6 = document.getElementById("brain__svg");
var brainIsPlaying_6 = false;
function brainTogglePlay_6() {
  brainIsPlaying_6 ? brainIsAudioFile_6.pause() : brainIsAudioFile_6.play();
}

brainIsAudioFile_6.onplaying = function () {
  brainIsPlaying_6 = true;
  brainIsPlayButtonSvg_6.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
brainIsAudioFile_6.onpause = function () {
  brainIsPlaying_6 = false;
  brainIsPlayButtonSvg_6.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
brainIsAudioFile_6.onended = function () {
  brainIsPlaying_6 = false;
  brainIsPlayButtonSvg_6.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const charlieIsAudioFile_7 = document.getElementById("charlie__audio");
let charlieIsPlayButtonSvg_7 = document.getElementById("charlie__svg");
var charlieIsPlaying_7 = false;
function charlieTogglePlay_7() {
  charlieIsPlaying_7
    ? charlieIsAudioFile_7.pause()
    : charlieIsAudioFile_7.play();
}

charlieIsAudioFile_7.onplaying = function () {
  charlieIsPlaying_7 = true;
  charlieIsPlayButtonSvg_7.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
charlieIsAudioFile_7.onpause = function () {
  charlieIsPlaying_7 = false;
  charlieIsPlayButtonSvg_7.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
charlieIsAudioFile_7.onended = function () {
  charlieIsPlaying_7 = false;
  charlieIsPlayButtonSvg_7.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const charlotteIsAudioFile_8 = document.getElementById("charlotte__audio");
let charlotteIsPlayButtonSvg_8 = document.getElementById("charlotte__svg");
var charlotteIsPlaying_8 = false;
function charlotteTogglePlay_8() {
  charlotteIsPlaying_8
    ? charlotteIsAudioFile_8.pause()
    : charlotteIsAudioFile_8.play();
}

charlotteIsAudioFile_8.onplaying = function () {
  charlotteIsPlaying_8 = true;
  charlotteIsPlayButtonSvg_8.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
charlotteIsAudioFile_8.onpause = function () {
  charlotteIsPlaying_8 = false;
  charlotteIsPlayButtonSvg_8.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
charlotteIsAudioFile_8.onended = function () {
  charlotteIsPlaying_8 = false;
  charlotteIsPlayButtonSvg_8.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const chrisIsAudioFile_9 = document.getElementById("chris__audio");
let chrisIsPlayButtonSvg_9 = document.getElementById("chris__svg");
var chrisIsPlaying_9 = false;
function chrisTogglePlay_9() {
  chrisIsPlaying_9 ? chrisIsAudioFile_9.pause() : chrisIsAudioFile_9.play();
}

chrisIsAudioFile_9.onplaying = function () {
  chrisIsPlaying_9 = true;
  chrisIsPlayButtonSvg_9.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
chrisIsAudioFile_9.onpause = function () {
  chrisIsPlaying_9 = false;
  chrisIsPlayButtonSvg_9.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
chrisIsAudioFile_9.onended = function () {
  chrisIsPlaying_9 = false;
  chrisIsPlayButtonSvg_9.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const clydeIsAudioFile_10 = document.getElementById("clyde__audio");
let clydeIsPlayButtonSvg_10 = document.getElementById("clyde__svg");
var clydeIsPlaying_10 = false;
function clydeTogglePlay_10() {
  clydeIsPlaying_10 ? clydeIsAudioFile_10.pause() : clydeIsAudioFile_10.play();
}

clydeIsAudioFile_10.onplaying = function () {
  clydeIsPlaying_10 = true;
  clydeIsPlayButtonSvg_10.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
clydeIsAudioFile_10.onpause = function () {
  clydeIsPlaying_10 = false;
  clydeIsPlayButtonSvg_10.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
clydeIsAudioFile_10.onended = function () {
  clydeIsPlaying_10 = false;
  clydeIsPlayButtonSvg_10.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const danielIsAudioFile_11 = document.getElementById("daniel__audio");
let danielIsPlayButtonSvg_11 = document.getElementById("daniel__svg");
var danielIsPlaying_11 = false;
function danielTogglePlay_11() {
  danielIsPlaying_11
    ? danielIsAudioFile_11.pause()
    : danielIsAudioFile_11.play();
}

danielIsAudioFile_11.onplaying = function () {
  danielIsPlaying_11 = true;
  danielIsPlayButtonSvg_11.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
danielIsAudioFile_11.onpause = function () {
  danielIsPlaying_11 = false;
  danielIsPlayButtonSvg_11.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
danielIsAudioFile_11.onended = function () {
  danielIsPlaying_11 = false;
  danielIsPlayButtonSvg_11.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const daveIsAudioFile_12 = document.getElementById("dave__audio");
let daveIsPlayButtonSvg_12 = document.getElementById("dave__svg");
var daveIsPlaying_12 = false;
function daveTogglePlay_12() {
  daveIsPlaying_12 ? daveIsAudioFile_12.pause() : daveIsAudioFile_12.play();
}

daveIsAudioFile_12.onplaying = function () {
  daveIsPlaying_12 = true;
  daveIsPlayButtonSvg_12.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
daveIsAudioFile_12.onpause = function () {
  daveIsPlaying_12 = false;
  daveIsPlayButtonSvg_12.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
daveIsAudioFile_12.onended = function () {
  daveIsPlaying_12 = false;
  daveIsPlayButtonSvg_12.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const domiIsAudioFile_13 = document.getElementById("domi__audio");
let domiIsPlayButtonSvg_13 = document.getElementById("domi__svg");
var domiIsPlaying_13 = false;
function domiTogglePlay_13() {
  domiIsPlaying_13 ? domiIsAudioFile_13.pause() : domiIsAudioFile_13.play();
}

domiIsAudioFile_13.onplaying = function () {
  domiIsPlaying_13 = true;
  domiIsPlayButtonSvg_13.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
domiIsAudioFile_13.onpause = function () {
  domiIsPlaying_13 = false;
  domiIsPlayButtonSvg_13.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
domiIsAudioFile_13.onended = function () {
  domiIsPlaying_13 = false;
  domiIsPlayButtonSvg_13.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const dorothyIsAudioFile_14 = document.getElementById("dorothy__audio");
let dorothyIsPlayButtonSvg_14 = document.getElementById("dorothy__svg");
var dorothyIsPlaying_14 = false;
function dorothyTogglePlay_14() {
  dorothyIsPlaying_14
    ? dorothyIsAudioFile_14.pause()
    : dorothyIsAudioFile_14.play();
}

dorothyIsAudioFile_14.onplaying = function () {
  dorothyIsPlaying_14 = true;
  dorothyIsPlayButtonSvg_14.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
dorothyIsAudioFile_14.onpause = function () {
  dorothyIsPlaying_14 = false;
  dorothyIsPlayButtonSvg_14.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
dorothyIsAudioFile_14.onended = function () {
  dorothyIsPlaying_14 = false;
  dorothyIsPlayButtonSvg_14.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const drewAudioFile_15 = document.getElementById("drew__audio");
let drewIsPlayButtonSvg_15 = document.getElementById("drew__svg");
var drewIsPlaying_15 = false;
function drewTogglePlay_15() {
  drewIsPlaying_15 ? drewAudioFile_15.pause() : drewAudioFile_15.play();
}

drewAudioFile_15.onplaying = function () {
  drewIsPlaying_15 = true;
  drewIsPlayButtonSvg_15.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
drewAudioFile_15.onpause = function () {
  drewIsPlaying_15 = false;
  drewIsPlayButtonSvg_15.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
drewAudioFile_15.onended = function () {
  drewIsPlaying_15 = false;
  drewIsPlayButtonSvg_15.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const elliAudioFile_16 = document.getElementById("elli__audio");
let elliIsPlayButtonSvg_16 = document.getElementById("elli__svg");
var elliIsPlaying_16 = false;
function elliTogglePlay_16() {
  elliIsPlaying_16 ? elliAudioFile_16.pause() : elliAudioFile_16.play();
}

elliAudioFile_16.onplaying = function () {
  elliIsPlaying_16 = true;
  elliIsPlayButtonSvg_16.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M16.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
elliAudioFile_16.onpause = function () {
  elliIsPlaying_16 = false;
  elliIsPlayButtonSvg_16.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
elliAudioFile_16.onended = function () {
  elliIsPlaying_16 = false;
  elliIsPlayButtonSvg_16.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const emilyAudioFile_17 = document.getElementById("emily__audio");
let emilyIsPlayButtonSvg_17 = document.getElementById("emily__svg");
var emilyIsPlaying_17 = false;
function emilyTogglePlay_17() {
  emilyIsPlaying_17 ? emilyAudioFile_17.pause() : emilyAudioFile_17.play();
}

emilyAudioFile_17.onplaying = function () {
  emilyIsPlaying_17 = true;
  emilyIsPlayButtonSvg_17.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
emilyAudioFile_17.onpause = function () {
  emilyIsPlaying_17 = false;
  emilyIsPlayButtonSvg_17.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
emilyAudioFile_17.onended = function () {
  emilyIsPlaying_17 = false;
  emilyIsPlayButtonSvg_17.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const ethanAudioFile_18 = document.getElementById("ethan__audio");
let ethanIsPlayButtonSvg_18 = document.getElementById("ethan__svg");
var finIsPlaying_19 = false;
function ethanTogglePlay_18() {
  finIsPlaying_19 ? ethanAudioFile_18.pause() : ethanAudioFile_18.play();
}

ethanAudioFile_18.onplaying = function () {
  finIsPlaying_19 = true;
  ethanIsPlayButtonSvg_18.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
ethanAudioFile_18.onpause = function () {
  finIsPlaying_19 = false;
  ethanIsPlayButtonSvg_18.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
ethanAudioFile_18.onended = function () {
  finIsPlaying_19 = false;
  ethanIsPlayButtonSvg_18.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const finAudioFile_19 = document.getElementById("fin__audio");
let finIsPlayButtonSvg_19 = document.getElementById("fin__svg");
var finIsPlaying_19 = false;
function finTogglePlay_19() {
  finIsPlaying_19 ? finAudioFile_19.pause() : finAudioFile_19.play();
}

finAudioFile_19.onplaying = function () {
  finIsPlaying_19 = true;
  finIsPlayButtonSvg_19.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
finAudioFile_19.onpause = function () {
  finIsPlaying_19 = false;
  finIsPlayButtonSvg_19.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
finAudioFile_19.onended = function () {
  finIsPlaying_19 = false;
  finIsPlayButtonSvg_19.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const freyaAudioFile_20 = document.getElementById("freya__audio");
let freyaIsPlayButtonSvg_20 = document.getElementById("freya__svg");
var freyaIsPlaying_20 = false;
function freyaTogglePlay_20() {
  freyaIsPlaying_20 ? freyaAudioFile_20.pause() : freyaAudioFile_20.play();
}

freyaAudioFile_20.onplaying = function () {
  freyaIsPlaying_20 = true;
  freyaIsPlayButtonSvg_20.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
freyaAudioFile_20.onpause = function () {
  freyaIsPlaying_20 = false;
  freyaIsPlayButtonSvg_20.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
freyaAudioFile_20.onended = function () {
  freyaIsPlaying_20 = false;
  freyaIsPlayButtonSvg_20.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const GeorgeAudioFile_21 = document.getElementById("George__audio");
let GeorgeIsPlayButtonSvg_21 = document.getElementById("George__svg");
var GeorgeIsPlaying_21 = false;
function GeorgeTogglePlay_21() {
  GeorgeIsPlaying_21 ? GeorgeAudioFile_21.pause() : GeorgeAudioFile_21.play();
}

GeorgeAudioFile_21.onplaying = function () {
  GeorgeIsPlaying_21 = true;
  GeorgeIsPlayButtonSvg_21.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
GeorgeAudioFile_21.onpause = function () {
  GeorgeIsPlaying_21 = false;
  GeorgeIsPlayButtonSvg_21.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
GeorgeAudioFile_21.onended = function () {
  GeorgeIsPlaying_21 = false;
  GeorgeIsPlayButtonSvg_21.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const GigiAudioFile_22 = document.getElementById("Gigi__audio");
let GigiIsPlayButtonSvg_22 = document.getElementById("Gigi__svg");
var GigiIsPlaying_22 = false;
function GigiTogglePlay_22() {
  GigiIsPlaying_22 ? GigiAudioFile_22.pause() : GigiAudioFile_22.play();
}

GigiAudioFile_22.onplaying = function () {
  GigiIsPlaying_22 = true;
  GigiIsPlayButtonSvg_22.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
GigiAudioFile_22.onpause = function () {
  GigiIsPlaying_22 = false;
  GigiIsPlayButtonSvg_22.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
GigiAudioFile_22.onended = function () {
  GigiIsPlaying_22 = false;
  GigiIsPlayButtonSvg_22.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const GiovanniAudioFile_23 = document.getElementById("Giovanni__audio");
let GiovanniIsPlayButtonSvg_23 = document.getElementById("Giovanni__svg");
var GiovanniIsPlaying_23 = false;
function GiovanniTogglePlay_23() {
  GiovanniIsPlaying_23
    ? GiovanniAudioFile_23.pause()
    : GiovanniAudioFile_23.play();
}

GiovanniAudioFile_23.onplaying = function () {
  GiovanniIsPlaying_23 = true;
  GiovanniIsPlayButtonSvg_23.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
GiovanniAudioFile_23.onpause = function () {
  GiovanniIsPlaying_23 = false;
  GiovanniIsPlayButtonSvg_23.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
GiovanniAudioFile_23.onended = function () {
  GiovanniIsPlaying_23 = false;
  GiovanniIsPlayButtonSvg_23.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const GlindaAudioFile_24 = document.getElementById("Glinda__audio");
let GlindaIsPlayButtonSvg_24 = document.getElementById("Glinda__svg");
var GlindaIsPlaying_24 = false;
function GlindaTogglePlay_24() {
  GlindaIsPlaying_24 ? GlindaAudioFile_24.pause() : GlindaAudioFile_24.play();
}

GlindaAudioFile_24.onplaying = function () {
  GlindaIsPlaying_24 = true;
  GlindaIsPlayButtonSvg_24.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
GlindaAudioFile_24.onpause = function () {
  GlindaIsPlaying_24 = false;
  GlindaIsPlayButtonSvg_24.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
GlindaAudioFile_24.onended = function () {
  GlindaIsPlaying_24 = false;
  GlindaIsPlayButtonSvg_24.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const GraceAudioFile_25 = document.getElementById("Grace__audio");
let GraceIsPlayButtonSvg_25 = document.getElementById("Grace__svg");
var GraceIsPlaying_25 = false;
function GraceTogglePlay_25() {
  GraceIsPlaying_25 ? GraceAudioFile_25.pause() : GraceAudioFile_25.play();
}

GraceAudioFile_25.onplaying = function () {
  GraceIsPlaying_25 = true;
  GraceIsPlayButtonSvg_25.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
GraceAudioFile_25.onpause = function () {
  GraceIsPlaying_25 = false;
  GraceIsPlayButtonSvg_25.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
GraceAudioFile_25.onended = function () {
  GraceIsPlaying_25 = false;
  GraceIsPlayButtonSvg_25.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const HarryAudioFile_26 = document.getElementById("Harry__audio");
let HarryIsPlayButtonSvg_26 = document.getElementById("Harry__svg");
var HarryIsPlaying_26 = false;
function HarryTogglePlay_26() {
  HarryIsPlaying_26 ? HarryAudioFile_26.pause() : HarryAudioFile_26.play();
}

HarryAudioFile_26.onplaying = function () {
  HarryIsPlaying_26 = true;
  HarryIsPlayButtonSvg_26.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
HarryAudioFile_26.onpause = function () {
  HarryIsPlaying_26 = false;
  HarryIsPlayButtonSvg_26.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
HarryAudioFile_26.onended = function () {
  HarryIsPlaying_26 = false;
  HarryIsPlayButtonSvg_26.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const JamesAudioFile_27 = document.getElementById("James__audio");
let JamesIsPlayButtonSvg_27 = document.getElementById("James__svg");
var JamesIsPlaying_27 = false;
function JamesTogglePlay_27() {
  JamesIsPlaying_27 ? JamesAudioFile_27.pause() : JamesAudioFile_27.play();
}

JamesAudioFile_27.onplaying = function () {
  JamesIsPlaying_27 = true;
  JamesIsPlayButtonSvg_27.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
JamesAudioFile_27.onpause = function () {
  JamesIsPlaying_27 = false;
  JamesIsPlayButtonSvg_27.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
JamesAudioFile_27.onended = function () {
  JamesIsPlaying_27 = false;
  JamesIsPlayButtonSvg_27.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const JeremyAudioFile_28 = document.getElementById("Jeremy__audio");
let JeremyIsPlayButtonSvg_28 = document.getElementById("Jeremy__svg");
var JeremyIsPlaying_28 = false;
function JeremyTogglePlay_28() {
  JeremyIsPlaying_28 ? JeremyAudioFile_28.pause() : JeremyAudioFile_28.play();
}

JeremyAudioFile_28.onplaying = function () {
  JeremyIsPlaying_28 = true;
  JeremyIsPlayButtonSvg_28.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
JeremyAudioFile_28.onpause = function () {
  JeremyIsPlaying_28 = false;
  JeremyIsPlayButtonSvg_28.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
JeremyAudioFile_28.onended = function () {
  JeremyIsPlaying_28 = false;
  JeremyIsPlayButtonSvg_28.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const JessieAudioFile_29 = document.getElementById("Jessie__audio");
let JessieIsPlayButtonSvg_29 = document.getElementById("Jessie__svg");
var JessieIsPlaying_29 = false;
function JessieTogglePlay_29() {
  JessieIsPlaying_29 ? JessieAudioFile_29.pause() : JessieAudioFile_29.play();
}

JessieAudioFile_29.onplaying = function () {
  JessieIsPlaying_29 = true;
  JessieIsPlayButtonSvg_29.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
JessieAudioFile_29.onpause = function () {
  JessieIsPlaying_29 = false;
  JessieIsPlayButtonSvg_29.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
JessieAudioFile_29.onended = function () {
  JessieIsPlaying_29 = false;
  JessieIsPlayButtonSvg_29.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const JosephAudioFile_30 = document.getElementById("Joseph__audio");
let JosephIsPlayButtonSvg_30 = document.getElementById("Joseph__svg");
var JosephIsPlaying_30 = false;
function JosephTogglePlay_30() {
  JosephIsPlaying_30 ? JosephAudioFile_30.pause() : JosephAudioFile_30.play();
}

JosephAudioFile_30.onplaying = function () {
  JosephIsPlaying_30 = true;
  JosephIsPlayButtonSvg_30.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
JosephAudioFile_30.onpause = function () {
  JosephIsPlaying_30 = false;
  JosephIsPlayButtonSvg_30.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
JosephAudioFile_30.onended = function () {
  JosephIsPlaying_30 = false;
  JosephIsPlayButtonSvg_30.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const JoshAudioFile_31 = document.getElementById("Josh__audio");
let JoshIsPlayButtonSvg_31 = document.getElementById("Josh__svg");
var JoshIsPlaying_31 = false;
function JoshTogglePlay_31() {
  JoshIsPlaying_31 ? JoshAudioFile_31.pause() : JoshAudioFile_31.play();
}

JoshAudioFile_31.onplaying = function () {
  JoshIsPlaying_31 = true;
  JoshIsPlayButtonSvg_31.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
JoshAudioFile_31.onpause = function () {
  JoshIsPlaying_31 = false;
  JoshIsPlayButtonSvg_31.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
JoshAudioFile_31.onended = function () {
  JoshIsPlaying_31 = false;
  JoshIsPlayButtonSvg_31.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const LiamAudioFile_32 = document.getElementById("Liam__audio");
let LiamIsPlayButtonSvg_32 = document.getElementById("Liam__svg");
var LiamIsPlaying_32 = false;
function LiamTogglePlay_32() {
  LiamIsPlaying_32 ? LiamAudioFile_32.pause() : LiamAudioFile_32.play();
}

LiamAudioFile_32.onplaying = function () {
  LiamIsPlaying_32 = true;
  LiamIsPlayButtonSvg_32.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
LiamAudioFile_32.onpause = function () {
  LiamIsPlaying_32 = false;
  LiamIsPlayButtonSvg_32.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
LiamAudioFile_32.onended = function () {
  LiamIsPlaying_32 = false;
  LiamIsPlayButtonSvg_32.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const LilyAudioFile_33 = document.getElementById("Lily__audio");
let LilyIsPlayButtonSvg_33 = document.getElementById("Lily__svg");
var LilyIsPlaying_33 = false;
function LilyTogglePlay_33() {
  LilyIsPlaying_33 ? LilyAudioFile_33.pause() : LilyAudioFile_33.play();
}

LilyAudioFile_33.onplaying = function () {
  LilyIsPlaying_33 = true;
  LilyIsPlayButtonSvg_33.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
LilyAudioFile_33.onpause = function () {
  LilyIsPlaying_33 = false;
  LilyIsPlayButtonSvg_33.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
LilyAudioFile_33.onended = function () {
  LilyIsPlaying_33 = false;
  LilyIsPlayButtonSvg_33.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const MatthewAudioFile_35 = document.getElementById("Matthew__audio");
let MatthewIsPlayButtonSvg_35 = document.getElementById("Matthew__svg");
var MatthewIsPlaying_35 = false;
function MatthewTogglePlay_34() {
  MatthewIsPlaying_35
    ? MatthewAudioFile_35.pause()
    : MatthewAudioFile_35.play();
}

MatthewAudioFile_35.onplaying = function () {
  MatthewIsPlaying_35 = true;
  MatthewIsPlayButtonSvg_35.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
MatthewAudioFile_35.onpause = function () {
  MatthewIsPlaying_35 = false;
  MatthewIsPlayButtonSvg_35.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
MatthewAudioFile_35.onended = function () {
  MatthewIsPlaying_35 = false;
  MatthewIsPlayButtonSvg_35.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const MichaelAudioFile_36 = document.getElementById("Michael__audio");
let MichaelIsPlayButtonSvg_36 = document.getElementById("Michael__svg");
var MatthewIsPlaying_35 = false;
function MichaelTogglePlay_35() {
  MatthewIsPlaying_35
    ? MichaelAudioFile_36.pause()
    : MichaelAudioFile_36.play();
}

MichaelAudioFile_36.onplaying = function () {
  MatthewIsPlaying_35 = true;
  MichaelIsPlayButtonSvg_36.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
MichaelAudioFile_36.onpause = function () {
  MatthewIsPlaying_35 = false;
  MichaelIsPlayButtonSvg_36.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
MichaelAudioFile_36.onended = function () {
  MatthewIsPlaying_35 = false;
  MichaelIsPlayButtonSvg_36.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const MimiAudioFile_36 = document.getElementById("Mimi__audio");
let MimiIsPlayButtonSvg_36 = document.getElementById("Mimi__svg");
var MimiIIsPlaying_36 = false;
function MimiTogglePlay_36() {
  MimiIIsPlaying_36 ? MimiAudioFile_36.pause() : MimiAudioFile_36.play();
}

MimiAudioFile_36.onplaying = function () {
  MimiIIsPlaying_36 = true;
  MimiIsPlayButtonSvg_36.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
MimiAudioFile_36.onpause = function () {
  MimiIIsPlaying_36 = false;
  MimiIsPlayButtonSvg_36.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
MimiAudioFile_36.onended = function () {
  MimiIIsPlaying_36 = false;
  MimiIsPlayButtonSvg_36.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const NicoleAudioFile_37 = document.getElementById("Nicole__audio");
let NicoleIsPlayButtonSvg_37 = document.getElementById("Nicole__svg");
var NicoleIsPlaying_37 = false;
function NicoleTogglePlay_37() {
  NicoleIsPlaying_37 ? NicoleAudioFile_37.pause() : NicoleAudioFile_37.play();
}

NicoleAudioFile_37.onplaying = function () {
  NicoleIsPlaying_37 = true;
  NicoleIsPlayButtonSvg_37.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
NicoleAudioFile_37.onpause = function () {
  NicoleIsPlaying_37 = false;
  NicoleIsPlayButtonSvg_37.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
NicoleAudioFile_37.onended = function () {
  NicoleIsPlaying_37 = false;
  NicoleIsPlayButtonSvg_37.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const PatrickAudioFile_38 = document.getElementById("Patrick__audio");
let PatrickIsPlayButtonSvg_38 = document.getElementById("Patrick__svg");
var PatrickIsPlaying_38 = false;
function PatrickTogglePlay_38() {
  PatrickIsPlaying_38
    ? PatrickAudioFile_38.pause()
    : PatrickAudioFile_38.play();
}

PatrickAudioFile_38.onplaying = function () {
  PatrickIsPlaying_38 = true;
  PatrickIsPlayButtonSvg_38.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
PatrickAudioFile_38.onpause = function () {
  PatrickIsPlaying_38 = false;
  PatrickIsPlayButtonSvg_38.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
PatrickAudioFile_38.onended = function () {
  PatrickIsPlaying_38 = false;
  PatrickIsPlayButtonSvg_38.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const PaulAudioFile_39 = document.getElementById("Paul__audio");
let PaulIsPlayButtonSvg_39 = document.getElementById("Paul__svg");
var PaulIsPlaying_39 = false;
function PaulTogglePlay_39() {
  PaulIsPlaying_39 ? PaulAudioFile_39.pause() : PaulAudioFile_39.play();
}

PaulAudioFile_39.onplaying = function () {
  PaulIsPlaying_39 = true;
  PaulIsPlayButtonSvg_39.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
PaulAudioFile_39.onpause = function () {
  PaulIsPlaying_39 = false;
  PaulIsPlayButtonSvg_39.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
PaulAudioFile_39.onended = function () {
  PaulIsPlaying_39 = false;
  PaulIsPlayButtonSvg_39.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const RachelAudioFile_40 = document.getElementById("Rachel__audio");
let RachelIsPlayButtonSvg_40 = document.getElementById("Rachel__svg");
var RachelIsPlaying_40 = false;
function RachelTogglePlay_40() {
  RachelIsPlaying_40 ? RachelAudioFile_40.pause() : RachelAudioFile_40.play();
}

RachelAudioFile_40.onplaying = function () {
  RachelIsPlaying_40 = true;
  RachelIsPlayButtonSvg_40.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
RachelAudioFile_40.onpause = function () {
  RachelIsPlaying_40 = false;
  RachelIsPlayButtonSvg_40.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
RachelAudioFile_40.onended = function () {
  RachelIsPlaying_40 = false;
  RachelIsPlayButtonSvg_40.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const SamAudioFile_41 = document.getElementById("Sam__audio");
let SamIsPlayButtonSvg_41 = document.getElementById("Sam__svg");
var SamIsPlaying_41 = false;
function SamTogglePlay_41() {
  SamIsPlaying_41 ? SamAudioFile_41.pause() : SamAudioFile_41.play();
}

SamAudioFile_41.onplaying = function () {
  SamIsPlaying_41 = true;
  SamIsPlayButtonSvg_41.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
SamAudioFile_41.onpause = function () {
  SamIsPlaying_41 = false;
  SamIsPlayButtonSvg_41.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
SamAudioFile_41.onended = function () {
  SamIsPlaying_41 = false;
  SamIsPlayButtonSvg_41.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const SarahAudioFile_42 = document.getElementById("Sarah__audio");
let SarahIsPlayButtonSvg_42 = document.getElementById("Sarah__svg");
var SarahIsPlaying_42 = false;
function SarahTogglePlay_42() {
  SarahIsPlaying_42 ? SarahAudioFile_42.pause() : SarahAudioFile_42.play();
}

SarahAudioFile_42.onplaying = function () {
  SarahIsPlaying_42 = true;
  SarahIsPlayButtonSvg_42.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
SarahAudioFile_42.onpause = function () {
  SarahIsPlaying_42 = false;
  SarahIsPlayButtonSvg_42.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
SarahAudioFile_42.onended = function () {
  SarahIsPlaying_42 = false;
  SarahIsPlayButtonSvg_42.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const SerenaAudioFile_43 = document.getElementById("Serena__audio");
let SerenaIsPlayButtonSvg_43 = document.getElementById("Serena__svg");
var SerenaIsPlaying_43 = false;
function SerenaTogglePlay_43() {
  SerenaIsPlaying_43 ? SerenaAudioFile_43.pause() : SerenaAudioFile_43.play();
}

SerenaAudioFile_43.onplaying = function () {
  SerenaIsPlaying_43 = true;
  SerenaIsPlayButtonSvg_43.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
SerenaAudioFile_43.onpause = function () {
  SerenaIsPlaying_43 = false;
  SerenaIsPlayButtonSvg_43.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
SerenaAudioFile_43.onended = function () {
  SerenaIsPlaying_43 = false;
  SerenaIsPlayButtonSvg_43.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const ThomasAudioFile_44 = document.getElementById("Thomas__audio");
let ThomasIsPlayButtonSvg_44 = document.getElementById("Thomas__svg");
var ThomasIsPlaying_44 = false;
function ThomasTogglePlay_44() {
  ThomasIsPlaying_44 ? ThomasAudioFile_44.pause() : ThomasAudioFile_44.play();
}

ThomasAudioFile_44.onplaying = function () {
  ThomasIsPlaying_44 = true;
  ThomasIsPlayButtonSvg_44.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
ThomasAudioFile_44.onpause = function () {
  ThomasIsPlaying_44 = false;
  ThomasIsPlayButtonSvg_44.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
ThomasAudioFile_44.onended = function () {
  ThomasIsPlaying_44 = false;
  ThomasIsPlayButtonSvg_44.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const bogdanAudioFile_45 = document.getElementById("bogdan__audio");
let bogdanIsPlayButtonSvg_45 = document.getElementById("bogdan__svg");
var bogdanIsPlaying_45 = false;
function bogdanTogglePlay_45() {
  bogdanIsPlaying_45 ? bogdanAudioFile_45.pause() : bogdanAudioFile_45.play();
}

bogdanAudioFile_45.onplaying = function () {
  bogdanIsPlaying_45 = true;
  bogdanIsPlayButtonSvg_45.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
bogdanAudioFile_45.onpause = function () {
  bogdanIsPlaying_45 = false;
  bogdanIsPlayButtonSvg_45.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
bogdanAudioFile_45.onended = function () {
  bogdanIsPlaying_45 = false;
  bogdanIsPlayButtonSvg_45.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const danAudioFile_46 = document.getElementById("dan__audio");
let danIsPlayButtonSvg_46 = document.getElementById("dan__svg");
var danIsPlaying_46 = false;
function danTogglePlay_46() {
  danIsPlaying_46 ? danAudioFile_46.pause() : danAudioFile_46.play();
}

danAudioFile_46.onplaying = function () {
  danIsPlaying_46 = true;
  danIsPlayButtonSvg_46.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
danAudioFile_46.onpause = function () {
  danIsPlaying_46 = false;
  danIsPlayButtonSvg_46.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
danAudioFile_46.onended = function () {
  danIsPlaying_46 = false;
  danIsPlayButtonSvg_46.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const NoahAudioFile_47 = document.getElementById("Noah__audio");
let NoahIsPlayButtonSvg_47 = document.getElementById("Noah__svg");
var NoahIsPlaying_47 = false;
function NoahTogglePlay_47() {
  NoahIsPlaying_47 ? NoahAudioFile_47.pause() : NoahAudioFile_47.play();
}

NoahAudioFile_47.onplaying = function () {
  NoahIsPlaying_47 = true;
  NoahIsPlayButtonSvg_47.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
NoahAudioFile_47.onpause = function () {
  NoahIsPlaying_47 = false;
  NoahIsPlayButtonSvg_47.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
NoahAudioFile_47.onended = function () {
  NoahIsPlaying_47 = false;
  NoahIsPlayButtonSvg_47.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const narratorAudioFile_48 = document.getElementById("narrator__audio");
let narratorIsPlayButtonSvg_48 = document.getElementById("narrator__svg");
var narratorIsPlaying_48 = false;
function narratorTogglePlay_48() {
  narratorIsPlaying_48
    ? narratorAudioFile_48.pause()
    : narratorAudioFile_48.play();
}

narratorAudioFile_48.onplaying = function () {
  narratorIsPlaying_48 = true;
  narratorIsPlayButtonSvg_48.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
narratorAudioFile_48.onpause = function () {
  narratorIsPlaying_48 = false;
  narratorIsPlayButtonSvg_48.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
narratorAudioFile_48.onended = function () {
  narratorIsPlaying_48 = false;
  narratorIsPlayButtonSvg_48.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const aadityaAudioFile_49 = document.getElementById("aaditya__audio");
let aadityasPlayButtonSvg_49 = document.getElementById("aaditya__svg");
var aadityasIsPlaying_49 = false;
function aadityaTogglePlay_49() {
  aadityasIsPlaying_49
    ? aadityaAudioFile_49.pause()
    : aadityaAudioFile_49.play();
}

aadityaAudioFile_49.onplaying = function () {
  aadityasIsPlaying_49 = true;
  aadityasPlayButtonSvg_49.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
aadityaAudioFile_49.onpause = function () {
  aadityasIsPlaying_49 = false;
  aadityasPlayButtonSvg_49.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
aadityaAudioFile_49.onended = function () {
  aadityasIsPlaying_49 = false;
  aadityasPlayButtonSvg_49.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const aairaAudioFile_50 = document.getElementById("aaira__audio");
let aairaIsPlayButtonSvg_50 = document.getElementById("aaira__svg");
var aairaIsPlaying_50 = false;
function aairaTogglePlay_50() {
  aairaIsPlaying_50 ? aairaAudioFile_50.pause() : aairaAudioFile_50.play();
}

aairaAudioFile_50.onplaying = function () {
  aairaIsPlaying_50 = true;
  aairaIsPlayButtonSvg_50.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
aairaAudioFile_50.onpause = function () {
  aairaIsPlaying_50 = false;
  aairaIsPlayButtonSvg_50.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
aairaAudioFile_50.onended = function () {
  aairaIsPlaying_50 = false;
  aairaIsPlayButtonSvg_50.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const aakasharyanAudioFile_51 = document.getElementById("aakasharyan__audio");
let aakasharyanIsPlayButtonSvg_51 = document.getElementById("aakasharyan__svg");
var aakasharyanIsPlaying_51 = false;
function aakasharyanTogglePlay_51() {
  aakasharyanIsPlaying_51
    ? aakasharyanAudioFile_51.pause()
    : aakasharyanAudioFile_51.play();
}

aakasharyanAudioFile_51.onplaying = function () {
  aakasharyanIsPlaying_51 = true;
  aakasharyanIsPlayButtonSvg_51.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
aakasharyanAudioFile_51.onpause = function () {
  aakasharyanIsPlaying_51 = false;
  aakasharyanIsPlayButtonSvg_51.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
aakasharyanAudioFile_51.onended = function () {
  aakasharyanIsPlaying_51 = false;
  aakasharyanIsPlayButtonSvg_51.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const aaronAudioFile_52 = document.getElementById("aaron__audio");
let aaronIsPlayButtonSvg_52 = document.getElementById("aaron__svg");
var aaronIsPlaying_52 = false;
function aaronTogglePlay_52() {
  aaronIsPlaying_52 ? aaronAudioFile_52.pause() : aaronAudioFile_52.play();
}

aaronAudioFile_52.onplaying = function () {
  aaronIsPlaying_52 = true;
  aaronIsPlayButtonSvg_52.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
aaronAudioFile_52.onpause = function () {
  aaronIsPlaying_52 = false;
  aaronIsPlayButtonSvg_52.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
aaronAudioFile_52.onended = function () {
  aaronIsPlaying_52 = false;
  aaronIsPlayButtonSvg_52.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const abellzAudioFile_53 = document.getElementById("abellz__audio");
let abellzIsPlayButtonSvg_53 = document.getElementById("abellz__svg");
var abellzIsPlaying_53 = false;
function abellzTogglePlay_53() {
  abellzIsPlaying_53 ? abellzAudioFile_53.pause() : abellzAudioFile_53.play();
}

abellzAudioFile_53.onplaying = function () {
  abellzIsPlaying_53 = true;
  abellzIsPlayButtonSvg_53.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
abellzAudioFile_53.onpause = function () {
  abellzIsPlaying_53 = false;
  abellzIsPlayButtonSvg_53.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
abellzAudioFile_53.onended = function () {
  abellzIsPlaying_53 = false;
  abellzIsPlayButtonSvg_53.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const abrarsabbahAudioFile_54 = document.getElementById("abrarsabbah__audio");
let abrarsabbahsPlayButtonSvg_54 = document.getElementById("abrarsabbah__svg");
var abrarsabbahIsPlaying_54 = false;
function abrarsabbahTogglePlay_54() {
  abrarsabbahIsPlaying_54
    ? abrarsabbahAudioFile_54.pause()
    : abrarsabbahAudioFile_54.play();
}

abrarsabbahAudioFile_54.onplaying = function () {
  abrarsabbahIsPlaying_54 = true;
  abrarsabbahsPlayButtonSvg_54.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
abrarsabbahAudioFile_54.onpause = function () {
  abrarsabbahIsPlaying_54 = false;
  abrarsabbahsPlayButtonSvg_54.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
abrarsabbahAudioFile_54.onended = function () {
  abrarsabbahIsPlaying_54 = false;
  abrarsabbahsPlayButtonSvg_54.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const adamstoneAudioFile_55 = document.getElementById("adamstone__audio");
let adamstoneIsPlayButtonSvg_55 = document.getElementById("adamstone__svg");
var adamstoneIsPlaying_55 = false;
function adamstoneTogglePlay_55() {
  adamstoneIsPlaying_55
    ? adamstoneAudioFile_55.pause()
    : adamstoneAudioFile_55.play();
}

adamstoneAudioFile_55.onplaying = function () {
  adamstoneIsPlaying_55 = true;
  adamstoneIsPlayButtonSvg_55.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
adamstoneAudioFile_55.onpause = function () {
  adamstoneIsPlaying_55 = false;
  adamstoneIsPlayButtonSvg_55.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
adamstoneAudioFile_55.onended = function () {
  adamstoneIsPlaying_55 = false;
  adamstoneIsPlayButtonSvg_55.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const adelineAudioFile_56 = document.getElementById("adeline__audio");
let adelineIsPlayButtonSvg_56 = document.getElementById("adeline__svg");
var adelineIsPlaying_56 = false;
function adelineTogglePlay_56() {
  adelineIsPlaying_56
    ? adelineAudioFile_56.pause()
    : adelineAudioFile_56.play();
}

adelineAudioFile_56.onplaying = function () {
  adelineIsPlaying_56 = true;
  adelineIsPlayButtonSvg_56.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
adelineAudioFile_56.onpause = function () {
  adelineIsPlaying_56 = false;
  adelineIsPlayButtonSvg_56.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
adelineAudioFile_56.onended = function () {
  adelineIsPlaying_56 = false;
  adelineIsPlayButtonSvg_56.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const aggieAudioFile_57 = document.getElementById("aggie__audio");
let aggieIsPlayButtonSvg_57 = document.getElementById("aggie__svg");
var aggieIsPlaying_57 = false;
function aggieTogglePlay_57() {
  aggieIsPlaying_57 ? aggieAudioFile_57.pause() : aggieAudioFile_57.play();
}

aggieAudioFile_57.onplaying = function () {
  aggieIsPlaying_57 = true;
  aggieIsPlayButtonSvg_57.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
aggieAudioFile_57.onpause = function () {
  aggieIsPlaying_57 = false;
  aggieIsPlayButtonSvg_57.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
aggieAudioFile_57.onended = function () {
  aggieIsPlaying_57 = false;
  aggieIsPlayButtonSvg_57.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const agustinAudioFile_58 = document.getElementById("agustin__audio");
let agustinIsPlayButtonSvg_58 = document.getElementById("agustin__svg");
var agustinIsPlaying_58 = false;
function agustinTogglePlay_58() {
  agustinIsPlaying_58
    ? agustinAudioFile_58.pause()
    : agustinAudioFile_58.play();
}

agustinAudioFile_58.onplaying = function () {
  agustinIsPlaying_58 = true;
  agustinIsPlayButtonSvg_58.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
agustinAudioFile_58.onpause = function () {
  agustinIsPlaying_58 = false;
  agustinIsPlayButtonSvg_58.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
agustinAudioFile_58.onended = function () {
  agustinIsPlaying_58 = false;
  agustinIsPlayButtonSvg_58.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const aidaAudioFile_59 = document.getElementById("aida__audio");
let aidaIsPlayButtonSvg_59 = document.getElementById("aida__svg");
var aidaIsPlaying_59 = false;
function aidaTogglePlay_59() {
  aidaIsPlaying_59 ? aidaAudioFile_59.pause() : aidaAudioFile_59.play();
}

aidaAudioFile_59.onplaying = function () {
  aidaIsPlaying_59 = true;
  aidaIsPlayButtonSvg_59.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
aidaAudioFile_59.onpause = function () {
  aidaIsPlaying_59 = false;
  aidaIsPlayButtonSvg_59.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
aidaAudioFile_59.onended = function () {
  aidaIsPlaying_59 = false;
  aidaIsPlayButtonSvg_59.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const aimeeAudioFile_60 = document.getElementById("aimee__audio");
let aimeeIsPlayButtonSvg_60 = document.getElementById("aimee__svg");
var aimeeIsPlaying_60 = false;
function aimeeTogglePlay_60() {
  aimeeIsPlaying_60 ? aimeeAudioFile_60.pause() : aimeeAudioFile_60.play();
}

aimeeAudioFile_60.onplaying = function () {
  aimeeIsPlaying_60 = true;
  aimeeIsPlayButtonSvg_60.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
aimeeAudioFile_60.onpause = function () {
  aimeeIsPlaying_60 = false;
  aimeeIsPlayButtonSvg_60.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
aimeeAudioFile_60.onended = function () {
  aimeeIsPlaying_60 = false;
  aimeeIsPlayButtonSvg_60.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const alAudioFile_61 = document.getElementById("al__audio");
let alIsPlayButtonSvg_61 = document.getElementById("al__svg");
var alIsPlaying_61 = false;
function alTogglePlay_61() {
  alIsPlaying_61 ? alAudioFile_61.pause() : alAudioFile_61.play();
}

alAudioFile_61.onplaying = function () {
  alIsPlaying_61 = true;
  alIsPlayButtonSvg_61.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
alAudioFile_61.onpause = function () {
  alIsPlaying_61 = false;
  alIsPlayButtonSvg_61.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
alAudioFile_61.onended = function () {
  alIsPlaying_61 = false;
  alIsPlayButtonSvg_61.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const albertAudioFile_62 = document.getElementById("albert__audio");
let albertIsPlayButtonSvg_62 = document.getElementById("albert__svg");
var albertIsPlaying_62 = false;
function albertTogglePlay_62() {
  albertIsPlaying_62 ? albertAudioFile_62.pause() : albertAudioFile_62.play();
}

albertAudioFile_62.onplaying = function () {
  albertIsPlaying_62 = true;
  albertIsPlayButtonSvg_62.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
albertAudioFile_62.onpause = function () {
  albertIsPlaying_62 = false;
  albertIsPlayButtonSvg_62.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
albertAudioFile_62.onended = function () {
  albertIsPlaying_62 = false;
  albertIsPlayButtonSvg_62.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const alejandroAudioFile_63 = document.getElementById("alejandro__audio");
let alejandroIsPlayButtonSvg_63 = document.getElementById("alejandro__svg");
var alejandroIsPlaying_63 = false;
function alejandroTogglePlay_63() {
  alejandroIsPlaying_63
    ? alejandroAudioFile_63.pause()
    : alejandroAudioFile_63.play();
}

alejandroAudioFile_63.onplaying = function () {
  alejandroIsPlaying_63 = true;
  alejandroIsPlayButtonSvg_63.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
alejandroAudioFile_63.onpause = function () {
  alejandroIsPlaying_63 = false;
  alejandroIsPlayButtonSvg_63.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
alejandroAudioFile_63.onended = function () {
  alejandroIsPlaying_63 = false;
  alejandroIsPlayButtonSvg_63.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const alexAudioFile_64 = document.getElementById("alex__audio");
let alexIsPlayButtonSvg_64 = document.getElementById("alex__svg");
var alexIsPlaying_64 = false;
function alexTogglePlay_64() {
  alexIsPlaying_64 ? alexAudioFile_64.pause() : alexAudioFile_64.play();
}

alexAudioFile_64.onplaying = function () {
  alexIsPlaying_64 = true;
  alexIsPlayButtonSvg_64.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
alexAudioFile_64.onpause = function () {
  alexIsPlaying_64 = false;
  alexIsPlayButtonSvg_64.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
alexAudioFile_64.onended = function () {
  alexIsPlaying_64 = false;
  alexIsPlayButtonSvg_64.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const alexanderkensingtonAudioFile_65 = document.getElementById(
  "alexanderkensington__audio"
);
let alexanderkensingtonIsPlayButtonSvg_65 = document.getElementById(
  "alexanderkensington__svg"
);
var alexanderkensingtonIsPlaying_65 = false;
function alexanderkensingtonTogglePlay_65() {
  alexanderkensingtonIsPlaying_65
    ? alexanderkensingtonAudioFile_65.pause()
    : alexanderkensingtonAudioFile_65.play();
}

alexanderkensingtonAudioFile_65.onplaying = function () {
  alexanderkensingtonIsPlaying_65 = true;
  alexanderkensingtonIsPlayButtonSvg_65.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
alexanderkensingtonAudioFile_65.onpause = function () {
  alexanderkensingtonIsPlaying_65 = false;
  alexanderkensingtonIsPlayButtonSvg_65.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
alexanderkensingtonAudioFile_65.onended = function () {
  alexanderkensingtonIsPlaying_65 = false;
  alexanderkensingtonIsPlayButtonSvg_65.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const alexandraAudioFile_66 = document.getElementById("alexandra__audio");
let alexandraIsPlayButtonSvg_66 = document.getElementById("alexandra__svg");
var alexandraIsPlaying_66 = false;
function alexandraTogglePlay_66() {
  alexandraIsPlaying_66
    ? alexandraAudioFile_66.pause()
    : alexandraAudioFile_66.play();
}

alexandraAudioFile_66.onplaying = function () {
  alexandraIsPlaying_66 = true;
  alexandraIsPlayButtonSvg_66.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
alexandraAudioFile_66.onpause = function () {
  alexandraIsPlaying_66 = false;
  alexandraIsPlayButtonSvg_66.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
alexandraAudioFile_66.onended = function () {
  alexandraIsPlaying_66 = false;
  alexandraIsPlayButtonSvg_66.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const alexandreboutinAudioFile_67 = document.getElementById(
  "alexandreboutin__audio"
);
let alexandreboutinIsPlayButtonSvg_67 = document.getElementById(
  "alexandreboutin__svg"
);
var alexandreboutinIsPlaying_67 = false;
function alexandreboutinTogglePlay_67() {
  alexandreboutinIsPlaying_67
    ? alexandreboutinAudioFile_67.pause()
    : alexandreboutinAudioFile_67.play();
}

alexandreboutinAudioFile_67.onplaying = function () {
  alexandreboutinIsPlaying_67 = true;
  alexandreboutinIsPlayButtonSvg_67.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
alexandreboutinAudioFile_67.onpause = function () {
  alexandreboutinIsPlaying_67 = false;
  alexandreboutinIsPlayButtonSvg_67.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
alexandreboutinAudioFile_67.onended = function () {
  alexandreboutinIsPlaying_67 = false;
  alexandreboutinIsPlayButtonSvg_67.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const alexislancasterAudioFile_68 = document.getElementById(
  "alexislancaster__audio"
);
let alexislancasterIsPlayButtonSvg_68 = document.getElementById(
  "alexislancaster__svg"
);
var alexislancasterIsPlaying_68 = false;
function alexislancasterTogglePlay_68() {
  alexislancasterIsPlaying_68
    ? alexislancasterAudioFile_68.pause()
    : alexislancasterAudioFile_68.play();
}

alexislancasterAudioFile_68.onplaying = function () {
  alexislancasterIsPlaying_68 = true;
  alexislancasterIsPlayButtonSvg_68.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
alexislancasterAudioFile_68.onpause = function () {
  alexislancasterIsPlaying_68 = false;
  alexislancasterIsPlayButtonSvg_68.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
alexislancasterAudioFile_68.onended = function () {
  alexislancasterIsPlaying_68 = false;
  alexislancasterIsPlayButtonSvg_68.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const allisonAudioFile_69 = document.getElementById("allison__audio");
let allisonIsPlayButtonSvg_69 = document.getElementById("allison__svg");
var allisonIsPlaying_69 = false;
function allisonTogglePlay_69() {
  allisonIsPlaying_69
    ? allisonAudioFile_69.pause()
    : allisonAudioFile_69.play();
}

allisonAudioFile_69.onplaying = function () {
  allisonIsPlaying_69 = true;
  allisonIsPlayButtonSvg_69.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
allisonAudioFile_69.onpause = function () {
  allisonIsPlaying_69 = false;
  allisonIsPlayButtonSvg_69.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
allisonAudioFile_69.onended = function () {
  allisonIsPlaying_69 = false;
  allisonIsPlayButtonSvg_69.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const alphavoxAudioFile_70 = document.getElementById("alphavox__audio");
let alphavoxIsPlayButtonSvg_70 = document.getElementById("alphavox__svg");
var alphavoxIsPlaying_70 = false;
function alphavoxTogglePlay_70() {
  alphavoxIsPlaying_70
    ? alphavoxAudioFile_70.pause()
    : alphavoxAudioFile_70.play();
}

alphavoxAudioFile_70.onplaying = function () {
  alphavoxIsPlaying_70 = true;
  alphavoxIsPlayButtonSvg_70.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
alphavoxAudioFile_70.onpause = function () {
  alphavoxIsPlaying_70 = false;
  alphavoxIsPlayButtonSvg_70.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
alphavoxAudioFile_70.onended = function () {
  alphavoxIsPlaying_70 = false;
  alphavoxIsPlayButtonSvg_70.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const ameliaAudioFile_71 = document.getElementById("amelia__audio");
let ameliaIsPlayButtonSvg_71 = document.getElementById("amelia__svg");
var ameliaIsPlaying_71 = false;
function ameliaTogglePlay_71() {
  ameliaIsPlaying_71 ? ameliaAudioFile_71.pause() : ameliaAudioFile_71.play();
}

ameliaAudioFile_71.onplaying = function () {
  ameliaIsPlaying_71 = true;
  ameliaIsPlayButtonSvg_71.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
ameliaAudioFile_71.onpause = function () {
  ameliaIsPlaying_71 = false;
  ameliaIsPlayButtonSvg_71.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
ameliaAudioFile_71.onended = function () {
  ameliaIsPlaying_71 = false;
  ameliaIsPlayButtonSvg_71.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const amitguptaAudioFile_72 = document.getElementById("amitgupta__audio");
let amitguptaIsPlayButtonSvg_72 = document.getElementById("amitgupta__svg");
var amitguptaIsPlaying_72 = false;
function amitguptaTogglePlay_72() {
  amitguptaIsPlaying_72
    ? amitguptaAudioFile_72.pause()
    : amitguptaAudioFile_72.play();
}

amitguptaAudioFile_72.onplaying = function () {
  amitguptaIsPlaying_72 = true;
  amitguptaIsPlayButtonSvg_72.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
amitguptaAudioFile_72.onpause = function () {
  amitguptaIsPlaying_72 = false;
  amitguptaIsPlayButtonSvg_72.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
amitguptaAudioFile_72.onended = function () {
  amitguptaIsPlaying_72 = false;
  amitguptaIsPlayButtonSvg_72.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const amrutdeshmukhAudioFile_73 = document.getElementById(
  "amrutdeshmukh__audio"
);
let amrutdeshmukhIsPlayButtonSvg_73 =
  document.getElementById("amrutdeshmukh__svg");
var amrutdeshmukhIsPlaying_73 = false;
function amrutdeshmukhTogglePlay_73() {
  amrutdeshmukhIsPlaying_73
    ? amrutdeshmukhAudioFile_73.pause()
    : amrutdeshmukhAudioFile_73.play();
}

amrutdeshmukhAudioFile_73.onplaying = function () {
  amrutdeshmukhIsPlaying_73 = true;
  amrutdeshmukhIsPlayButtonSvg_73.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
amrutdeshmukhAudioFile_73.onpause = function () {
  amrutdeshmukhIsPlaying_73 = false;
  amrutdeshmukhIsPlayButtonSvg_73.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
amrutdeshmukhAudioFile_73.onended = function () {
  amrutdeshmukhIsPlaying_73 = false;
  amrutdeshmukhIsPlayButtonSvg_73.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const amsdellAudioFile_74 = document.getElementById("amsdell__audio");
let amsdellIsPlayButtonSvg_74 = document.getElementById("amsdell__svg");
var amsdellIsPlaying_74 = false;
function amsdellTogglePlay_74() {
  amsdellIsPlaying_74
    ? amsdellAudioFile_74.pause()
    : amsdellAudioFile_74.play();
}

amsdellAudioFile_74.onplaying = function () {
  amsdellIsPlaying_74 = true;
  amsdellIsPlayButtonSvg_74.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
amsdellAudioFile_74.onpause = function () {
  amsdellIsPlaying_74 = false;
  amsdellIsPlayButtonSvg_74.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
amsdellAudioFile_74.onended = function () {
  amsdellIsPlaying_74 = false;
  amsdellIsPlayButtonSvg_74.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const amyJapaneseAudioFile_75 = document.getElementById("amyJapanese__audio");
let amyJapaneseIsPlayButtonSvg_75 = document.getElementById("amyJapanese__svg");
var amyJapaneseIsPlaying_75 = false;
function amyJapaneseTogglePlay_75() {
  amyJapaneseIsPlaying_75
    ? amyJapaneseAudioFile_75.pause()
    : amyJapaneseAudioFile_75.play();
}

amyJapaneseAudioFile_75.onplaying = function () {
  amyJapaneseIsPlaying_75 = true;
  amyJapaneseIsPlayButtonSvg_75.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
amyJapaneseAudioFile_75.onpause = function () {
  amyJapaneseIsPlaying_75 = false;
  amyJapaneseIsPlayButtonSvg_75.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
amyJapaneseAudioFile_75.onended = function () {
  amyJapaneseIsPlaying_75 = false;
  amyJapaneseIsPlayButtonSvg_75.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const anacroatianAudioFile_76 = document.getElementById("anacroatian__audio");
let anacroatianIsPlayButtonSvg_76 = document.getElementById("anacroatian__svg");
var anacroatianIsPlaying_76 = false;
function anacroatianTogglePlay_76() {
  anacroatianIsPlaying_76
    ? anacroatianAudioFile_76.pause()
    : anacroatianAudioFile_76.play();
}

anacroatianAudioFile_76.onplaying = function () {
  anacroatianIsPlaying_76 = true;
  anacroatianIsPlayButtonSvg_76.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
anacroatianAudioFile_76.onpause = function () {
  anacroatianIsPlaying_76 = false;
  anacroatianIsPlayButtonSvg_76.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
anacroatianAudioFile_76.onended = function () {
  anacroatianIsPlaying_76 = false;
  anacroatianIsPlayButtonSvg_76.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const anaritaAudioFile_77 = document.getElementById("anarita__audio");
let anaritaIsPlayButtonSvg_77 = document.getElementById("anarita__svg");
var anaritaIsPlaying_77 = false;
function anaritaTogglePlay_77() {
  anaritaIsPlaying_77
    ? anaritaAudioFile_77.pause()
    : anaritaAudioFile_77.play();
}

anaritaAudioFile_77.onplaying = function () {
  anaritaIsPlaying_77 = true;
  anaritaIsPlayButtonSvg_77.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
anaritaAudioFile_77.onpause = function () {
  anaritaIsPlaying_77 = false;
  anaritaIsPlayButtonSvg_77.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
anaritaAudioFile_77.onended = function () {
  anaritaIsPlaying_77 = false;
  anaritaIsPlayButtonSvg_77.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const anaenglishAudioFile_78 = document.getElementById("anaenglish__audio");
let anaenglishIsPlayButtonSvg_78 = document.getElementById("anaenglish__svg");
var anaenglishIsPlaying_78 = false;
function anaenglishTogglePlay_78() {
  anaenglishIsPlaying_78
    ? anaenglishAudioFile_78.pause()
    : anaenglishAudioFile_78.play();
}

anaenglishAudioFile_78.onplaying = function () {
  anaenglishIsPlaying_78 = true;
  anaenglishIsPlayButtonSvg_78.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
anaenglishAudioFile_78.onpause = function () {
  anaenglishIsPlaying_78 = false;
  anaenglishIsPlayButtonSvg_78.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
anaenglishAudioFile_78.onended = function () {
  anaenglishIsPlaying_78 = false;
  anaenglishIsPlayButtonSvg_78.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const anasAudioFile_79 = document.getElementById("anas__audio");
let anasIsPlayButtonSvg_79 = document.getElementById("anas__svg");
var anasIsPlaying_79 = false;
function anasTogglePlay_79() {
  anasIsPlaying_79 ? anasAudioFile_79.pause() : anasAudioFile_79.play();
}

anasAudioFile_79.onplaying = function () {
  anasIsPlaying_79 = true;
  anasIsPlayButtonSvg_79.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
anasAudioFile_79.onpause = function () {
  anasIsPlaying_79 = false;
  anasIsPlayButtonSvg_79.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
anasAudioFile_79.onended = function () {
  anasIsPlaying_79 = false;
  anasIsPlayButtonSvg_79.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const andréAudioFile_80 = document.getElementById("andré__audio");
let andréIsPlayButtonSvg_80 = document.getElementById("andré__svg");
var andréIIsPlaying_80 = false;
function andréTogglePlay_80() {
  andréIIsPlaying_80 ? andréAudioFile_80.pause() : andréAudioFile_80.play();
}

andréAudioFile_80.onplaying = function () {
  andréIIsPlaying_80 = true;
  andréIsPlayButtonSvg_80.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
andréAudioFile_80.onpause = function () {
  andréIIsPlaying_80 = false;
  andréIsPlayButtonSvg_80.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
andréAudioFile_80.onended = function () {
  andréIIsPlaying_80 = false;
  andréIsPlayButtonSvg_80.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const andreasgermanAudioFile_81 = document.getElementById(
  "andreasgerman__audio"
);
let andreasgermanIsPlayButtonSvg_81 =
  document.getElementById("andreasgerman__svg");
var andreasgermanIsPlaying_81 = false;
function andreasgermanTogglePlay_81() {
  andreasgermanIsPlaying_81
    ? andreasgermanAudioFile_81.pause()
    : andreasgermanAudioFile_81.play();
}

andreasgermanAudioFile_81.onplaying = function () {
  andreasgermanIsPlaying_81 = true;
  andreasgermanIsPlayButtonSvg_81.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
andreasgermanAudioFile_81.onpause = function () {
  andreasgermanIsPlaying_81 = false;
  andreasgermanIsPlayButtonSvg_81.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
andreasgermanAudioFile_81.onended = function () {
  andreasgermanIsPlaying_81 = false;
  andreasgermanIsPlayButtonSvg_81.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const andrewsmoothAudioFile_82 = document.getElementById("andrewsmooth__audio");
let andrewsmoothIsPlayButtonSvg_82 =
  document.getElementById("andrewsmooth__svg");
var andrewsmoothIsPlaying_82 = false;
function andrewsmoothTogglePlay_82() {
  andrewsmoothIsPlaying_82
    ? andrewsmoothAudioFile_82.pause()
    : andrewsmoothAudioFile_82.play();
}

andrewsmoothAudioFile_82.onplaying = function () {
  andrewsmoothIsPlaying_82 = true;
  andrewsmoothIsPlayButtonSvg_82.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
andrewsmoothAudioFile_82.onpause = function () {
  andrewsmoothIsPlaying_82 = false;
  andrewsmoothIsPlayButtonSvg_82.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
andrewsmoothAudioFile_82.onended = function () {
  andrewsmoothIsPlaying_82 = false;
  andrewsmoothIsPlayButtonSvg_82.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const andyactingAudioFile_83 = document.getElementById("andyacting__audio");
let andyactingIsPlayButtonSvg_83 = document.getElementById("andyacting__svg");
var andyactingIsPlaying_83 = false;
function andyactingTogglePlay_83() {
  andyactingIsPlaying_83
    ? andyactingAudioFile_83.pause()
    : andyactingAudioFile_83.play();
}

andyactingAudioFile_83.onplaying = function () {
  andyactingIsPlaying_83 = true;
  andyactingIsPlayButtonSvg_83.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
andyactingAudioFile_83.onpause = function () {
  andyactingIsPlaying_83 = false;
  andyactingIsPlayButtonSvg_83.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
andyactingAudioFile_83.onended = function () {
  andyactingIsPlaying_83 = false;
  andyactingIsPlayButtonSvg_83.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const angelapodcastAudioFile_84 = document.getElementById(
  "angelapodcast__audio"
);
let angelapodcastIsPlayButtonSvg_84 =
  document.getElementById("angelapodcast__svg");
var angelapodcastIsPlaying_84 = false;
function angelapodcastTogglePlay_84() {
  angelapodcastIsPlaying_84
    ? angelapodcastAudioFile_84.pause()
    : angelapodcastAudioFile_84.play();
}

angelapodcastAudioFile_84.onplaying = function () {
  angelapodcastIsPlaying_84 = true;
  angelapodcastIsPlayButtonSvg_84.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
angelapodcastAudioFile_84.onpause = function () {
  angelapodcastIsPlaying_84 = false;
  angelapodcastIsPlayButtonSvg_84.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
angelapodcastAudioFile_84.onended = function () {
  angelapodcastIsPlaying_84 = false;
  angelapodcastIsPlayButtonSvg_84.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const anikaanimatedAudioFile_85 = document.getElementById(
  "anikaanimated__audio"
);
let anikaanimatedIsPlayButtonSvg_85 =
  document.getElementById("anikaanimated__svg");
var anikaanimatedIsPlaying_85 = false;
function anikaanimatedTogglePlay_85() {
  anikaanimatedIsPlaying_85
    ? anikaanimatedAudioFile_85.pause()
    : anikaanimatedAudioFile_85.play();
}

anikaanimatedAudioFile_85.onplaying = function () {
  anikaanimatedIsPlaying_85 = true;
  anikaanimatedIsPlayButtonSvg_85.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
anikaanimatedAudioFile_85.onpause = function () {
  anikaanimatedIsPlaying_85 = false;
  anikaanimatedIsPlayButtonSvg_85.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
anikaanimatedAudioFile_85.onended = function () {
  anikaanimatedIsPlaying_85 = false;
  anikaanimatedIsPlayButtonSvg_85.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const anjalisoothingAudioFile_86 = document.getElementById(
  "anjalisoothing__audio"
);
let anjalisoothingIsPlayButtonSvg_86 = document.getElementById(
  "anjalisoothing__svg"
);
var anjalisoothingIsPlaying_86 = false;
function anjalisoothingTogglePlay_86() {
  anjalisoothingIsPlaying_86
    ? anjalisoothingAudioFile_86.pause()
    : anjalisoothingAudioFile_86.play();
}

anjalisoothingAudioFile_86.onplaying = function () {
  anjalisoothingIsPlaying_86 = true;
  anjalisoothingIsPlayButtonSvg_86.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
anjalisoothingAudioFile_86.onpause = function () {
  anjalisoothingIsPlaying_86 = false;
  anjalisoothingIsPlayButtonSvg_86.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
anjalisoothingAudioFile_86.onended = function () {
  anjalisoothingIsPlaying_86 = false;
  anjalisoothingIsPlayButtonSvg_86.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const annakimAudioFile_87 = document.getElementById("annakim__audio");
let annakimIsPlayButtonSvg_87 = document.getElementById("annakim__svg");
var annakimIsPlaying_87 = false;
function annakimTogglePlay_87() {
  annakimIsPlaying_87
    ? annakimAudioFile_87.pause()
    : annakimAudioFile_87.play();
}

annakimAudioFile_87.onplaying = function () {
  annakimIsPlaying_87 = true;
  annakimIsPlayButtonSvg_87.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
annakimAudioFile_87.onpause = function () {
  annakimIsPlaying_87 = false;
  annakimIsPlayButtonSvg_87.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
annakimAudioFile_87.onended = function () {
  annakimIsPlaying_87 = false;
  annakimIsPlayButtonSvg_87.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const anniekAudioFile_88 = document.getElementById("anniek__audio");
let anniekIsPlayButtonSvg_88 = document.getElementById("anniek__svg");
var anniekIsPlaying_88 = false;
function anniekTogglePlay_88() {
  anniekIsPlaying_88 ? anniekAudioFile_88.pause() : anniekAudioFile_88.play();
}

anniekAudioFile_88.onplaying = function () {
  anniekIsPlaying_88 = true;
  anniekIsPlayButtonSvg_88.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
anniekAudioFile_88.onpause = function () {
  anniekIsPlaying_88 = false;
  anniekIsPlayButtonSvg_88.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
anniekAudioFile_88.onended = function () {
  anniekIsPlaying_88 = false;
  anniekIsPlayButtonSvg_88.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const antondarkAudioFile_89 = document.getElementById("antondark__audio");
let antondarkIsPlayButtonSvg_89 = document.getElementById("antondark__svg");
var antondarkIsPlaying_89 = false;
function antondarkTogglePlay_89() {
  antondarkIsPlaying_89
    ? antondarkAudioFile_89.pause()
    : antondarkAudioFile_89.play();
}

antondarkAudioFile_89.onplaying = function () {
  antondarkIsPlaying_89 = true;
  antondarkIsPlayButtonSvg_89.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
antondarkAudioFile_89.onpause = function () {
  antondarkIsPlaying_89 = false;
  antondarkIsPlayButtonSvg_89.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
antondarkAudioFile_89.onended = function () {
  antondarkIsPlaying_89 = false;
  antondarkIsPlayButtonSvg_89.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const antonnarratorAudioFile_90 = document.getElementById(
  "antonnarrator__audio"
);
let antonnarratorIsPlayButtonSvg_90 =
  document.getElementById("antonnarrator__svg");
var antonnarratorIsPlaying_90 = false;
function antonnarratorTogglePlay_90() {
  antonnarratorIsPlaying_90
    ? antonnarratorAudioFile_90.pause()
    : antonnarratorAudioFile_90.play();
}

antonnarratorAudioFile_90.onplaying = function () {
  antonnarratorIsPlaying_90 = true;
  antonnarratorIsPlayButtonSvg_90.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
antonnarratorAudioFile_90.onpause = function () {
  antonnarratorIsPlaying_90 = false;
  antonnarratorIsPlayButtonSvg_90.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
antonnarratorAudioFile_90.onended = function () {
  antonnarratorIsPlaying_90 = false;
  antonnarratorIsPlayButtonSvg_90.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const antonioactingAudioFile_91 = document.getElementById(
  "antonioacting__audio"
);
let antonioactingIsPlayButtonSvg_91 =
  document.getElementById("antonioacting__svg");
var antonioactingIsPlaying_91 = false;
function antonioactingTogglePlay_91() {
  antonioactingIsPlaying_91
    ? antonioactingAudioFile_91.pause()
    : antonioactingAudioFile_91.play();
}

antonioactingAudioFile_91.onplaying = function () {
  antonioactingIsPlaying_91 = true;
  antonioactingIsPlayButtonSvg_91.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
antonioactingAudioFile_91.onpause = function () {
  antonioactingIsPlaying_91 = false;
  antonioactingIsPlayButtonSvg_91.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
antonioactingAudioFile_91.onended = function () {
  antonioactingIsPlaying_91 = false;
  antonioactingIsPlayButtonSvg_91.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const anushrinaturalAudioFile_92 = document.getElementById(
  "anushrinatural__audio"
);
let anushrinaturalIsPlayButtonSvg_92 = document.getElementById(
  "anushrinatural__svg"
);
var anushrinaturalIsPlaying_92 = false;
function anushrinaturalTogglePlay_92() {
  anushrinaturalIsPlaying_92
    ? anushrinaturalAudioFile_92.pause()
    : anushrinaturalAudioFile_92.play();
}

anushrinaturalAudioFile_92.onplaying = function () {
  anushrinaturalIsPlaying_92 = true;
  anushrinaturalIsPlayButtonSvg_92.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
anushrinaturalAudioFile_92.onpause = function () {
  anushrinaturalIsPlaying_92 = false;
  anushrinaturalIsPlayButtonSvg_92.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
anushrinaturalAudioFile_92.onended = function () {
  anushrinaturalIsPlaying_92 = false;
  anushrinaturalIsPlayButtonSvg_92.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const apollodocumentaryAudioFile_93 = document.getElementById(
  "apollodocumentary__audio"
);
let apollodocumentaryIsPlayButtonSvg_93 = document.getElementById(
  "apollodocumentary__svg"
);
var apollodocumentaryIsPlaying_93 = false;
function apollodocumentaryTogglePlay_93() {
  apollodocumentaryIsPlaying_93
    ? apollodocumentaryAudioFile_93.pause()
    : apollodocumentaryAudioFile_93.play();
}

apollodocumentaryAudioFile_93.onplaying = function () {
  apollodocumentaryIsPlaying_93 = true;
  apollodocumentaryIsPlayButtonSvg_93.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
apollodocumentaryAudioFile_93.onpause = function () {
  apollodocumentaryIsPlaying_93 = false;
  apollodocumentaryIsPlayButtonSvg_93.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
apollodocumentaryAudioFile_93.onended = function () {
  apollodocumentaryIsPlaying_93 = false;
  apollodocumentaryIsPlayButtonSvg_93.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const applequirkyAudioFile_94 = document.getElementById("applequirky__audio");
let applequirkyIsPlayButtonSvg_94 = document.getElementById("applequirky__svg");
var applequirkyIsPlaying_94 = false;
function applequirkyTogglePlay_94() {
  applequirkyIsPlaying_94
    ? applequirkyAudioFile_94.pause()
    : applequirkyAudioFile_94.play();
}

applequirkyAudioFile_94.onplaying = function () {
  applequirkyIsPlaying_94 = true;
  applequirkyIsPlayButtonSvg_94.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
applequirkyAudioFile_94.onpause = function () {
  applequirkyIsPlaying_94 = false;
  applequirkyIsPlayButtonSvg_94.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
applequirkyAudioFile_94.onended = function () {
  applequirkyIsPlaying_94 = false;
  applequirkyIsPlayButtonSvg_94.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const arabellanarratorAudioFile_95 = document.getElementById(
  "arabellanarrator__audio"
);
let arabellanarratorIsPlayButtonSvg_95 = document.getElementById(
  "arabellanarrator__svg"
);
var arabellanarratorIsPlaying_95 = false;
function arabellanarratorTogglePlay_95() {
  arabellanarratorIsPlaying_95
    ? arabellanarratorAudioFile_95.pause()
    : arabellanarratorAudioFile_95.play();
}

arabellanarratorAudioFile_95.onplaying = function () {
  arabellanarratorIsPlaying_95 = true;
  arabellanarratorIsPlayButtonSvg_95.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
arabellanarratorAudioFile_95.onpause = function () {
  arabellanarratorIsPlaying_95 = false;
  arabellanarratorIsPlayButtonSvg_95.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
arabellanarratorAudioFile_95.onended = function () {
  arabellanarratorIsPlaying_95 = false;
  arabellanarratorIsPlayButtonSvg_95.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const archerconversationalAudioFile_96 = document.getElementById(
  "archerconversational__audio"
);
let archerconversationalIsPlayButtonSvg_96 = document.getElementById(
  "archerconversational__svg"
);
var archerconversationalIsPlaying_96 = false;
function archerconversationalTogglePlay_96() {
  archerconversationalIsPlaying_96
    ? archerconversationalAudioFile_96.pause()
    : archerconversationalAudioFile_96.play();
}

archerconversationalAudioFile_96.onplaying = function () {
  archerconversationalIsPlaying_96 = true;
  archerconversationalIsPlayButtonSvg_96.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
archerconversationalAudioFile_96.onpause = function () {
  archerconversationalIsPlaying_96 = false;
  archerconversationalIsPlayButtonSvg_96.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
archerconversationalAudioFile_96.onended = function () {
  archerconversationalIsPlaying_96 = false;
  archerconversationalIsPlayButtonSvg_96.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const ariannahuffingtonAudioFile_97 = document.getElementById(
  "ariannahuffington__audio"
);
let ariannahuffingtonIsPlayButtonSvg_97 = document.getElementById(
  "ariannahuffington__svg"
);
var ariannahuffingtonIsPlaying_97 = false;
function ariannahuffingtonTogglePlay_97() {
  ariannahuffingtonIsPlaying_97
    ? ariannahuffingtonAudioFile_97.pause()
    : ariannahuffingtonAudioFile_97.play();
}

ariannahuffingtonAudioFile_97.onplaying = function () {
  ariannahuffingtonIsPlaying_97 = true;
  ariannahuffingtonIsPlayButtonSvg_97.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
ariannahuffingtonAudioFile_97.onpause = function () {
  ariannahuffingtonIsPlaying_97 = false;
  ariannahuffingtonIsPlayButtonSvg_97.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
ariannahuffingtonAudioFile_97.onended = function () {
  ariannahuffingtonIsPlaying_97 = false;
  ariannahuffingtonIsPlayButtonSvg_97.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const arthurenergeticAudioFile_98 = document.getElementById(
  "arthurenergetic__audio"
);
let arthurenergeticIsPlayButtonSvg_98 = document.getElementById(
  "arthurenergetic__svg"
);
var arthurenergeticIsPlaying_98 = false;
function arthurenergeticTogglePlay_98() {
  arthurenergeticIsPlaying_98
    ? arthurenergeticAudioFile_98.pause()
    : arthurenergeticAudioFile_98.play();
}

arthurenergeticAudioFile_98.onplaying = function () {
  arthurenergeticIsPlaying_98 = true;
  arthurenergeticIsPlayButtonSvg_98.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
arthurenergeticAudioFile_98.onpause = function () {
  arthurenergeticIsPlaying_98 = false;
  arthurenergeticIsPlayButtonSvg_98.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
arthurenergeticAudioFile_98.onended = function () {
  arthurenergeticIsPlaying_98 = false;
  arthurenergeticIsPlayButtonSvg_98.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const arthuractingAudioFile_99 = document.getElementById("arthuracting__audio");
let arthuractingIsPlayButtonSvg_99 =
  document.getElementById("arthuracting__svg");
var arthuractingIsPlaying_99 = false;
function arthuractingTogglePlay_99() {
  arthuractingIsPlaying_99
    ? arthuractingAudioFile_99.pause()
    : arthuractingAudioFile_99.play();
}

arthuractingAudioFile_99.onplaying = function () {
  arthuractingIsPlaying_99 = true;
  arthuractingIsPlayButtonSvg_99.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
arthuractingAudioFile_99.onpause = function () {
  arthuractingIsPlaying_99 = false;
  arthuractingIsPlayButtonSvg_99.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
arthuractingAudioFile_99.onended = function () {
  arthuractingIsPlaying_99 = false;
  arthuractingIsPlayButtonSvg_99.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const asharstorytellerAudioFile_100 = document.getElementById(
  "asharstoryteller__audio"
);
let asharstorytellerIsPlayButtonSvg_100 = document.getElementById(
  "asharstoryteller__svg"
);
var asharstorytellerIsPlaying_100 = false;
function asharstorytellerTogglePlay_100() {
  asharstorytellerIsPlaying_100
    ? asharstorytellerAudioFile_100.pause()
    : asharstorytellerAudioFile_100.play();
}

asharstorytellerAudioFile_100.onplaying = function () {
  asharstorytellerIsPlaying_100 = true;
  asharstorytellerIsPlayButtonSvg_100.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
asharstorytellerAudioFile_100.onpause = function () {
  asharstorytellerIsPlaying_100 = false;
  asharstorytellerIsPlayButtonSvg_100.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
asharstorytellerAudioFile_100.onended = function () {
  asharstorytellerIsPlaying_100 = false;
  asharstorytellerIsPlayButtonSvg_100.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const ashishhindistorytellerAudioFile_101 = document.getElementById(
  "ashishhindistoryteller__audio"
);
let ashishhindistorytellerIsPlayButtonSvg_101 = document.getElementById(
  "ashishhindistoryteller__svg"
);
var ashishhindistorytellerIsPlaying_101 = false;
function ashishhindistorytellerTogglePlay_101() {
  ashishhindistorytellerIsPlaying_101
    ? ashishhindistorytellerAudioFile_101.pause()
    : ashishhindistorytellerAudioFile_101.play();
}

ashishhindistorytellerAudioFile_101.onplaying = function () {
  ashishhindistorytellerIsPlaying_101 = true;
  ashishhindistorytellerIsPlayButtonSvg_101.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
ashishhindistorytellerAudioFile_101.onpause = function () {
  ashishhindistorytellerIsPlaying_101 = false;
  ashishhindistorytellerIsPlayButtonSvg_101.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
ashishhindistorytellerAudioFile_101.onended = function () {
  ashishhindistorytellerIsPlaying_101 = false;
  ashishhindistorytellerIsPlayButtonSvg_101.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const ashleytravelagencyAudioFile_102 = document.getElementById(
  "ashleytravelagency__audio"
);
let ashleytravelagencyIsPlayButtonSvg_102 = document.getElementById(
  "ashleytravelagency__svg"
);
var ashleytravelagencyIsPlaying_102 = false;
function ashleytravelagencyTogglePlay_102() {
  ashleytravelagencyIsPlaying_102
    ? ashleytravelagencyAudioFile_102.pause()
    : ashleytravelagencyAudioFile_102.play();
}

ashleytravelagencyAudioFile_102.onplaying = function () {
  ashleytravelagencyIsPlaying_102 = true;
  ashleytravelagencyIsPlayButtonSvg_102.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
ashleytravelagencyAudioFile_102.onpause = function () {
  ashleytravelagencyIsPlaying_102 = false;
  ashleytravelagencyIsPlayButtonSvg_102.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
ashleytravelagencyAudioFile_102.onended = function () {
  ashleytravelagencyIsPlaying_102 = false;
  ashleytravelagencyIsPlayButtonSvg_102.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const frenchstorytellerAudioFile_103 = document.getElementById(
  "frenchstoryteller__audio"
);
let frenchstorytellerIsPlayButtonSvg_103 = document.getElementById(
  "frenchstoryteller__svg"
);
var frenchstorytellerIsPlaying_103 = false;
function frenchstorytellerTogglePlay_103() {
  frenchstorytellerIsPlaying_103
    ? frenchstorytellerAudioFile_103.pause()
    : frenchstorytellerAudioFile_103.play();
}

frenchstorytellerAudioFile_103.onplaying = function () {
  frenchstorytellerIsPlaying_103 = true;
  frenchstorytellerIsPlayButtonSvg_103.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
frenchstorytellerAudioFile_103.onpause = function () {
  frenchstorytellerIsPlaying_103 = false;
  frenchstorytellerIsPlayButtonSvg_103.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
frenchstorytellerAudioFile_103.onended = function () {
  frenchstorytellerIsPlaying_103 = false;
  frenchstorytellerIsPlayButtonSvg_103.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const audreyfrenchAudioFile_104 = document.getElementById(
  "audreyfrench__audio"
);
let audreyfrenchIsPlayButtonSvg_104 =
  document.getElementById("audreyfrench__svg");
var audreyfrenchIsPlaying_104 = false;
function audreyfrenchTogglePlay_104() {
  audreyfrenchIsPlaying_104
    ? audreyfrenchAudioFile_104.pause()
    : audreyfrenchAudioFile_104.play();
}

audreyfrenchAudioFile_104.onplaying = function () {
  audreyfrenchIsPlaying_104 = true;
  audreyfrenchIsPlayButtonSvg_104.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
audreyfrenchAudioFile_104.onpause = function () {
  audreyfrenchIsPlaying_104 = false;
  audreyfrenchIsPlayButtonSvg_104.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
audreyfrenchAudioFile_104.onended = function () {
  audreyfrenchIsPlaying_104 = false;
  audreyfrenchIsPlayButtonSvg_104.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const austindramaticnarrationAudioFile_105 = document.getElementById(
  "austindramaticnarration__audio"
);
let austindramaticnarrationIsPlayButtonSvg_105 = document.getElementById(
  "austindramaticnarration__svg"
);
var austindramaticnarrationIsPlaying_105 = false;
function austindramaticnarrationTogglePlay_105() {
  austindramaticnarrationIsPlaying_105
    ? austindramaticnarrationAudioFile_105.pause()
    : austindramaticnarrationAudioFile_105.play();
}

austindramaticnarrationAudioFile_105.onplaying = function () {
  austindramaticnarrationIsPlaying_105 = true;
  austindramaticnarrationIsPlayButtonSvg_105.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
austindramaticnarrationAudioFile_105.onpause = function () {
  austindramaticnarrationIsPlaying_105 = false;
  austindramaticnarrationIsPlayButtonSvg_105.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
austindramaticnarrationAudioFile_105.onended = function () {
  austindramaticnarrationIsPlaying_105 = false;
  austindramaticnarrationIsPlayButtonSvg_105.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const autumnveilwarmAudioFile_106 = document.getElementById(
  "autumnveilwarm__audio"
);
let autumnveilwarmIsPlayButtonSvg_106 = document.getElementById(
  "autumnveilwarm__svg"
);
var autumnveilwarmIsPlaying_106 = false;
function autumnveilwarmTogglePlay_106() {
  autumnveilwarmIsPlaying_106
    ? autumnveilwarmAudioFile_106.pause()
    : autumnveilwarmAudioFile_106.play();
}

autumnveilwarmAudioFile_106.onplaying = function () {
  autumnveilwarmIsPlaying_106 = true;
  autumnveilwarmIsPlayButtonSvg_106.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
autumnveilwarmAudioFile_106.onpause = function () {
  autumnveilwarmIsPlaying_106 = false;
  autumnveilwarmIsPlayButtonSvg_106.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
autumnveilwarmAudioFile_106.onended = function () {
  autumnveilwarmIsPlaying_106 = false;
  autumnveilwarmIsPlayButtonSvg_106.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const avagermanAudioFile_107 = document.getElementById("avagerman__audio");
let avagermanIsPlayButtonSvg_107 = document.getElementById("avagerman__svg");
var avagermanIsPlaying_107 = false;
function avagermanTogglePlay_107() {
  avagermanIsPlaying_107
    ? avagermanAudioFile_107.pause()
    : avagermanAudioFile_107.play();
}

avagermanAudioFile_107.onplaying = function () {
  avagermanIsPlaying_107 = true;
  avagermanIsPlayButtonSvg_107.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
avagermanAudioFile_107.onpause = function () {
  avagermanIsPlaying_107 = false;
  avagermanIsPlayButtonSvg_107.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
avagermanAudioFile_107.onended = function () {
  avagermanIsPlaying_107 = false;
  avagermanIsPlayButtonSvg_107.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const avendroturkishAudioFile_108 = document.getElementById(
  "avendroturkish__audio"
);
let avendroturkishIsPlayButtonSvg_108 = document.getElementById(
  "avendroturkish__svg"
);
var avendroturkishIsPlaying_108 = false;
function avendroturkishTogglePlay_108() {
  avendroturkishIsPlaying_108
    ? avendroturkishAudioFile_108.pause()
    : avendroturkishAudioFile_108.play();
}

avendroturkishAudioFile_108.onplaying = function () {
  avendroturkishIsPlaying_108 = true;
  avendroturkishIsPlayButtonSvg_108.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
avendroturkishAudioFile_108.onpause = function () {
  avendroturkishIsPlaying_108 = false;
  avendroturkishIsPlayButtonSvg_108.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
avendroturkishAudioFile_108.onended = function () {
  avendroturkishIsPlaying_108 = false;
  avendroturkishIsPlayButtonSvg_108.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const ayeshaenergeticindianAudioFile_109 = document.getElementById(
  "ayeshaenergeticindian__audio"
);
let ayeshaenergeticindianIsPlayButtonSvg_109 = document.getElementById(
  "ayeshaenergeticindian__svg"
);
var ayeshaenergeticindianIsPlaying_109 = false;
function ayeshaenergeticindianTogglePlay_109() {
  ayeshaenergeticindianIsPlaying_109
    ? ayeshaenergeticindianAudioFile_109.pause()
    : ayeshaenergeticindianAudioFile_109.play();
}

ayeshaenergeticindianAudioFile_109.onplaying = function () {
  ayeshaenergeticindianIsPlaying_109 = true;
  ayeshaenergeticindianIsPlayButtonSvg_109.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
ayeshaenergeticindianAudioFile_109.onpause = function () {
  ayeshaenergeticindianIsPlaying_109 = false;
  ayeshaenergeticindianIsPlayButtonSvg_109.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
ayeshaenergeticindianAudioFile_109.onended = function () {
  ayeshaenergeticindianIsPlaying_109 = false;
  ayeshaenergeticindianIsPlayButtonSvg_109.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const oxleyhardscrabbleAudioFile_110 = document.getElementById(
  "oxleyhardscrabble__audio"
);
let oxleyhardscrabbleIsPlayButtonSvg_110 = document.getElementById(
  "oxleyhardscrabble__svg"
);
var oxleyhardscrabbleIsPlaying_110 = false;
function oxleyhardscrabbleTogglePlay_110() {
  oxleyhardscrabbleIsPlaying_110
    ? oxleyhardscrabbleAudioFile_110.pause()
    : oxleyhardscrabbleAudioFile_110.play();
}

oxleyhardscrabbleAudioFile_110.onplaying = function () {
  oxleyhardscrabbleIsPlaying_110 = true;
  oxleyhardscrabbleIsPlayButtonSvg_110.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
oxleyhardscrabbleAudioFile_110.onpause = function () {
  oxleyhardscrabbleIsPlaying_110 = false;
  oxleyhardscrabbleIsPlayButtonSvg_110.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
oxleyhardscrabbleAudioFile_110.onended = function () {
  oxleyhardscrabbleIsPlaying_110 = false;
  oxleyhardscrabbleIsPlayButtonSvg_110.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const giffenconfidentAudioFile_111 = document.getElementById(
  "giffenconfident__audio"
);
let giffenconfidentIsPlayButtonSvg_111 = document.getElementById(
  "giffenconfident__svg"
);
var giffenconfidentIsPlaying_111 = false;
function giffenconfidentTogglePlay_111() {
  giffenconfidentIsPlaying_111
    ? giffenconfidentAudioFile_111.pause()
    : giffenconfidentAudioFile_111.play();
}

giffenconfidentAudioFile_111.onplaying = function () {
  giffenconfidentIsPlaying_111 = true;
  giffenconfidentIsPlayButtonSvg_111.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
giffenconfidentAudioFile_111.onpause = function () {
  giffenconfidentIsPlaying_111 = false;
  giffenconfidentIsPlayButtonSvg_111.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
giffenconfidentAudioFile_111.onended = function () {
  giffenconfidentIsPlaying_111 = false;
  giffenconfidentIsPlayButtonSvg_111.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const balazscommentorAudioFile_112 = document.getElementById(
  "balazscommentor__audio"
);
let balazscommentorIsPlayButtonSvg_112 = document.getElementById(
  "balazscommentor__svg"
);
var balazscommentorIsPlaying_112 = false;
function balazscommentorTogglePlay_112() {
  balazscommentorIsPlaying_112
    ? balazscommentorAudioFile_112.pause()
    : balazscommentorAudioFile_112.play();
}

balazscommentorAudioFile_112.onplaying = function () {
  balazscommentorIsPlaying_112 = true;
  balazscommentorIsPlayButtonSvg_112.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
balazscommentorAudioFile_112.onpause = function () {
  balazscommentorIsPlaying_112 = false;
  balazscommentorIsPlayButtonSvg_112.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
balazscommentorAudioFile_112.onended = function () {
  balazscommentorIsPlaying_112 = false;
  balazscommentorIsPlayButtonSvg_112.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const balkanikaslavicnarratorAudioFile_113 = document.getElementById(
  "balkanikaslavicnarrator__audio"
);
let balkanikaslavicnarratorIsPlayButtonSvg_113 = document.getElementById(
  "balkanikaslavicnarrator__svg"
);
var balkanikaslavicnarratorIsPlaying_113 = false;
function balkanikaslavicnarratorTogglePlay_113() {
  balkanikaslavicnarratorIsPlaying_113
    ? balkanikaslavicnarratorAudioFile_113.pause()
    : balkanikaslavicnarratorAudioFile_113.play();
}

balkanikaslavicnarratorAudioFile_113.onplaying = function () {
  balkanikaslavicnarratorIsPlaying_113 = true;
  balkanikaslavicnarratorIsPlayButtonSvg_113.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
balkanikaslavicnarratorAudioFile_113.onpause = function () {
  balkanikaslavicnarratorIsPlaying_113 = false;
  balkanikaslavicnarratorIsPlayButtonSvg_113.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
balkanikaslavicnarratorAudioFile_113.onended = function () {
  balkanikaslavicnarratorIsPlaying_113 = false;
  balkanikaslavicnarratorIsPlayButtonSvg_113.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const bárbaraspanishAudioFile_114 = document.getElementById(
  "bárbaraspanish__audio"
);
let bárbaraspanishIsPlayButtonSvg_114 = document.getElementById(
  "bárbaraspanish__svg"
);
var bárbaraspanishIsPlaying_114 = false;
function bárbaraspanishTogglePlay_114() {
  bárbaraspanishIsPlaying_114
    ? bárbaraspanishAudioFile_114.pause()
    : bárbaraspanishAudioFile_114.play();
}

bárbaraspanishAudioFile_114.onplaying = function () {
  bárbaraspanishIsPlaying_114 = true;
  bárbaraspanishIsPlayButtonSvg_114.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
bárbaraspanishAudioFile_114.onpause = function () {
  bárbaraspanishIsPlaying_114 = false;
  bárbaraspanishIsPlayButtonSvg_114.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
bárbaraspanishAudioFile_114.onended = function () {
  bárbaraspanishIsPlaying_114 = false;
  bárbaraspanishIsPlayButtonSvg_114.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const bartholomeusbösewichtAudioFile_115 = document.getElementById(
  "bartholomeusbösewicht__audio"
);
let bartholomeusbösewichtIsPlayButtonSvg_115 = document.getElementById(
  "bartholomeusbösewicht__svg"
);
var bartholomeusbösewichtIsPlaying_115 = false;
function bartholomeusbösewichthTogglePlay_115() {
  bartholomeusbösewichtIsPlaying_115
    ? bartholomeusbösewichtAudioFile_115.pause()
    : bartholomeusbösewichtAudioFile_115.play();
}

bartholomeusbösewichtAudioFile_115.onplaying = function () {
  bartholomeusbösewichtIsPlaying_115 = true;
  bartholomeusbösewichtIsPlayButtonSvg_115.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
bartholomeusbösewichtAudioFile_115.onpause = function () {
  bartholomeusbösewichtIsPlaying_115 = false;
  bartholomeusbösewichtIsPlayButtonSvg_115.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
bartholomeusbösewichtAudioFile_115.onended = function () {
  bartholomeusbösewichtIsPlaying_115 = false;
  bartholomeusbösewichtIsPlayButtonSvg_115.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const beatapropolishAudioFile_116 = document.getElementById(
  "beatapropolish__audio"
);
let beatapropolishIsPlayButtonSvg_116 = document.getElementById(
  "beatapropolish__svg"
);
var beatapropolishIsPlaying_116 = false;
function beatapropolishTogglePlay_116() {
  beatapropolishIsPlaying_116
    ? beatapropolishAudioFile_116.pause()
    : beatapropolishAudioFile_116.play();
}

beatapropolishAudioFile_116.onplaying = function () {
  beatapropolishIsPlaying_116 = true;
  beatapropolishIsPlayButtonSvg_116.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
beatapropolishAudioFile_116.onpause = function () {
  beatapropolishIsPlaying_116 = false;
  beatapropolishIsPlayButtonSvg_116.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
beatapropolishAudioFile_116.onended = function () {
  beatapropolishIsPlaying_116 = false;
  beatapropolishIsPlayButtonSvg_116.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const beeardclearAudioFile_117 = document.getElementById("beeardclear__audio");
let beeardclearIsPlayButtonSvg_117 =
  document.getElementById("beeardclear__svg");
var beeardclearIsPlaying_117 = false;
function beeardclearTogglePlay_117() {
  beeardclearIsPlaying_117
    ? beeardclearAudioFile_117.pause()
    : beeardclearAudioFile_117.play();
}

beeardclearAudioFile_117.onplaying = function () {
  beeardclearIsPlaying_117 = true;
  beeardclearIsPlayButtonSvg_117.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
beeardclearAudioFile_117.onpause = function () {
  beeardclearIsPlaying_117 = false;
  beeardclearIsPlayButtonSvg_117.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
beeardclearAudioFile_117.onended = function () {
  beeardclearIsPlaying_117 = false;
  beeardclearIsPlayButtonSvg_117.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const belleconversationalAudioFile_118 = document.getElementById(
  "belleconversational__audio"
);
let belleconversationalIsPlayButtonSvg_118 = document.getElementById(
  "belleconversational__svg"
);
var belleconversationalIsPlaying_118 = false;
function belleconversationalTogglePlay_118() {
  belleconversationalIsPlaying_118
    ? belleconversationalAudioFile_118.pause()
    : belleconversationalAudioFile_118.play();
}

belleconversationalAudioFile_118.onplaying = function () {
  belleconversationalIsPlaying_118 = true;
  belleconversationalIsPlayButtonSvg_118.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
belleconversationalAudioFile_118.onpause = function () {
  belleconversationalIsPlaying_118 = false;
  belleconversationalIsPlayButtonSvg_118.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
belleconversationalAudioFile_118.onended = function () {
  belleconversationalIsPlaying_118 = false;
  belleconversationalIsPlayButtonSvg_118.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const belmadynamicAudioFile_119 = document.getElementById(
  "belmadynamic__audio"
);
let belmadynamicIsPlayButtonSvg_119 =
  document.getElementById("belmadynamic__svg");
var belmadynamicIsPlaying_119 = false;
function belmadynamicTogglePlay_119() {
  belmadynamicIsPlaying_119
    ? belmadynamicAudioFile_119.pause()
    : belmadynamicAudioFile_119.play();
}

belmadynamicAudioFile_119.onplaying = function () {
  belmadynamicIsPlaying_119 = true;
  belmadynamicIsPlayButtonSvg_119.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
belmadynamicAudioFile_119.onpause = function () {
  belmadynamicIsPlaying_119 = false;
  belmadynamicIsPlayButtonSvg_119.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
belmadynamicAudioFile_119.onended = function () {
  belmadynamicIsPlaying_119 = false;
  belmadynamicIsPlayButtonSvg_119.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const bengermanAudioFile_120 = document.getElementById("bengerman__audio");
let bengermanIsPlayButtonSvg_120 = document.getElementById("bengerman__svg");
var bengermanIsPlaying_120 = false;
function bengermanTogglePlay_120() {
  bengermanIsPlaying_120
    ? bengermanAudioFile_120.pause()
    : bengermanAudioFile_120.play();
}

bengermanAudioFile_120.onplaying = function () {
  bengermanIsPlaying_120 = true;
  bengermanIsPlayButtonSvg_120.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
bengermanAudioFile_120.onpause = function () {
  bengermanIsPlaying_120 = false;
  bengermanIsPlayButtonSvg_120.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
bengermanAudioFile_120.onended = function () {
  bengermanIsPlaying_120 = false;
  bengermanIsPlayButtonSvg_120.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const benjamindeepAudioFile_121 = document.getElementById(
  "benjamindeep__audio"
);
let benjamindeepIsPlayButtonSvg_121 =
  document.getElementById("benjamindeep__svg");
var benjamindeepIsPlaying_121 = false;
function benjamindeepTogglePlay_121() {
  benjamindeepIsPlaying_121
    ? benjamindeepAudioFile_121.pause()
    : benjamindeepAudioFile_121.play();
}

benjamindeepAudioFile_121.onplaying = function () {
  benjamindeepIsPlaying_121 = true;
  benjamindeepIsPlayButtonSvg_121.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
benjamindeepAudioFile_121.onpause = function () {
  benjamindeepIsPlaying_121 = false;
  benjamindeepIsPlayButtonSvg_121.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
benjamindeepAudioFile_121.onended = function () {
  benjamindeepIsPlaying_121 = false;
  benjamindeepIsPlayButtonSvg_121.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const benjicalmAudioFile_122 = document.getElementById("benjicalm__audio");
let benjicalmIsPlayButtonSvg_122 = document.getElementById("benjicalm__svg");
var benjicalmIsPlaying_122 = false;
function benjicalmTogglePlay_122() {
  benjicalmIsPlaying_122
    ? benjicalmAudioFile_122.pause()
    : benjicalmAudioFile_122.play();
}

benjicalmAudioFile_122.onplaying = function () {
  benjicalmIsPlaying_122 = true;
  benjicalmIsPlayButtonSvg_122.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
benjicalmAudioFile_122.onpause = function () {
  benjicalmIsPlaying_122 = false;
  benjicalmIsPlayButtonSvg_122.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
benjicalmAudioFile_122.onended = function () {
  benjicalmIsPlaying_122 = false;
  benjicalmIsPlayButtonSvg_122.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const bethgentleAudioFile_123 = document.getElementById("bethgentle__audio");
let bethgentleIsPlayButtonSvg_123 = document.getElementById("bethgentle__svg");
var bethgentleIsPlaying_123 = false;
function bethgentleTogglePlay_123() {
  bethgentleIsPlaying_123
    ? bethgentleAudioFile_123.pause()
    : bethgentleAudioFile_123.play();
}

bethgentleAudioFile_123.onplaying = function () {
  bethgentleIsPlaying_123 = true;
  bethgentleIsPlayButtonSvg_123.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
bethgentleAudioFile_123.onpause = function () {
  bethgentleIsPlaying_123 = false;
  bethgentleIsPlayButtonSvg_123.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
bethgentleAudioFile_123.onended = function () {
  bethgentleIsPlaying_123 = false;
  bethgentleIsPlayButtonSvg_123.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const bobenglishAudioFile_124 = document.getElementById("bobenglish__audio");
let bobenglishIsPlayButtonSvg_124 = document.getElementById("bobenglish__svg");
var bobenglishIsPlaying_124 = false;
function bobenglishTogglePlay_124() {
  bobenglishIsPlaying_124
    ? bobenglishAudioFile_124.pause()
    : bobenglishAudioFile_124.play();
}

bobenglishAudioFile_124.onplaying = function () {
  bobenglishIsPlaying_124 = true;
  bobenglishIsPlayButtonSvg_124.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
bobenglishAudioFile_124.onpause = function () {
  bobenglishIsPlaying_124 = false;
  bobenglishIsPlayButtonSvg_124.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
bobenglishAudioFile_124.onended = function () {
  bobenglishIsPlaying_124 = false;
  bobenglishIsPlayButtonSvg_124.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
const bookerstorymanAudioFile_125 = document.getElementById(
  "bookerstoryman__audio"
);
let bookerstorymanIsPlayButtonSvg_125 = document.getElementById(
  "bookerstoryman__svg"
);
var bookerstorymanIsPlaying_125 = false;
function bookerstorymanTogglePlay_125() {
  bookerstorymanIsPlaying_125
    ? bookerstorymanAudioFile_125.pause()
    : bookerstorymanAudioFile_125.play();
}

bookerstorymanAudioFile_125.onplaying = function () {
  bookerstorymanIsPlaying_125 = true;
  bookerstorymanIsPlayButtonSvg_125.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
bookerstorymanAudioFile_125.onpause = function () {
  bookerstorymanIsPlaying_125 = false;
  bookerstorymanIsPlayButtonSvg_125.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
bookerstorymanAudioFile_125.onended = function () {
  bookerstorymanIsPlaying_125 = false;
  bookerstorymanIsPlayButtonSvg_125.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const borgesAudioFile_126 = document.getElementById("borges__audio");
let borgesIsPlayButtonSvg_126 = document.getElementById("borges__svg");
var borgesIsPlaying_126 = false;
function borgesTogglePlay_126() {
  borgesIsPlaying_126
    ? borgesAudioFile_126.pause()
    : borgesAudioFile_126.play();
}

borgesAudioFile_126.onplaying = function () {
  borgesIsPlaying_126 = true;
  borgesIsPlayButtonSvg_126.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
borgesAudioFile_126.onpause = function () {
  borgesIsPlaying_126 = false;
  borgesIsPlayButtonSvg_126.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
borgesAudioFile_126.onended = function () {
  borgesIsPlaying_126 = false;
  borgesIsPlayButtonSvg_126.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const bostonbobwickedAudioFile_127 = document.getElementById(
  "bostonbobwicked__audio"
);
let bostonbobwickedIsPlayButtonSvg_127 = document.getElementById(
  "bostonbobwicked__svg"
);
var bostonbobwickedIsPlaying_127 = false;
function bostonbobwickedTogglePlay_127() {
  bostonbobwickedIsPlaying_127
    ? bostonbobwickedAudioFile_127.pause()
    : bostonbobwickedAudioFile_127.play();
}

bostonbobwickedAudioFile_127.onplaying = function () {
  bostonbobwickedIsPlaying_127 = true;
  bostonbobwickedIsPlayButtonSvg_127.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
bostonbobwickedAudioFile_127.onpause = function () {
  bostonbobwickedIsPlaying_127 = false;
  bostonbobwickedIsPlayButtonSvg_127.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
bostonbobwickedAudioFile_127.onended = function () {
  bostonbobwickedIsPlaying_127 = false;
  bostonbobwickedIsPlayButtonSvg_127.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const boydnarratorAudioFile_128 = document.getElementById(
  "boydnarrator__audio"
);
let boydnarratorIsPlayButtonSvg_128 =
  document.getElementById("boydnarrator__svg");
var boydnarratorIsPlaying_128 = false;
function boydnarratorTogglePlay_128() {
  boydnarratorIsPlaying_128
    ? boydnarratorAudioFile_128.pause()
    : boydnarratorAudioFile_128.play();
}

boydnarratorAudioFile_128.onplaying = function () {
  boydnarratorIsPlaying_128 = true;
  boydnarratorIsPlayButtonSvg_128.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
boydnarratorAudioFile_128.onpause = function () {
  boydnarratorIsPlaying_128 = false;
  boydnarratorIsPlayButtonSvg_128.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
boydnarratorAudioFile_128.onended = function () {
  boydnarratorIsPlaying_128 = false;
  boydnarratorIsPlayButtonSvg_128.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const buntyreelAudioFile_129 = document.getElementById("buntyreel__audio");
let buntyreelIsPlayButtonSvg_129 = document.getElementById("buntyreel__svg");
var buntyreelIsPlaying_129 = false;
function buntyreelTogglePlay_129() {
  buntyreelIsPlaying_129
    ? buntyreelAudioFile_129.pause()
    : buntyreelAudioFile_129.play();
}

buntyreelAudioFile_129.onplaying = function () {
  buntyreelIsPlaying_129 = true;
  buntyreelIsPlayButtonSvg_129.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
buntyreelAudioFile_129.onpause = function () {
  buntyreelIsPlaying_129 = false;
  buntyreelIsPlayButtonSvg_129.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
buntyreelAudioFile_129.onended = function () {
  buntyreelIsPlaying_129 = false;
  buntyreelIsPlayButtonSvg_129.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const busybeacorporateAudioFile_130 = document.getElementById(
  "busybeacorporate__audio"
);
let busybeacorporateIsPlayButtonSvg_130 = document.getElementById(
  "busybeacorporate__svg"
);
var busybeacorporateIsPlaying_130 = false;
function busybeacorporateTogglePlay_130() {
  busybeacorporateIsPlaying_130
    ? busybeacorporateAudioFile_130.pause()
    : busybeacorporateAudioFile_130.play();
}

busybeacorporateAudioFile_130.onplaying = function () {
  busybeacorporateIsPlaying_130 = true;
  busybeacorporateIsPlayButtonSvg_130.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
busybeacorporateAudioFile_130.onpause = function () {
  busybeacorporateIsPlaying_130 = false;
  busybeacorporateIsPlayButtonSvg_130.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
busybeacorporateAudioFile_130.onended = function () {
  busybeacorporateIsPlaying_130 = false;
  busybeacorporateIsPlayButtonSvg_130.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const caldeepAudioFile_131 = document.getElementById("caldeep__audio");
let caldeepIsPlayButtonSvg_131 = document.getElementById("caldeep__svg");
var caldeepIsPlaying_131 = false;
function caldeepTogglePlay_131() {
  caldeepIsPlaying_131
    ? caldeepAudioFile_131.pause()
    : caldeepAudioFile_131.play();
}

caldeepAudioFile_131.onplaying = function () {
  caldeepIsPlaying_131 = true;
  caldeepIsPlayButtonSvg_131.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
caldeepAudioFile_131.onpause = function () {
  caldeepIsPlaying_131 = false;
  caldeepIsPlayButtonSvg_131.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
caldeepAudioFile_131.onended = function () {
  caldeepIsPlaying_131 = false;
  caldeepIsPlayButtonSvg_131.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const otmanturkishaudioguideAudioFile_132 = document.getElementById(
  "otmanturkishaudioguide__audio"
);
let otmanturkishaudioguideIsPlayButtonSvg_132 = document.getElementById(
  "otmanturkishaudioguide__svg"
);
var otmanturkishaudioguideIsPlaying_132 = false;
function otmanturkishaudioguideTogglePlay_132() {
  otmanturkishaudioguideIsPlaying_132
    ? otmanturkishaudioguideAudioFile_132.pause()
    : otmanturkishaudioguideAudioFile_132.play();
}

otmanturkishaudioguideAudioFile_132.onplaying = function () {
  otmanturkishaudioguideIsPlaying_132 = true;
  otmanturkishaudioguideIsPlayButtonSvg_132.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
otmanturkishaudioguideAudioFile_132.onpause = function () {
  otmanturkishaudioguideIsPlaying_132 = false;
  otmanturkishaudioguideIsPlayButtonSvg_132.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
otmanturkishaudioguideAudioFile_132.onended = function () {
  otmanturkishaudioguideIsPlaying_132 = false;
  otmanturkishaudioguideIsPlayButtonSvg_132.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const camillemartinfrenchAudioFile_133 = document.getElementById(
  "camillemartinfrench__audio"
);
let camillemartinfrenchIsPlayButtonSvg_133 = document.getElementById(
  "camillemartinfrench__svg"
);
var camillemartinfrenchIsPlaying_133 = false;
function camillemartinfrenchTogglePlay_133() {
  camillemartinfrenchIsPlaying_133
    ? camillemartinfrenchAudioFile_133.pause()
    : camillemartinfrenchAudioFile_133.play();
}

camillemartinfrenchAudioFile_133.onplaying = function () {
  camillemartinfrenchIsPlaying_133 = true;
  camillemartinfrenchIsPlayButtonSvg_133.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
camillemartinfrenchAudioFile_133.onpause = function () {
  camillemartinfrenchIsPlaying_133 = false;
  camillemartinfrenchIsPlayButtonSvg_133.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
camillemartinfrenchAudioFile_133.onended = function () {
  camillemartinfrenchIsPlaying_133 = false;
  camillemartinfrenchIsPlayButtonSvg_133.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const canconversationalAudioFile_134 = document.getElementById(
  "canconversational__audio"
);
let canconversationalIsPlayButtonSvg_134 = document.getElementById(
  "canconversational__svg"
);
var canconversationalIsPlaying_134 = false;
function canconversationalTogglePlay_134() {
  canconversationalIsPlaying_134
    ? canconversationalAudioFile_134.pause()
    : canconversationalAudioFile_134.play();
}

canconversationalAudioFile_134.onplaying = function () {
  canconversationalIsPlaying_134 = true;
  canconversationalIsPlayButtonSvg_134.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
canconversationalAudioFile_134.onpause = function () {
  canconversationalIsPlaying_134 = false;
  canconversationalIsPlayButtonSvg_134.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
canconversationalAudioFile_134.onended = function () {
  canconversationalIsPlaying_134 = false;
  canconversationalIsPlayButtonSvg_134.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const carlachildrensstorynarratorAudioFile_135 = document.getElementById(
  "carlachildrensstorynarrator__audio"
);
let carlachildrensstorynarratorIsPlayButtonSvg_135 = document.getElementById(
  "carlachildrensstorynarrator__svg"
);
var carlachildrensstorynarratorIsPlaying_135 = false;
function carlachildrensstorynarratorTogglePlay_135() {
  carlachildrensstorynarratorIsPlaying_135
    ? carlachildrensstorynarratorAudioFile_135.pause()
    : carlachildrensstorynarratorAudioFile_135.play();
}

carlachildrensstorynarratorAudioFile_135.onplaying = function () {
  carlachildrensstorynarratorIsPlaying_135 = true;
  carlachildrensstorynarratorIsPlayButtonSvg_135.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
carlachildrensstorynarratorAudioFile_135.onpause = function () {
  carlachildrensstorynarratorIsPlaying_135 = false;
  carlachildrensstorynarratorIsPlayButtonSvg_135.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
carlachildrensstorynarratorAudioFile_135.onended = function () {
  carlachildrensstorynarratorIsPlaying_135 = false;
  carlachildrensstorynarratorIsPlayButtonSvg_135.innerHTML = `        
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="black"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const carlaforconversationalAudioFile_136 = document.getElementById(
  "carlaforconversational__audio"
);
let carlaforconversationalIsPlayButtonSvg_136 = document.getElementById(
  "carlaforconversational__svg"
);
var carlaforconversationalIsPlaying_136 = false;

function carlaforconversationalTogglePlay_136() {
  carlaforconversationalIsPlaying_136
    ? carlaforconversationalAudioFile_136.pause()
    : carlaforconversationalAudioFile_136.play();
}

carlaforconversationalAudioFile_136.onplaying = function () {
  carlaforconversationalIsPlaying_136 = true;
  carlaforconversationalIsPlayButtonSvg_136.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

carlaforconversationalAudioFile_136.onpause =
  carlaforconversationalAudioFile_136.onended = function () {
    carlaforconversationalIsPlaying_136 = false;
    carlaforconversationalIsPlayButtonSvg_136.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
  </svg>`;
  };

const carlavslAudioFile_137 = document.getElementById("carlavsl__audio");
let carlavslIsPlayButtonSvg_137 = document.getElementById("carlavsl__svg");
var carlavslIsPlaying_137 = false;

function carlavslTogglePlay_137() {
  carlavslIsPlaying_137
    ? carlavslAudioFile_137.pause()
    : carlavslAudioFile_137.play();
}

carlavslAudioFile_137.onplaying = function () {
  carlavslIsPlaying_137 = true;
  carlavslIsPlayButtonSvg_137.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

carlavslAudioFile_137.onpause = carlavslAudioFile_137.onended = function () {
  carlavslIsPlaying_137 = false;
  carlavslIsPlayButtonSvg_137.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
};

const carlawhisperyasmrAudioFile_138 = document.getElementById(
  "carlawhisperyasmr__audio"
);
let carlawhisperyasmrIsPlayButtonSvg_138 = document.getElementById(
  "carlawhisperyasmr__svg"
);
var carlawhisperyasmrIsPlaying_138 = false;

function carlawhisperyasmrTogglePlay_138() {
  carlawhisperyasmrIsPlaying_138
    ? carlawhisperyasmrAudioFile_138.pause()
    : carlawhisperyasmrAudioFile_138.play();
}

carlawhisperyasmrAudioFile_138.onplaying = function () {
  carlawhisperyasmrIsPlaying_138 = true;
  carlawhisperyasmrIsPlayButtonSvg_138.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

carlawhisperyasmrAudioFile_138.onpause =
  carlawhisperyasmrAudioFile_138.onended = function () {
    carlawhisperyasmrIsPlaying_138 = false;
    carlawhisperyasmrIsPlayButtonSvg_138.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const carlaplayfulAudioFile_139 = document.getElementById(
  "carlaplayful__audio"
);
let carlaplayfulIsPlayButtonSvg_139 =
  document.getElementById("carlaplayful__svg");
var carlaplayfulIsPlaying_139 = false;

function carlaplayfulTogglePlay_139() {
  carlaplayfulIsPlaying_139
    ? carlaplayfulAudioFile_139.pause()
    : carlaplayfulAudioFile_139.play();
}

carlaplayfulAudioFile_139.onplaying = function () {
  carlaplayfulIsPlaying_139 = true;
  carlaplayfulIsPlayButtonSvg_139.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

carlaplayfulAudioFile_139.onpause = carlaplayfulAudioFile_139.onended =
  function () {
    carlaplayfulIsPlaying_139 = false;
    carlaplayfulIsPlayButtonSvg_139.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const carmelolarosaAudioFile_140 = document.getElementById(
  "carmelolarosa__audio"
);
let carmelolarosaIsPlayButtonSvg_140 =
  document.getElementById("carmelolarosa__svg");
var carmelolarosaIsPlaying_140 = false;

function carmelolarosaTogglePlay_140() {
  carmelolarosaIsPlaying_140
    ? carmelolarosaAudioFile_140.pause()
    : carmelolarosaAudioFile_140.play();
}

carmelolarosaAudioFile_140.onplaying = function () {
  carmelolarosaIsPlaying_140 = true;
  carmelolarosaIsPlayButtonSvg_140.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

carmelolarosaAudioFile_140.onpause = carmelolarosaAudioFile_140.onended =
  function () {
    carmelolarosaIsPlaying_140 = false;
    carmelolarosaIsPlayButtonSvg_140.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const cartermountainkingAudioFile_141 = document.getElementById(
  "cartermountainking__audio"
);
let cartermountainkingIsPlayButtonSvg_141 = document.getElementById(
  "cartermountainking__svg"
);
var cartermountainkingIsPlaying_141 = false;

function cartermountainkingTogglePlay_141() {
  cartermountainkingIsPlaying_141
    ? cartermountainkingAudioFile_141.pause()
    : cartermountainkingAudioFile_141.play();
}

cartermountainkingAudioFile_141.onplaying = function () {
  cartermountainkingIsPlaying_141 = true;
  cartermountainkingIsPlayButtonSvg_141.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

cartermountainkingAudioFile_141.onpause =
  cartermountainkingAudioFile_141.onended = function () {
    cartermountainkingIsPlaying_141 = false;
    cartermountainkingIsPlayButtonSvg_141.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const cartersedgeAudioFile_142 = document.getElementById("cartersedge__audio");
let cartersedgeIsPlayButtonSvg_142 =
  document.getElementById("cartersedge__svg");
var cartersedgeIsPlaying_142 = false;

function cartersedgeTogglePlay_142() {
  cartersedgeIsPlaying_142
    ? cartersedgeAudioFile_142.pause()
    : cartersedgeAudioFile_142.play();
}

cartersedgeAudioFile_142.onplaying = function () {
  cartersedgeIsPlaying_142 = true;
  cartersedgeIsPlayButtonSvg_142.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

cartersedgeAudioFile_142.onpause = cartersedgeAudioFile_142.onended =
  function () {
    cartersedgeIsPlaying_142 = false;
    cartersedgeIsPlayButtonSvg_142.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const cartermotivationalAudioFile_143 = document.getElementById(
  "cartermotivational__audio"
);
let cartermotivationalIsPlayButtonSvg_143 = document.getElementById(
  "cartermotivational__svg"
);
var cartermotivationalIsPlaying_143 = false;

function cartermotivationalTogglePlay_143() {
  cartermotivationalIsPlaying_143
    ? cartermotivationalAudioFile_143.pause()
    : cartermotivationalAudioFile_143.play();
}

cartermotivationalAudioFile_143.onplaying = function () {
  cartermotivationalIsPlaying_143 = true;
  cartermotivationalIsPlayButtonSvg_143.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

cartermotivationalAudioFile_143.onpause =
  cartermotivationalAudioFile_143.onended = function () {
    cartermotivationalIsPlaying_143 = false;
    cartermotivationalIsPlayButtonSvg_143.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const cartersutraAudioFile_144 = document.getElementById("cartersutra__audio");
let cartersutraIsPlayButtonSvg_144 =
  document.getElementById("cartersutra__svg");
var cartersutraIsPlaying_144 = false;

function cartersutraTogglePlay_144() {
  cartersutraIsPlaying_144
    ? cartersutraAudioFile_144.pause()
    : cartersutraAudioFile_144.play();
}

cartersutraAudioFile_144.onplaying = function () {
  cartersutraIsPlaying_144 = true;
  cartersutraIsPlayButtonSvg_144.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

cartersutraAudioFile_144.onpause = cartersutraAudioFile_144.onended =
  function () {
    cartersutraIsPlaying_144 = false;
    cartersutraIsPlayButtonSvg_144.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const caseycleancrispfemalevoiceAudioFile_145 = document.getElementById(
  "caseycleancrispfemalevoice__audio"
);
let caseycleancrispfemalevoiceIsPlayButtonSvg_145 = document.getElementById(
  "caseycleancrispfemalevoice__svg"
);
var caseycleancrispfemalevoiceIsPlaying_145 = false;

function caseycleancrispfemalevoiceTogglePlay_145() {
  caseycleancrispfemalevoiceIsPlaying_145
    ? caseycleancrispfemalevoiceAudioFile_145.pause()
    : caseycleancrispfemalevoiceAudioFile_145.play();
}

caseycleancrispfemalevoiceAudioFile_145.onplaying = function () {
  caseycleancrispfemalevoiceIsPlaying_145 = true;
  caseycleancrispfemalevoiceIsPlayButtonSvg_145.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

caseycleancrispfemalevoiceAudioFile_145.onpause =
  caseycleancrispfemalevoiceAudioFile_145.onended = function () {
    caseycleancrispfemalevoiceIsPlaying_145 = false;
    caseycleancrispfemalevoiceIsPlayButtonSvg_145.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const cassidyAudioFile_146 = document.getElementById("cassidy__audio");
let cassidyIsPlayButtonSvg_146 = document.getElementById("cassidy__svg");
var cassidyIsPlaying_146 = false;

function cassidyTogglePlay_146() {
  cassidyIsPlaying_146
    ? cassidyAudioFile_146.pause()
    : cassidyAudioFile_146.play();
}

cassidyAudioFile_146.onplaying = function () {
  cassidyIsPlaying_146 = true;
  cassidyIsPlayButtonSvg_146.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>`;
};

cassidyAudioFile_146.onpause = cassidyAudioFile_146.onended = function () {
  cassidyIsPlaying_146 = false;
  cassidyIsPlayButtonSvg_146.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
};

const catdrollanddryAudioFile_147 = document.getElementById(
  "catdrollanddry__audio"
);
let catdrollanddryIsPlayButtonSvg_147 = document.getElementById(
  "catdrollanddry__svg"
);
var catdrollanddryIsPlaying_147 = false;

function catdrollanddryTogglePlay_147() {
  catdrollanddryIsPlaying_147
    ? catdrollanddryAudioFile_147.pause()
    : catdrollanddryAudioFile_147.play();
}

catdrollanddryAudioFile_147.onplaying = function () {
  catdrollanddryIsPlaying_147 = true;
  catdrollanddryIsPlayButtonSvg_147.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

catdrollanddryAudioFile_147.onpause = catdrollanddryAudioFile_147.onended =
  function () {
    catdrollanddryIsPlaying_147 = false;
    catdrollanddryIsPlayButtonSvg_147.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const cavitpAudioFile_148 = document.getElementById("cavitp__audio");
let cavitpIsPlayButtonSvg_148 = document.getElementById("cavitp__svg");
var cavitpIsPlaying_148 = false;

function cavitpTogglePlay_148() {
  cavitpIsPlaying_148
    ? cavitpAudioFile_148.pause()
    : cavitpAudioFile_148.play();
}

cavitpAudioFile_148.onplaying = function () {
  cavitpIsPlaying_148 = true;
  cavitpIsPlayButtonSvg_148.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

cavitpAudioFile_148.onpause = cavitpAudioFile_148.onended = function () {
  cavitpIsPlaying_148 = false;
  cavitpIsPlayButtonSvg_148.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
};

const cavitpancarAudioFile_149 = document.getElementById("cavitpancar__audio");
let cavitpancarIsPlayButtonSvg_149 =
  document.getElementById("cavitpancar__svg");
var cavitpancarIsPlaying_149 = false;

function cavitpancarTogglePlay_149() {
  cavitpancarIsPlaying_149
    ? cavitpancarAudioFile_149.pause()
    : cavitpancarAudioFile_149.play();
}

cavitpancarAudioFile_149.onplaying = function () {
  cavitpancarIsPlaying_149 = true;
  cavitpancarIsPlayButtonSvg_149.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

cavitpancarAudioFile_149.onpause = cavitpancarAudioFile_149.onended =
  function () {
    cavitpancarIsPlaying_149 = false;
    cavitpancarIsPlayButtonSvg_149.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const celiakwentistaAudioFile_150 = document.getElementById(
  "celiakwentista__audio"
);
let celiakwentistaIsPlayButtonSvg_150 = document.getElementById(
  "celiakwentista__svg"
);
var celiakwentistaIsPlaying_150 = false;

function celiakwentistaTogglePlay_150() {
  celiakwentistaIsPlaying_150
    ? celiakwentistaAudioFile_150.pause()
    : celiakwentistaAudioFile_150.play();
}

celiakwentistaAudioFile_150.onplaying = function () {
  celiakwentistaIsPlaying_150 = true;
  celiakwentistaIsPlayButtonSvg_150.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

celiakwentistaAudioFile_150.onpause = celiakwentistaAudioFile_150.onended =
  function () {
    celiakwentistaIsPlaying_150 = false;
    celiakwentistaIsPlayButtonSvg_150.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const charliebrightopenstoriesAudioFile_151 = document.getElementById(
  "charliebrightopenstories__audio"
);
let charliebrightopenstoriesIsPlayButtonSvg_151 = document.getElementById(
  "charliebrightopenstories__svg"
);
var charliebrightopenstoriesIsPlaying_151 = false;

function charliebrightopenstoriesTogglePlay_151() {
  charliebrightopenstoriesIsPlaying_151
    ? charliebrightopenstoriesAudioFile_151.pause()
    : charliebrightopenstoriesAudioFile_151.play();
}

charliebrightopenstoriesAudioFile_151.onplaying = function () {
  charliebrightopenstoriesIsPlaying_151 = true;
  charliebrightopenstoriesIsPlayButtonSvg_151.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

charliebrightopenstoriesAudioFile_151.onpause =
  charliebrightopenstoriesAudioFile_151.onended = function () {
    charliebrightopenstoriesIsPlaying_151 = false;
    charliebrightopenstoriesIsPlayButtonSvg_151.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const charmionsofthuskyAudioFile_152 = document.getElementById(
  "charmionsofthusky__audio"
);
let charmionsofthuskyIsPlayButtonSvg_152 = document.getElementById(
  "charmionsofthusky__svg"
);
var charmionsofthuskyIsPlaying_152 = false;

function charmionsofthuskyTogglePlay_152() {
  charmionsofthuskyIsPlaying_152
    ? charmionsofthuskyAudioFile_152.pause()
    : charmionsofthuskyAudioFile_152.play();
}

charmionsofthuskyAudioFile_152.onplaying = function () {
  charmionsofthuskyIsPlaying_152 = true;
  charmionsofthuskyIsPlayButtonSvg_152.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

charmionsofthuskyAudioFile_152.onpause =
  charmionsofthuskyAudioFile_152.onended = function () {
    charmionsofthuskyIsPlaying_152 = false;
    charmionsofthuskyIsPlayButtonSvg_152.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const chelseaAudioFile_153 = document.getElementById("chelsea__audio");
let chelseaIsPlayButtonSvg_153 = document.getElementById("chelsea__svg");
var chelseaIsPlaying_153 = false;

function chelseaTogglePlay_153() {
  chelseaIsPlaying_153
    ? chelseaAudioFile_153.pause()
    : chelseaAudioFile_153.play();
}

chelseaAudioFile_153.onplaying = function () {
  chelseaIsPlaying_153 = true;
  chelseaIsPlayButtonSvg_153.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

chelseaAudioFile_153.onpause = chelseaAudioFile_153.onended = function () {
  chelseaIsPlaying_153 = false;
  chelseaIsPlayButtonSvg_153.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
};

const chillphilvfcalmnarratorAudioFile_154 = document.getElementById(
  "chillphilvfcalmnarrator__audio"
);
let chillphilvfcalmnarratorIsPlayButtonSvg_154 = document.getElementById(
  "chillphilvfcalmnarrator__svg"
);
var chillphilvfcalmnarratorIsPlaying_154 = false;

function chillphilvfcalmnarratorTogglePlay_154() {
  chillphilvfcalmnarratorIsPlaying_154
    ? chillphilvfcalmnarratorAudioFile_154.pause()
    : chillphilvfcalmnarratorAudioFile_154.play();
}

chillphilvfcalmnarratorAudioFile_154.onplaying = function () {
  chillphilvfcalmnarratorIsPlaying_154 = true;
  chillphilvfcalmnarratorIsPlayButtonSvg_154.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

chillphilvfcalmnarratorAudioFile_154.onpause =
  chillphilvfcalmnarratorAudioFile_154.onended = function () {
    chillphilvfcalmnarratorIsPlaying_154 = false;
    chillphilvfcalmnarratorIsPlayButtonSvg_154.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black" viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const chrisbasettaaudiobooksAudioFile_155 = document.getElementById(
  "chrisbasettaaudiobooks__audio"
);
let chrisbasettaaudiobooksIsPlayButtonSvg_155 = document.getElementById(
  "chrisbasettaaudiobooks__svg"
);
var chrisbasettaaudiobooksIsPlaying_155 = false;

function chrisbasettaaudiobooksTogglePlay_155() {
  chrisbasettaaudiobooksIsPlaying_155
    ? chrisbasettaaudiobooksAudioFile_155.pause()
    : chrisbasettaaudiobooksAudioFile_155.play();
}

chrisbasettaaudiobooksAudioFile_155.onplaying = function () {
  chrisbasettaaudiobooksIsPlaying_155 = true;
  chrisbasettaaudiobooksIsPlayButtonSvg_155.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

chrisbasettaaudiobooksAudioFile_155.onpause =
  chrisbasettaaudiobooksAudioFile_155.onended = function () {
    chrisbasettaaudiobooksIsPlaying_155 = false;
    chrisbasettaaudiobooksIsPlayButtonSvg_155.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const chrisbasettasocialmediaAudioFile_156 = document.getElementById(
  "chrisbasettasocialmedia__audio"
);
let chrisbasettasocialmediaIsPlayButtonSvg_156 = document.getElementById(
  "chrisbasettasocialmedia__svg"
);
var chrisbasettasocialmediaIsPlaying_156 = false;

function chrisbasettasocialmediaTogglePlay_156() {
  chrisbasettasocialmediaIsPlaying_156
    ? chrisbasettasocialmediaAudioFile_156.pause()
    : chrisbasettasocialmediaAudioFile_156.play();
}

chrisbasettasocialmediaAudioFile_156.onplaying = function () {
  chrisbasettasocialmediaIsPlaying_156 = true;
  chrisbasettasocialmediaIsPlayButtonSvg_156.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

chrisbasettasocialmediaAudioFile_156.onpause =
  chrisbasettasocialmediaAudioFile_156.onended = function () {
    chrisbasettasocialmediaIsPlaying_156 = false;
    chrisbasettasocialmediaIsPlayButtonSvg_156.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const chrisbriftAudioFile_157 = document.getElementById("chrisbrift__audio");
let chrisbriftIsPlayButtonSvg_157 = document.getElementById("chrisbrift__svg");
var chrisbriftIsPlaying_157 = false;

function chrisbriftTogglePlay_157() {
  chrisbriftIsPlaying_157
    ? chrisbriftAudioFile_157.pause()
    : chrisbriftAudioFile_157.play();
}

chrisbriftAudioFile_157.onplaying = function () {
  chrisbriftIsPlaying_157 = true;
  chrisbriftIsPlayButtonSvg_157.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

chrisbriftAudioFile_157.onpause = chrisbriftAudioFile_157.onended =
  function () {
    chrisbriftIsPlaying_157 = false;
    chrisbriftIsPlayButtonSvg_157.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const christianalexanderAudioFile_158 = document.getElementById(
  "christianalexander__audio"
);
let christianalexanderIsPlayButtonSvg_158 = document.getElementById(
  "christianalexander__svg"
);
var christianalexanderIsPlaying_158 = false;

function christianalexanderTogglePlay_158() {
  christianalexanderIsPlaying_158
    ? christianalexanderAudioFile_158.pause()
    : christianalexanderAudioFile_158.play();
}

christianalexanderAudioFile_158.onplaying = function () {
  christianalexanderIsPlaying_158 = true;
  christianalexanderIsPlayButtonSvg_158.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

christianalexanderAudioFile_158.onpause =
  christianalexanderAudioFile_158.onended = function () {
    christianalexanderIsPlaying_158 = false;
    christianalexanderIsPlayButtonSvg_158.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const christianplasaentertainmenttvAudioFile_159 = document.getElementById(
  "christianplasaentertainmenttv__audio"
);
let christianplasaentertainmenttvIsPlayButtonSvg_159 = document.getElementById(
  "christianplasaentertainmenttv__svg"
);
var christianplasaentertainmenttvIsPlaying_159 = false;

function christianplasaentertainmenttvTogglePlay_159() {
  christianplasaentertainmenttvIsPlaying_159
    ? christianplasaentertainmenttvAudioFile_159.pause()
    : christianplasaentertainmenttvAudioFile_159.play();
}

christianplasaentertainmenttvAudioFile_159.onplaying = function () {
  christianplasaentertainmenttvIsPlaying_159 = true;
  christianplasaentertainmenttvIsPlayButtonSvg_159.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

christianplasaentertainmenttvAudioFile_159.onpause =
  christianplasaentertainmenttvAudioFile_159.onended = function () {
    christianplasaentertainmenttvIsPlaying_159 = false;
    christianplasaentertainmenttvIsPlayButtonSvg_159.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };



//  const christianplasawarmvoiceAudioFile_160 = document.getElementById(
//  "christianplasawarmvoice__audio"
//);
//let christianplasawarmvoiceIsPlayButtonSvg_160 = document.getElementById(
//  "christianplasawarmvoice__svg"
//);
//var christianplasawarmvoiceIsPlaying_160 = false;
//
//
//function christianplasawarmvoiceTogglePlay_160() {
//  christianplasawarmvoiceIsPlaying_160
//    ? christianplasawarmvoiceAudioFile_160.pause()
//    : christianplasawarmvoiceAudioFile_160.play();
//}
//
//christianplasawarmvoiceAudioFile_160.onplaying = function () {
//  christianplasawarmvoiceIsPlaying_160 = true;
//  christianplasawarmvoiceIsPlayButtonSvg_160.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
//    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
//    <path stroke-linecap="round" stroke-linejoin="round"
//          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
//  </svg>`;
//};
//
//christianplasawarmvoiceAudioFile_160.onpause =
//  christianplasawarmvoiceAudioFile_160.onended = function () {
//    christianplasawarmvoiceIsPlaying_160 = false;
//    christianplasawarmvoiceIsPlayButtonSvg_160.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
//    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
//    <path stroke-linecap="round" stroke-linejoin="round"
//          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
//  </svg>`;
//  };
//
const christianAudioFile_161 = document.getElementById("christian__audio");
let christianIsPlayButtonSvg_161 = document.getElementById("christian__svg");
var christianIsPlaying_161 = false;

function christianTogglePlay_161() {
  christianIsPlaying_161
    ? christianAudioFile_161.pause()
    : christianAudioFile_161.play();
}

christianAudioFile_161.onplaying = function () {
  christianIsPlaying_161 = true;
  christianIsPlayButtonSvg_161.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

christianAudioFile_161.onpause = christianAudioFile_161.onended = function () {
  christianIsPlaying_161 = false;
  christianIsPlayButtonSvg_161.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
};

const christofferweissAudioFile_162 = document.getElementById(
  "christofferweiss__audio"
);
let christofferweissIsPlayButtonSvg_162 = document.getElementById(
  "christofferweiss__svg"
);
var christofferweissIsPlaying_162 = false;

function christofferweissTogglePlay_162() {
  christofferweissIsPlaying_162
    ? christofferweissAudioFile_162.pause()
    : christofferweissAudioFile_162.play();
}

christofferweissAudioFile_162.onplaying = function () {
  christofferweissIsPlaying_162 = true;
  christofferweissIsPlayButtonSvg_162.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

christofferweissAudioFile_162.onpause = christofferweissAudioFile_162.onended =
  function () {
    christofferweissIsPlaying_162 = false;
    christofferweissIsPlayButtonSvg_162.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const christopherfriendlyneighborAudioFile_163 = document.getElementById(
  "christopherfriendlyneighbor__audio"
);
let christopherfriendlyneighborIsPlayButtonSvg_163 = document.getElementById(
  "christopherfriendlyneighbor__svg"
);
var christopherfriendlyneighborIsPlaying_163 = false;

function christopherfriendlyneighborTogglePlay_163() {
  christopherfriendlyneighborIsPlaying_163
    ? christopherfriendlyneighborAudioFile_163.pause()
    : christopherfriendlyneighborAudioFile_163.play();
}

christopherfriendlyneighborAudioFile_163.onplaying = function () {
  christopherfriendlyneighborIsPlaying_163 = true;
  christopherfriendlyneighborIsPlayButtonSvg_163.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

christopherfriendlyneighborAudioFile_163.onpause =
  christopherfriendlyneighborAudioFile_163.onended = function () {
    christopherfriendlyneighborIsPlaying_163 = false;
    christopherfriendlyneighborIsPlayButtonSvg_163.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const christopherAudioFile_164 = document.getElementById("christopher__audio");
let christopherIsPlayButtonSvg_164 =
  document.getElementById("christopher__svg");
var christopherIsPlaying_164 = false;

function christopherTogglePlay_164() {
  christopherIsPlaying_164
    ? christopherAudioFile_164.pause()
    : christopherAudioFile_164.play();
}

christopherAudioFile_164.onplaying = function () {
  christopherIsPlaying_164 = true;
  christopherIsPlayButtonSvg_164.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

christopherAudioFile_164.onpause = christopherAudioFile_164.onended =
  function () {
    christopherIsPlaying_164 = false;
    christopherIsPlayButtonSvg_164.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const cicekjoyfulstorytellerAudioFile_165 = document.getElementById(
  "cicekjoyfulstoryteller__audio"
);
let cicekjoyfulstorytellerIsPlayButtonSvg_165 = document.getElementById(
  "cicekjoyfulstoryteller__svg"
);
var cicekjoyfulstorytellerIsPlaying_165 = false;

function cicekjoyfulstorytellerTogglePlay_165() {
  cicekjoyfulstorytellerIsPlaying_165
    ? cicekjoyfulstorytellerAudioFile_165.pause()
    : cicekjoyfulstorytellerAudioFile_165.play();
}

cicekjoyfulstorytellerAudioFile_165.onplaying = function () {
  cicekjoyfulstorytellerIsPlaying_165 = true;
  cicekjoyfulstorytellerIsPlayButtonSvg_165.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

cicekjoyfulstorytellerAudioFile_165.onpause =
  cicekjoyfulstorytellerAudioFile_165.onended = function () {
    cicekjoyfulstorytellerIsPlaying_165 = false;
    cicekjoyfulstorytellerIsPlayButtonSvg_165.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const clararelaxingAudioFile_166 = document.getElementById(
  "clararelaxing__audio"
);
let clararelaxingIsPlayButtonSvg_166 =
  document.getElementById("clararelaxing__svg");
var clararelaxingIsPlaying_166 = false;

function clararelaxingTogglePlay_166() {
  clararelaxingIsPlaying_166
    ? clararelaxingAudioFile_166.pause()
    : clararelaxingAudioFile_166.play();
}

clararelaxingAudioFile_166.onplaying = function () {
  clararelaxingIsPlaying_166 = true;
  clararelaxingIsPlayButtonSvg_166.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

clararelaxingAudioFile_166.onpause = clararelaxingAudioFile_166.onended =
  function () {
    clararelaxingIsPlaying_166 = false;
    clararelaxingIsPlayButtonSvg_166.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const claudiawhispersspanishAudioFile_167 = document.getElementById(
  "claudiawhispersspanish__audio"
);
let claudiawhispersspanishIsPlayButtonSvg_167 = document.getElementById(
  "claudiawhispersspanish__svg"
);
var claudiawhispersspanishIsPlaying_167 = false;

function claudiawhispersspanishTogglePlay_167() {
  claudiawhispersspanishIsPlaying_167
    ? claudiawhispersspanishAudioFile_167.pause()
    : claudiawhispersspanishAudioFile_167.play();
}

claudiawhispersspanishAudioFile_167.onplaying = function () {
  claudiawhispersspanishIsPlaying_167 = true;
  claudiawhispersspanishIsPlayButtonSvg_167.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

claudiawhispersspanishAudioFile_167.onpause =
  claudiawhispersspanishAudioFile_167.onended = function () {
    claudiawhispersspanishIsPlaying_167 = false;
    claudiawhispersspanishIsPlayButtonSvg_167.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const clemenshartmann3narratorAudioFile_168 = document.getElementById(
  "clemenshartmann3narrator__audio"
);
let clemenshartmann3narratorIsPlayButtonSvg_168 = document.getElementById(
  "clemenshartmann3narrator__svg"
);
var clemenshartmann3narratorIsPlaying_168 = false;

function clemenshartmann3narratorTogglePlay_168() {
  clemenshartmann3narratorIsPlaying_168
    ? clemenshartmann3narratorAudioFile_168.pause()
    : clemenshartmann3narratorAudioFile_168.play();
}

clemenshartmann3narratorAudioFile_168.onplaying = function () {
  clemenshartmann3narratorIsPlaying_168 = true;
  clemenshartmann3narratorIsPlayButtonSvg_168.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

clemenshartmann3narratorAudioFile_168.onpause =
  clemenshartmann3narratorAudioFile_168.onended = function () {
    clemenshartmann3narratorIsPlaying_168 = false;
    clemenshartmann3narratorIsPlayButtonSvg_168.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const clydevintageradioAudioFile_169 = document.getElementById(
  "clydevintageradio__audio"
);
let clydevintageradioIsPlayButtonSvg_169 = document.getElementById(
  "clydevintageradio__svg"
);
var clydevintageradioIsPlaying_169 = false;

function clydevintageradioTogglePlay_169() {
  clydevintageradioIsPlaying_169
    ? clydevintageradioAudioFile_169.pause()
    : clydevintageradioAudioFile_169.play();
}

clydevintageradioAudioFile_169.onplaying = function () {
  clydevintageradioIsPlaying_169 = true;
  clydevintageradioIsPlayButtonSvg_169.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

clydevintageradioAudioFile_169.onpause =
  clydevintageradioAudioFile_169.onended = function () {
    clydevintageradioIsPlaying_169 = false;
    clydevintageradioIsPlayButtonSvg_169.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const cockymalevillainAudioFile_170 = document.getElementById(
  "cockymalevillain__audio"
);
let cockymalevillainIsPlayButtonSvg_170 = document.getElementById(
  "cockymalevillain__svg"
);
var cockymalevillainIsPlaying_170 = false;

function cockymalevillainTogglePlay_170() {
  cockymalevillainIsPlaying_170
    ? cockymalevillainAudioFile_170.pause()
    : cockymalevillainAudioFile_170.play();
}

cockymalevillainAudioFile_170.onplaying = function () {
  cockymalevillainIsPlaying_170 = true;
  cockymalevillainIsPlayButtonSvg_170.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

cockymalevillainAudioFile_170.onpause = cockymalevillainAudioFile_170.onended =
  function () {
    cockymalevillainIsPlaying_170 = false;
    cockymalevillainIsPlayButtonSvg_170.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const codyupbeateducatorAudioFile_171 = document.getElementById(
  "codyupbeateducator__audio"
);
let codyupbeateducatorIsPlayButtonSvg_171 = document.getElementById(
  "codyupbeateducator__svg"
);
var codyupbeateducatorIsPlaying_171 = false;

function codyupbeateducatorTogglePlay_171() {
  codyupbeateducatorIsPlaying_171
    ? codyupbeateducatorAudioFile_171.pause()
    : codyupbeateducatorAudioFile_171.play();
}

codyupbeateducatorAudioFile_171.onplaying = function () {
  codyupbeateducatorIsPlaying_171 = true;
  codyupbeateducatorIsPlayButtonSvg_171.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

codyupbeateducatorAudioFile_171.onpause =
  codyupbeateducatorAudioFile_171.onended = function () {
    codyupbeateducatorIsPlaying_171 = false;
    codyupbeateducatorIsPlayButtonSvg_171.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const conversationalcarlAudioFile_172 = document.getElementById(
  "conversationalcarl__audio"
);
let conversationalcarlIsPlayButtonSvg_172 = document.getElementById(
  "conversationalcarl__svg"
);
var conversationalcarlIsPlaying_172 = false;

function conversationalcarlTogglePlay_172() {
  conversationalcarlIsPlaying_172
    ? conversationalcarlAudioFile_172.pause()
    : conversationalcarlAudioFile_172.play();
}

conversationalcarlAudioFile_172.onplaying = function () {
  conversationalcarlIsPlaying_172 = true;
  conversationalcarlIsPlayButtonSvg_172.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

conversationalcarlAudioFile_172.onpause =
  conversationalcarlAudioFile_172.onended = function () {
    conversationalcarlIsPlaying_172 = false;
    conversationalcarlIsPlayButtonSvg_172.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const conversationalkaimilAudioFile_173 = document.getElementById(
  "conversationalkaimil__audio"
);
let conversationalkaimilIsPlayButtonSvg_173 = document.getElementById(
  "conversationalkaimil__svg"
);
var conversationalkaimilIsPlaying_173 = false;

function conversationalkaimilTogglePlay_173() {
  conversationalkaimilIsPlaying_173
    ? conversationalkaimilAudioFile_173.pause()
    : conversationalkaimilAudioFile_173.play();
}

conversationalkaimilAudioFile_173.onplaying = function () {
  conversationalkaimilIsPlaying_173 = true;
  conversationalkaimilIsPlayButtonSvg_173.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

conversationalkaimilAudioFile_173.onpause =
  conversationalkaimilAudioFile_173.onended = function () {
    conversationalkaimilIsPlaying_173 = false;
    conversationalkaimilIsPlayButtonSvg_173.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const corneliusAudioFile_174 = document.getElementById("cornelius__audio");
let corneliusIsPlayButtonSvg_174 = document.getElementById("cornelius__svg");
var corneliusIsPlaying_174 = false;

function corneliusTogglePlay_174() {
  corneliusIsPlaying_174
    ? corneliusAudioFile_174.pause()
    : corneliusAudioFile_174.play();
}

corneliusAudioFile_174.onplaying = function () {
  corneliusIsPlaying_174 = true;
  corneliusIsPlayButtonSvg_174.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

corneliusAudioFile_174.onpause = corneliusAudioFile_174.onended = function () {
  corneliusIsPlaying_174 = false;
  corneliusIsPlayButtonSvg_174.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
};

const cowboybobvfstorytellerAudioFile_175 = document.getElementById(
  "cowboybobvfstoryteller__audio"
);
let cowboybobvfstorytellerIsPlayButtonSvg_175 = document.getElementById(
  "cowboybobvfstoryteller__svg"
);
var cowboybobvfstorytellerIsPlaying_175 = false;

function cowboybobvfstorytellerTogglePlay_175() {
  cowboybobvfstorytellerIsPlaying_175
    ? cowboybobvfstorytellerAudioFile_175.pause()
    : cowboybobvfstorytellerAudioFile_175.play();
}

cowboybobvfstorytellerAudioFile_175.onplaying = function () {
  cowboybobvfstorytellerIsPlaying_175 = true;
  cowboybobvfstorytellerIsPlayButtonSvg_175.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

cowboybobvfstorytellerAudioFile_175.onpause =
  cowboybobvfstorytellerAudioFile_175.onended = function () {
    cowboybobvfstorytellerIsPlaying_175 = false;
    cowboybobvfstorytellerIsPlayButtonSvg_175.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const cowboyAudioFile_176 = document.getElementById("cowboy__audio");
let cowboyIsPlayButtonSvg_176 = document.getElementById("cowboy__svg");
var cowboyIsPlaying_176 = false;

function cowboyTogglePlay_176() {
  cowboyIsPlaying_176
    ? cowboyAudioFile_176.pause()
    : cowboyAudioFile_176.play();
}

cowboyAudioFile_176.onplaying = function () {
  cowboyIsPlaying_176 = true;
  cowboyIsPlayButtonSvg_176.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

cowboyAudioFile_176.onpause = cowboyAudioFile_176.onended = function () {
  cowboyIsPlaying_176 = false;
  cowboyIsPlayButtonSvg_176.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
};

const curtcosmicstorytellerAudioFile_177 = document.getElementById(
  "curtcosmicstoryteller__audio"
);
let curtcosmicstorytellerIsPlayButtonSvg_177 = document.getElementById(
  "curtcosmicstoryteller__svg"
);
var curtcosmicstorytellerIsPlaying_177 = false;

function curtcosmicstorytellerTogglePlay_177() {
  curtcosmicstorytellerIsPlaying_177
    ? curtcosmicstorytellerAudioFile_177.pause()
    : curtcosmicstorytellerAudioFile_177.play();
}

curtcosmicstorytellerAudioFile_177.onplaying = function () {
  curtcosmicstorytellerIsPlaying_177 = true;
  curtcosmicstorytellerIsPlayButtonSvg_177.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

curtcosmicstorytellerAudioFile_177.onpause =
  curtcosmicstorytellerAudioFile_177.onended = function () {
    curtcosmicstorytellerIsPlaying_177 = false;
    curtcosmicstorytellerIsPlayButtonSvg_177.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const dakotahAudioFile_178 = document.getElementById("dakotah__audio");
let dakotahIsPlayButtonSvg_178 = document.getElementById("dakotah__svg");
var dakotahIsPlaying_178 = false;

function dakotahTogglePlay_178() {
  dakotahIsPlaying_178
    ? dakotahAudioFile_178.pause()
    : dakotahAudioFile_178.play();
}

dakotahAudioFile_178.onplaying = function () {
  dakotahIsPlaying_178 = true;
  dakotahIsPlayButtonSvg_178.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

dakotahAudioFile_178.onpause = dakotahAudioFile_178.onended = function () {
  dakotahIsPlaying_178 = false;
  dakotahIsPlayButtonSvg_178.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
};

const damiansuspensethrillAudioFile_179 = document.getElementById(
  "damiansuspensethrill__audio"
);
let damiansuspensethrillIsPlayButtonSvg_179 = document.getElementById(
  "damiansuspensethrill__svg"
);
var damiansuspensethrillIsPlaying_179 = false;

function damiansuspensethrillTogglePlay_179() {
  damiansuspensethrillIsPlaying_179
    ? damiansuspensethrillAudioFile_179.pause()
    : damiansuspensethrillAudioFile_179.play();
}

damiansuspensethrillAudioFile_179.onplaying = function () {
  damiansuspensethrillIsPlaying_179 = true;
  damiansuspensethrillIsPlayButtonSvg_179.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

damiansuspensethrillAudioFile_179.onpause =
  damiansuspensethrillAudioFile_179.onended = function () {
    damiansuspensethrillIsPlaying_179 = false;
    damiansuspensethrillIsPlayButtonSvg_179.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const dancorporatedemosAudioFile_180 = document.getElementById(
  "dancorporatedemos__audio"
);
let dancorporatedemosIsPlayButtonSvg_180 = document.getElementById(
  "dancorporatedemos__svg"
);
var dancorporatedemosIsPlaying_180 = false;

function dancorporatedemosTogglePlay_180() {
  dancorporatedemosIsPlaying_180
    ? dancorporatedemosAudioFile_180.pause()
    : dancorporatedemosAudioFile_180.play();
}

dancorporatedemosAudioFile_180.onplaying = function () {
  dancorporatedemosIsPlaying_180 = true;
  dancorporatedemosIsPlayButtonSvg_180.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

dancorporatedemosAudioFile_180.onpause =
  dancorporatedemosAudioFile_180.onended = function () {
    dancorporatedemosIsPlaying_180 = false;
    dancorporatedemosIsPlayButtonSvg_180.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const danielAudio_181 = document.getElementById("daniel__audio_181");
const danielSvg_181 = document.getElementById("daniel__svg_181");
let danielIsPlaying_181 = false;

function danielTogglePlay_181() {
  danielIsPlaying_181 ? danielAudio_181.pause() : danielAudio_181.play();
}

danielAudio_181.onplaying = () => {
  danielIsPlaying_181 = true;
  danielSvg_181.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

danielAudio_181.onpause = danielAudio_181.onended = () => {
  danielIsPlaying_181 = false;
  danielSvg_181.innerHTML = `
     <svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
};

const danielafriendlyhostAudio_182 = document.getElementById(
  "danielafriendlyhost__audio"
);
const danielafriendlyhostSvg_182 = document.getElementById(
  "danielafriendlyhost__svg"
);
let danielafriendlyhostIsPlaying_182 = false;

function danielafriendlyhostTogglePlay_182() {
  danielafriendlyhostIsPlaying_182
    ? danielafriendlyhostAudio_182.pause()
    : danielafriendlyhostAudio_182.play();
}

danielafriendlyhostAudio_182.onplaying = () => {
  danielafriendlyhostIsPlaying_182 = true;
  danielafriendlyhostSvg_182.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
  </svg>`;
};

danielafriendlyhostAudio_182.onpause = danielafriendlyhostAudio_182.onended =
  () => {
    danielafriendlyhostIsPlaying_182 = false;
    danielafriendlyhostSvg_182.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
    viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M5.25 5.653c0-.856.917-1.398 1.667-.986L18.457 11.014a1.125 1.125 0 0 1 0 1.972L6.917 19.333a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
  </svg>`;
  };

const danielleAudio_183 = document.getElementById(
  "daniellecanadiannarrator__audio"
);
const danielleSvg_183 = document.getElementById(
  "daniellecanadiannarrator__svg"
);
let danielleIsPlaying_183 = false;

function daniellecanadiannarratorTogglePlay_183() {
  danielleIsPlaying_183 ? danielleAudio_183.pause() : danielleAudio_183.play();
}

danielleAudio_183.onplaying = () => {
  danielleIsPlaying_183 = true;
  danielleSvg_183.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

danielleAudio_183.onpause = danielleAudio_183.onended = () => {
  danielleIsPlaying_183 = false;
  danielleSvg_183.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const danishkhanAudio_184 = document.getElementById(
  "danishkhanexpressiveold__audio"
);
const danishkhanSvg_184 = document.getElementById(
  "danishkhanexpressiveold__svg"
);
let danishkhanIsPlaying_184 = false;

function danishkhanexpressiveoldTogglePlay_184() {
  danishkhanIsPlaying_184
    ? danishkhanAudio_184.pause()
    : danishkhanAudio_184.play();
}

danishkhanAudio_184.onplaying = () => {
  danishkhanIsPlaying_184 = true;
  danishkhanSvg_184.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

danishkhanAudio_184.onpause = danishkhanAudio_184.onended = () => {
  danishkhanIsPlaying_184 = false;
  danishkhanSvg_184.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const darwinAudio_185 = document.getElementById("darwinsuspensevoice__audio");
const darwinSvg_185 = document.getElementById("darwinsuspensevoice__svg");
let darwinIsPlaying_185 = false;

function darwinsuspensevoiceTogglePlay_185() {
  darwinIsPlaying_185 ? darwinAudio_185.pause() : darwinAudio_185.play();
}

darwinAudio_185.onplaying = () => {
  darwinIsPlaying_185 = true;
  darwinSvg_185.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

darwinAudio_185.onpause = darwinAudio_185.onended = () => {
  darwinIsPlaying_185 = false;
  darwinSvg_185.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const davidAudio_186 = document.getElementById("davidthenarrator__audio");
const davidSvg_186 = document.getElementById("davidthenarrator__svg");
let davidIsPlaying_186 = false;

function davidthenarratorTogglePlay_186() {
  davidIsPlaying_186 ? davidAudio_186.pause() : davidAudio_186.play();
}

davidAudio_186.onplaying = () => {
  davidIsPlaying_186 = true;
  davidSvg_186.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

davidAudio_186.onpause = davidAudio_186.onended = () => {
  davidIsPlaying_186 = false;
  davidSvg_186.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const davidAudio_187 = document.getElementById(
  "davidbritishdocumentary__audio"
);
const davidSvg_187 = document.getElementById("davidbritishdocumentary__svg");
let davidIsPlaying_187 = false;

function davidbritishdocumentaryTogglePlay_187() {
  davidIsPlaying_187 ? davidAudio_187.pause() : davidAudio_187.play();
}

davidAudio_187.onplaying = () => {
  davidIsPlaying_187 = true;
  davidSvg_187.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

davidAudio_187.onpause = davidAudio_187.onended = () => {
  davidIsPlaying_187 = false;
  davidSvg_187.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const davidAudio_188 = document.getElementById(
  "davidbritishstoryteller__audio"
);
const davidSvg_188 = document.getElementById("davidbritishstoryteller__svg");
let davidIsPlaying_188 = false;

function davidbritishstorytellerTogglePlay_188() {
  davidIsPlaying_188 ? davidAudio_188.pause() : davidAudio_188.play();
}

davidAudio_188.onplaying = () => {
  davidIsPlaying_188 = true;
  davidSvg_188.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

davidAudio_188.onpause = davidAudio_188.onended = () => {
  davidIsPlaying_188 = false;
  davidSvg_188.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const davidAudio_189 = document.getElementById("davidepictrailer__audio");
const davidSvg_189 = document.getElementById("davidepictrailer__svg");
let davidIsPlaying_189 = false;

function davidepictrailerTogglePlay_189() {
  davidIsPlaying_189 ? davidAudio_189.pause() : davidAudio_189.play();
}

davidAudio_189.onplaying = () => {
  davidIsPlaying_189 = true;
  davidSvg_189.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

davidAudio_189.onpause = davidAudio_189.onended = () => {
  davidIsPlaying_189 = false;
  davidSvg_189.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const davidAudio_190 = document.getElementById("davidgruffcowboy__audio");
const davidSvg_190 = document.getElementById("davidgruffcowboy__svg");
let davidIsPlaying_190 = false;

function davidgruffcowboyTogglePlay_190() {
  davidIsPlaying_190 ? davidAudio_190.pause() : davidAudio_190.play();
}

davidAudio_190.onplaying = () => {
  davidIsPlaying_190 = true;
  davidSvg_190.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

davidAudio_190.onpause = davidAudio_190.onended = () => {
  davidIsPlaying_190 = false;
  davidSvg_190.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};



//const davidAudio_191 = document.getElementById("davidboles__audio");
//const davidSvg_191 = document.getElementById("davidboles__svg");
//let davidIsPlaying_191 = false;
//
//function davidbolesTogglePlay_191() {
//  davidIsPlaying_191 ? davidAudio_191.pause() : davidAudio_191.play();
//}
//
//davidAudio_191.onplaying = () => {
//  davidIsPlaying_191 = true;
//  davidSvg_191.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
//         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
//      <path stroke-linecap="round" stroke-linejoin="round"
//            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
//    </svg>`;
//};
//
//davidAudio_191.onpause = davidAudio_191.onended = () => {
//  davidIsPlaying_191 = false;
//  davidSvg_191.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
//         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
//      <path stroke-linecap="round" stroke-linejoin="round"
//            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
//               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
//               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
//    </svg>`;
//};

const davidAudio_192 = document.getElementById("davidcastlemorenews__audio");
const davidSvg_192 = document.getElementById("davidcastlemorenews__svg");
let davidIsPlaying_192 = false;

function davidcastlemorenewsTogglePlay_192() {
  davidIsPlaying_192 ? davidAudio_192.pause() : davidAudio_192.play();
}

davidAudio_192.onplaying = () => {
  davidIsPlaying_192 = true;
  davidSvg_192.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

davidAudio_192.onpause = davidAudio_192.onended = () => {
  davidIsPlaying_192 = false;
  davidSvg_192.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const davidAudio_193 = document.getElementById("davideclipse__audio");
const davidSvg_193 = document.getElementById("davideclipse__svg");
let davidIsPlaying_193 = false;

function davideclipseTogglePlay_193() {
  davidIsPlaying_193 ? davidAudio_193.pause() : davidAudio_193.play();
}

davidAudio_193.onplaying = () => {
  davidIsPlaying_193 = true;
  davidSvg_193.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

davidAudio_193.onpause = davidAudio_193.onended = () => {
  davidIsPlaying_193 = false;
  davidSvg_193.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const davidAudio_194 = document.getElementById("davidcorevoice__audio");
const davidSvg_194 = document.getElementById("davidcorevoice__svg");
let davidIsPlaying_194 = false;

function davidcorevoiceTogglePlay_194() {
  davidIsPlaying_194 ? davidAudio_194.pause() : davidAudio_194.play();
}

davidAudio_194.onplaying = () => {
  davidIsPlaying_194 = true;
  davidSvg_194.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

davidAudio_194.onpause = davidAudio_194.onended = () => {
  davidIsPlaying_194 = false;
  davidSvg_194.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const davidAudio_195 = document.getElementById(
  "davidaudiobookstoryteller__audio"
);
const davidSvg_195 = document.getElementById("davidaudiobookstoryteller__svg");
let davidIsPlaying_195 = false;

function davidaudiobookstorytellerTogglePlay_195() {
  davidIsPlaying_195 ? davidAudio_195.pause() : davidAudio_195.play();
}

davidAudio_195.onplaying = () => {
  davidIsPlaying_195 = true;
  davidSvg_195.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

davidAudio_195.onpause = davidAudio_195.onended = () => {
  davidIsPlaying_195 = false;
  davidSvg_195.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const declanAudio_196 = document.getElementById("declansagevoice__audio");
const declanSvg_196 = document.getElementById("declansagevoice__svg");
let declanIsPlaying_196 = false;

function declansagevoiceTogglePlay_196() {
  declanIsPlaying_196 ? declanAudio_196.pause() : declanAudio_196.play();
}

declanAudio_196.onplaying = () => {
  declanIsPlaying_196 = true;
  declanSvg_196.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

declanAudio_196.onpause = declanAudio_196.onended = () => {
  declanIsPlaying_196 = false;
  declanSvg_196.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const deeplaxAudio_197 = document.getElementById("deeplax__audio");
const deeplaxSvg_197 = document.getElementById("deeplax__svg");
let deeplaxIsPlaying_197 = false;

function deeplaxTogglePlay_197() {
  deeplaxIsPlaying_197 ? deeplaxAudio_197.pause() : deeplaxAudio_197.play();
}

deeplaxAudio_197.onplaying = () => {
  deeplaxIsPlaying_197 = true;
  deeplaxSvg_197.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

deeplaxAudio_197.onpause = deeplaxAudio_197.onended = () => {
  deeplaxIsPlaying_197 = false;
  deeplaxSvg_197.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const deeprayAudio_198 = document.getElementById("deepraygodvoice__audio");
const deepraySvg_198 = document.getElementById("deepraygodvoice__svg");
let deeprayIsPlaying_198 = false;

function deepraygodvoiceTogglePlay_198() {
  deeprayIsPlaying_198 ? deeprayAudio_198.pause() : deeprayAudio_198.play();
}

deeprayAudio_198.onplaying = () => {
  deeprayIsPlaying_198 = true;
  deepraySvg_198.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

deeprayAudio_198.onpause = deeprayAudio_198.onended = () => {
  deeprayIsPlaying_198 = false;
  deepraySvg_198.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const deliaAudio_199 = document.getElementById("deliaromanianradio__audio");
const deliaSvg_199 = document.getElementById("deliaromanianradio__svg");
let deliaIsPlaying_199 = false;

function deliaromanianradioTogglePlay_199() {
  deliaIsPlaying_199 ? deliaAudio_199.pause() : deliaAudio_199.play();
}

deliaAudio_199.onplaying = () => {
  deliaIsPlaying_199 = true;
  deliaSvg_199.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

deliaAudio_199.onpause = deliaAudio_199.onended = () => {
  deliaIsPlaying_199 = false;
  deliaSvg_199.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const demonAudio_200 = document.getElementById("demonmonstervoice__audio");
const demonSvg_200 = document.getElementById("demonmonstervoice__svg");
let demonIsPlaying_200 = false;

function demonmonstervoiceTogglePlay_200() {
  demonIsPlaying_200 ? demonAudio_200.pause() : demonAudio_200.play();
}

demonAudio_200.onplaying = () => {
  demonIsPlaying_200 = true;
  demonSvg_200.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

demonAudio_200.onpause = demonAudio_200.onended = () => {
  demonIsPlaying_200 = false;
  demonSvg_200.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const derinAudio_201 = document.getElementById("derinromanepicvoice__audio");
const derinSvg_201 = document.getElementById("derinromanepicvoice__svg");
let derinIsPlaying_201 = false;

function derinromanepicvoiceTogglePlay_201() {
  derinIsPlaying_201 ? derinAudio_201.pause() : derinAudio_201.play();
}

derinAudio_201.onplaying = () => {
  derinIsPlaying_201 = true;
  derinSvg_201.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

derinAudio_201.onpause = derinAudio_201.onended = () => {
  derinIsPlaying_201 = false;
  derinSvg_201.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const deviAudio_202 = document.getElementById("devihindivoice__audio");
const deviSvg_202 = document.getElementById("devihindivoice__svg");
let deviIsPlaying_202 = false;

function devihindivoiceTogglePlay_202() {
  deviIsPlaying_202 ? deviAudio_202.pause() : deviAudio_202.play();
}

deviAudio_202.onplaying = () => {
  deviIsPlaying_202 = true;
  deviSvg_202.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

deviAudio_202.onpause = deviAudio_202.onended = () => {
  deviIsPlaying_202 = false;
  deviSvg_202.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const dianaAudio_203 = document.getElementById("dianaaudiobooksmooth__audio");
const dianaSvg_203 = document.getElementById("dianaaudiobooksmooth__svg");
let dianaIsPlaying_203 = false;

function dianaaudiobooksmoothTogglePlay_203() {
  dianaIsPlaying_203 ? dianaAudio_203.pause() : dianaAudio_203.play();
}

dianaAudio_203.onplaying = () => {
  dianaIsPlaying_203 = true;
  dianaSvg_203.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

dianaAudio_203.onpause = dianaAudio_203.onended = () => {
  dianaIsPlaying_203 = false;
  dianaSvg_203.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const dimiAudio_204 = document.getElementById("dimi__audio");
const dimiSvg_204 = document.getElementById("dimi__svg");
let dimiIsPlaying_204 = false;

function dimiTogglePlay_204() {
  dimiIsPlaying_204 ? dimiAudio_204.pause() : dimiAudio_204.play();
}

dimiAudio_204.onplaying = () => {
  dimiIsPlaying_204 = true;
  dimiSvg_204.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

dimiAudio_204.onpause = dimiAudio_204.onended = () => {
  dimiIsPlaying_204 = false;
  dimiSvg_204.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const dmitryAudio_205 = document.getElementById("dmitryvoice__audio");
const dmitrySvg_205 = document.getElementById("dmitryvoice__svg");
let dmitryIsPlaying_205 = false;

function dmitryvoiceTogglePlay_205() {
  dmitryIsPlaying_205 ? dmitryAudio_205.pause() : dmitryAudio_205.play();
}

dmitryAudio_205.onplaying = () => {
  dmitryIsPlaying_205 = true;
  dmitrySvg_205.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

dmitryAudio_205.onpause = dmitryAudio_205.onended = () => {
  dmitryIsPlaying_205 = false;
  dmitrySvg_205.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const doacastAudio_206 = document.getElementById("doacastvoice__audio");
const doacastSvg_206 = document.getElementById("doacastvoice__svg");
let doacastIsPlaying_206 = false;

function doacastvoiceTogglePlay_206() {
  doacastIsPlaying_206 ? doacastAudio_206.pause() : doacastAudio_206.play();
}

doacastAudio_206.onplaying = () => {
  doacastIsPlaying_206 = true;
  doacastSvg_206.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

doacastAudio_206.onpause = doacastAudio_206.onended = () => {
  doacastIsPlaying_206 = false;
  doacastSvg_206.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const dodongAudio_207 = document.getElementById("dodongmacoycebuano__audio");
const dodongSvg_207 = document.getElementById("dodongmacoycebuano__svg");
let dodongIsPlaying_207 = false;

function dodongmacoycebuanoTogglePlay_207() {
  dodongIsPlaying_207 ? dodongAudio_207.pause() : dodongAudio_207.play();
}

dodongAudio_207.onplaying = () => {
  dodongIsPlaying_207 = true;
  dodongSvg_207.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

dodongAudio_207.onpause = dodongAudio_207.onended = () => {
  dodongIsPlaying_207 = false;
  dodongSvg_207.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

//const dogaAudio_208 = document.getElementById("dogavoice__audio");
//const dogaSvg_208 = document.getElementById("dogavoice__svg");
//let dogaIsPlaying_208 = false;
//
//function dogavoiceTogglePlay_208() {
//  dogaIsPlaying_208 ? dogaAudio_208.pause() : dogaAudio_208.play();
//}
//
//dogaAudio_208.onplaying = () => {
//  dogaIsPlaying_208 = true;
//  dogaSvg_208.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
//         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
//      <path stroke-linecap="round" stroke-linejoin="round"
//            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
//    </svg>`;
//};
//
//dogaAudio_208.onpause = dogaAudio_208.onended = () => {
//  dogaIsPlaying_208 = false;
//  dogaSvg_208.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
//         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
//      <path stroke-linecap="round" stroke-linejoin="round"
//            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
//              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
//              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
//    </svg>`;
//};

const donovanAudio_209 = document.getElementById("donovanvoice__audio");
const donovanSvg_209 = document.getElementById("donovanvoice__svg");
let donovanIsPlaying_209 = false;

function donovanvoiceTogglePlay_209() {
  donovanIsPlaying_209 ? donovanAudio_209.pause() : donovanAudio_209.play();
}

donovanAudio_209.onplaying = () => {
  donovanIsPlaying_209 = true;
  donovanSvg_209.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

donovanAudio_209.onpause = donovanAudio_209.onended = () => {
  donovanIsPlaying_209 = false;
  donovanSvg_209.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const doreenAudio_210 = document.getElementById("doreenpelzvoice__audio");
const doreenSvg_210 = document.getElementById("doreenpelzvoice__svg");
let doreenIsPlaying_210 = false;

function doreenpelzvoiceTogglePlay_210() {
  doreenIsPlaying_210 ? doreenAudio_210.pause() : doreenAudio_210.play();
}

doreenAudio_210.onplaying = () => {
  doreenIsPlaying_210 = true;
  doreenSvg_210.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

doreenAudio_210.onpause = doreenAudio_210.onended = () => {
  doreenIsPlaying_210 = false;
  doreenSvg_210.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const drvonAudio_211 = document.getElementById("drvonfusionvoice__audio");
const drvonSvg_211 = document.getElementById("drvonfusionvoice__svg");
let drvonIsPlaying_211 = false;

function drvonfusionvoiceTogglePlay_211() {
  drvonIsPlaying_211 ? drvonAudio_211.pause() : drvonAudio_211.play();
}

drvonAudio_211.onplaying = () => {
  drvonIsPlaying_211 = true;
  drvonSvg_211.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

drvonAudio_211.onpause = drvonAudio_211.onended = () => {
  drvonIsPlaying_211 = false;
  drvonSvg_211.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const drewAudio_212 = document.getElementById("drewmeditationvoice__audio");
const drewSvg_212 = document.getElementById("drewmeditationvoice__svg");
let drewIsPlaying_212 = false;

function drewmeditationvoiceTogglePlay_212() {
  drewIsPlaying_212 ? drewAudio_212.pause() : drewAudio_212.play();
}

drewAudio_212.onplaying = () => {
  drewIsPlaying_212 = true;
  drewSvg_212.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

drewAudio_212.onpause = drewAudio_212.onended = () => {
  drewIsPlaying_212 = false;
  drewSvg_212.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const dyegoAudio_213 = document.getElementById("dyegonoticias__audio");
const dyegoSvg_213 = document.getElementById("dyegonoticias__svg");
let dyegoIsPlaying_213 = false;

function dyegonoticiasTogglePlay_213() {
  dyegoIsPlaying_213 ? dyegoAudio_213.pause() : dyegoAudio_213.play();
}

dyegoAudio_213.onplaying = () => {
  dyegoIsPlaying_213 = true;
  dyegoSvg_213.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

dyegoAudio_213.onpause = dyegoAudio_213.onended = () => {
  dyegoIsPlaying_213 = false;
  dyegoSvg_213.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const edwardAudio_214 = document.getElementById("edwarddarkvoice__audio");
const edwardSvg_214 = document.getElementById("edwarddarkvoice__svg");
let edwardIsPlaying_214 = false;

function edwarddarkvoiceTogglePlay_214() {
  edwardIsPlaying_214 ? edwardAudio_214.pause() : edwardAudio_214.play();
}

edwardAudio_214.onplaying = () => {
  edwardIsPlaying_214 = true;
  edwardSvg_214.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

edwardAudio_214.onpause = edwardAudio_214.onended = () => {
  edwardIsPlaying_214 = false;
  edwardSvg_214.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const edwardAudio_215 = document.getElementById("edwardvoice__audio");
const edwardSvg_215 = document.getElementById("edwardvoice__svg");
let edwardIsPlaying_215 = false;

function edwardvoiceTogglePlay_215() {
  edwardIsPlaying_215 ? edwardAudio_215.pause() : edwardAudio_215.play();
}

edwardAudio_215.onplaying = () => {
  edwardIsPlaying_215 = true;
  edwardSvg_215.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

edwardAudio_215.onpause = edwardAudio_215.onended = () => {
  edwardIsPlaying_215 = false;
  edwardSvg_215.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const efraynAudio_216 = document.getElementById("Efrayn__audio");
const efraynSvg_216 = document.getElementById("Efrayn__svg");
let efraynIsPlaying_216 = false;

function EfraynTogglePlay_216() {
  efraynIsPlaying_216 ? efraynAudio_216.pause() : efraynAudio_216.play();
}

efraynAudio_216.onplaying = () => {
  efraynIsPlaying_216 = true;
  efraynSvg_216.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

efraynAudio_216.onpause = efraynAudio_216.onended = () => {
  efraynIsPlaying_216 = false;
  efraynSvg_216.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const elenaAudio_217 = document.getElementById("ElenaNarrator__audio");
const elenaSvg_217 = document.getElementById("ElenaNarrator__svg");
let elenaIsPlaying_217 = false;

function ElenaNarratorTogglePlay_217() {
  elenaIsPlaying_217 ? elenaAudio_217.pause() : elenaAudio_217.play();
}

elenaAudio_217.onplaying = () => {
  elenaIsPlaying_217 = true;
  elenaSvg_217.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

elenaAudio_217.onpause = elenaAudio_217.onended = () => {
  elenaIsPlaying_217 = false;
  elenaSvg_217.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const eliasAudio_218 = document.getElementById("eliasconvo__audio");
const eliasSvg_218 = document.getElementById("eliasconvo__svg");
let eliasIsPlaying_218 = false;

function eliasconvoTogglePlay_218() {
  eliasIsPlaying_218 ? eliasAudio_218.pause() : eliasAudio_218.play();
}

eliasAudio_218.onplaying = () => {
  eliasIsPlaying_218 = true;
  eliasSvg_218.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

eliasAudio_218.onpause = eliasAudio_218.onended = () => {
  eliasIsPlaying_218 = false;
  eliasSvg_218.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const emberAudio_219 = document.getElementById("EmberProtagonist__audio");
const emberSvg_219 = document.getElementById("EmberProtagonist__svg");
let emberIsPlaying_219 = false;

function EmberProtagonistTogglePlay_219() {
  emberIsPlaying_219 ? emberAudio_219.pause() : emberAudio_219.play();
}

emberAudio_219.onplaying = () => {
  emberIsPlaying_219 = true;
  emberSvg_219.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

emberAudio_219.onpause = emberAudio_219.onended = () => {
  emberIsPlaying_219 = false;
  emberSvg_219.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const emiliaAudio_220 = document.getElementById("EmiliaNarratorDE__audio");
const emiliaSvg_220 = document.getElementById("EmiliaNarratorDE__svg");
let emiliaIsPlaying_220 = false;

function EmiliaNarratorDETogglePlay_220() {
  emiliaIsPlaying_220 ? emiliaAudio_220.pause() : emiliaAudio_220.play();
}

emiliaAudio_220.onplaying = () => {
  emiliaIsPlaying_220 = true;
  emiliaSvg_220.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

emiliaAudio_220.onpause = emiliaAudio_220.onended = () => {
  emiliaIsPlaying_220 = false;
  emiliaSvg_220.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const emilieAudio_221 = document.getElementById("EmilieLacroix__audio");
const emilieSvg_221 = document.getElementById("EmilieLacroix__svg");
let emilieIsPlaying_221 = false;

function EmilieLacroixTogglePlay_221() {
  emilieIsPlaying_221 ? emilieAudio_221.pause() : emilieAudio_221.play();
}

emilieAudio_221.onplaying = () => {
  emilieIsPlaying_221 = true;
  emilieSvg_221.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

emilieAudio_221.onpause = emilieAudio_221.onended = () => {
  emilieIsPlaying_221 = false;
  emilieSvg_221.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const emilyAudio_222 = document.getElementById("EmilyWhisper__audio");
const emilySvg_222 = document.getElementById("EmilyWhisper__svg");
let emilyIsPlaying_222 = false;

function EmilyWhisperTogglePlay_222() {
  emilyIsPlaying_222 ? emilyAudio_222.pause() : emilyAudio_222.play();
}

emilyAudio_222.onplaying = () => {
  emilyIsPlaying_222 = true;
  emilySvg_222.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

emilyAudio_222.onpause = emilyAudio_222.onended = () => {
  emilyIsPlaying_222 = false;
  emilySvg_222.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const emmaAudio_223 = document.getElementById("EmmaUpbeat__audio");
const emmaSvg_223 = document.getElementById("EmmaUpbeat__svg");
let emmaIsPlaying_223 = false;

function EmmaUpbeatTogglePlay_223() {
  emmaIsPlaying_223 ? emmaAudio_223.pause() : emmaAudio_223.play();
}

emmaAudio_223.onplaying = () => {
  emmaIsPlaying_223 = true;
  emmaSvg_223.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

emmaAudio_223.onpause = emmaAudio_223.onended = () => {
  emmaIsPlaying_223 = false;
  emmaSvg_223.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const emmaTaylorAudio_224 = document.getElementById("EmmaTaylor__audio");
const emmaTaylorSvg_224 = document.getElementById("EmmaTaylor__svg");
let emmaTaylorIsPlaying_224 = false;

function EmmaTaylorTogglePlay_224() {
  emmaTaylorIsPlaying_224
    ? emmaTaylorAudio_224.pause()
    : emmaTaylorAudio_224.play();
}

emmaTaylorAudio_224.onplaying = () => {
  emmaTaylorIsPlaying_224 = true;
  emmaTaylorSvg_224.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

emmaTaylorAudio_224.onpause = emmaTaylorAudio_224.onended = () => {
  emmaTaylorIsPlaying_224 = false;
  emmaTaylorSvg_224.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const emmaAudio_225 = document.getElementById("EmmaVoice__audio");
const emmaSvg_225 = document.getElementById("EmmaVoice__svg");
let emmaIsPlaying_225 = false;

function EmmaVoiceTogglePlay_225() {
  emmaIsPlaying_225 ? emmaAudio_225.pause() : emmaAudio_225.play();
}

emmaAudio_225.onplaying = () => {
  emmaIsPlaying_225 = true;
  emmaSvg_225.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

emmaAudio_225.onpause = emmaAudio_225.onended = () => {
  emmaIsPlaying_225 = false;
  emmaSvg_225.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const frenchAudio_226 = document.getElementById("FrenchAccentNarrator__audio");
const frenchSvg_226 = document.getElementById("FrenchAccentNarrator__svg");
let frenchIsPlaying_226 = false;

function FrenchAccentNarratorTogglePlay_226() {
  frenchIsPlaying_226 ? frenchAudio_226.pause() : frenchAudio_226.play();
}

frenchAudio_226.onplaying = () => {
  frenchIsPlaying_226 = true;
  frenchSvg_226.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

frenchAudio_226.onpause = frenchAudio_226.onended = () => {
  frenchIsPlaying_226 = false;
  frenchSvg_226.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const enriqueAudio_227 = document.getElementById("EnriqueMondragon__audio");
const enriqueSvg_227 = document.getElementById("EnriqueMondragon__svg");
let enriqueIsPlaying_227 = false;

function EnriqueMondragonTogglePlay_227() {
  enriqueIsPlaying_227 ? enriqueAudio_227.pause() : enriqueAudio_227.play();
}

enriqueAudio_227.onplaying = () => {
  enriqueIsPlaying_227 = true;
  enriqueSvg_227.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

enriqueAudio_227.onpause = enriqueAudio_227.onended = () => {
  enriqueIsPlaying_227 = false;
  enriqueSvg_227.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ericAudio_228 = document.getElementById("EricNarrator__audio");
const ericSvg_228 = document.getElementById("EricNarrator__svg");
let ericIsPlaying_228 = false;

function EricNarratorTogglePlay_228() {
  ericIsPlaying_228 ? ericAudio_228.pause() : ericAudio_228.play();
}

ericAudio_228.onplaying = () => {
  ericIsPlaying_228 = true;
  ericSvg_228.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ericAudio_228.onpause = ericAudio_228.onended = () => {
  ericIsPlaying_228 = false;
  ericSvg_228.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const erynAudio_229 = document.getElementById("ErynSouthernFun__audio");
const erynSvg_229 = document.getElementById("ErynSouthernFun__svg");
let erynIsPlaying_229 = false;

function ErynSouthernFunTogglePlay_229() {
  erynIsPlaying_229 ? erynAudio_229.pause() : erynAudio_229.play();
}

erynAudio_229.onplaying = () => {
  erynIsPlaying_229 = true;
  erynSvg_229.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

erynAudio_229.onpause = erynAudio_229.onended = () => {
  erynIsPlaying_229 = false;
  erynSvg_229.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const erynAudio_230 = document.getElementById("ErynNatural__audio");
const erynSvg_230 = document.getElementById("ErynNatural__svg");
let erynIsPlaying_230 = false;

function ErynNaturalTogglePlay_230() {
  erynIsPlaying_230 ? erynAudio_230.pause() : erynAudio_230.play();
}

erynAudio_230.onplaying = () => {
  erynIsPlaying_230 = true;
  erynSvg_230.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

erynAudio_230.onpause = erynAudio_230.onended = () => {
  erynIsPlaying_230 = false;
  erynSvg_230.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const faiqAudio_231 = document.getElementById("FaiqHindi__audio");
const faiqSvg_231 = document.getElementById("FaiqHindi__svg");
let faiqIsPlaying_231 = false;

function FaiqHindiTogglePlay_231() {
  faiqIsPlaying_231 ? faiqAudio_231.pause() : faiqAudio_231.play();
}

faiqAudio_231.onplaying = () => {
  faiqIsPlaying_231 = true;
  faiqSvg_231.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

faiqAudio_231.onpause = faiqAudio_231.onended = () => {
  faiqIsPlaying_231 = false;
  faiqSvg_231.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const christmasAudio_232 = document.getElementById(
  "FatherChristmasVoice__audio"
);
const christmasSvg_232 = document.getElementById("FatherChristmasVoice__svg");
let christmasIsPlaying_232 = false;

function FatherChristmasVoiceTogglePlay_232() {
  christmasIsPlaying_232
    ? christmasAudio_232.pause()
    : christmasAudio_232.play();
}

christmasAudio_232.onplaying = () => {
  christmasIsPlaying_232 = true;
  christmasSvg_232.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

christmasAudio_232.onpause = christmasAudio_232.onended = () => {
  christmasIsPlaying_232 = false;
  christmasSvg_232.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
      viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const feelamAudio_233 = document.getElementById("FeelamMacNarrator__audio");
const feelamSvg_233 = document.getElementById("FeelamMacNarrator__svg");
let feelamIsPlaying_233 = false;

function FeelamMacNarratorTogglePlay_233() {
  feelamIsPlaying_233 ? feelamAudio_233.pause() : feelamAudio_233.play();
}

feelamAudio_233.onplaying = () => {
  feelamIsPlaying_233 = true;
  feelamSvg_233.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

feelamAudio_233.onpause = feelamAudio_233.onended = () => {
  feelamIsPlaying_233 = false;
  feelamSvg_233.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const fefaAudio_234 = document.getElementById("FefaIni__audio");
const fefaSvg_234 = document.getElementById("FefaIni__svg");
let fefaIsPlaying_234 = false;

function FefaIniTogglePlay_234() {
  fefaIsPlaying_234 ? fefaAudio_234.pause() : fefaAudio_234.play();
}

fefaAudio_234.onplaying = () => {
  fefaIsPlaying_234 = true;
  fefaSvg_234.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

fefaAudio_234.onpause = fefaAudio_234.onended = () => {
  fefaIsPlaying_234 = false;
  fefaSvg_234.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const felicityAudio_235 = document.getElementById("FelicityVoice__audio");
const felicitySvg_235 = document.getElementById("FelicityVoice__svg");
let felicityIsPlaying_235 = false;

function FelicityVoiceTogglePlay_235() {
  felicityIsPlaying_235 ? felicityAudio_235.pause() : felicityAudio_235.play();
}

felicityAudio_235.onplaying = () => {
  felicityIsPlaying_235 = true;
  felicitySvg_235.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

felicityAudio_235.onpause = felicityAudio_235.onended = () => {
  felicityIsPlaying_235 = false;
  felicitySvg_235.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const felixAudio_236 = document.getElementById("FelixChaos__audio");
const felixSvg_236 = document.getElementById("FelixChaos__svg");
let felixIsPlaying_236 = false;

function FelixChaosTogglePlay_236() {
  felixIsPlaying_236 ? felixAudio_236.pause() : felixAudio_236.play();
}

felixAudio_236.onplaying = () => {
  felixIsPlaying_236 = true;
  felixSvg_236.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

felixAudio_236.onpause = felixAudio_236.onended = () => {
  felixIsPlaying_236 = false;
  felixSvg_236.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const fernandoAudio_237 = document.getElementById("FernandoMartinez__audio");
const fernandoSvg_237 = document.getElementById("FernandoMartinez__svg");
let fernandoIsPlaying_237 = false;

function FernandoMartinezTogglePlay_237() {
  fernandoIsPlaying_237 ? fernandoAudio_237.pause() : fernandoAudio_237.play();
}

fernandoAudio_237.onplaying = () => {
  fernandoIsPlaying_237 = true;
  fernandoSvg_237.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

fernandoAudio_237.onpause = fernandoAudio_237.onended = () => {
  fernandoIsPlaying_237 = false;
  fernandoSvg_237.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const finneganAudio_238 = document.getElementById("FinneganFairytale__audio");
const finneganSvg_238 = document.getElementById("FinneganFairytale__svg");
let finneganIsPlaying_238 = false;

function FinneganFairytaleTogglePlay_238() {
  finneganIsPlaying_238 ? finneganAudio_238.pause() : finneganAudio_238.play();
}

finneganAudio_238.onplaying = () => {
  finneganIsPlaying_238 = true;
  finneganSvg_238.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

finneganAudio_238.onpause = finneganAudio_238.onended = () => {
  finneganIsPlaying_238 = false;
  finneganSvg_238.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const flickerAudio_239 = document.getElementById("FlickerFairy__audio");
const flickerSvg_239 = document.getElementById("FlickerFairy__svg");
let flickerIsPlaying_239 = false;

function FlickerFairyTogglePlay_239() {
  flickerIsPlaying_239 ? flickerAudio_239.pause() : flickerAudio_239.play();
}

flickerAudio_239.onplaying = () => {
  flickerIsPlaying_239 = true;
  flickerSvg_239.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

flickerAudio_239.onpause = flickerAudio_239.onended = () => {
  flickerIsPlaying_239 = false;
  flickerSvg_239.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

//const francescaAudio_240 = document.getElementById("FrancescaSecret__audio");
//const francescaSvg_240 = document.getElementById("FrancescaSecret__svg");
//let francescaIsPlaying_240 = false;
//
//function FrancescaSecretTogglePlay_240() {
//  francescaIsPlaying_240
//    ? francescaAudio_240.pause()
//    : francescaAudio_240.play();
//}
//
//francescaAudio_240.onplaying = () => {
//  francescaIsPlaying_240 = true;
//  francescaSvg_240.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
//         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
//      <path stroke-linecap="round" stroke-linejoin="round"
//           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
//    </svg>`;
//};
//
//francescaAudio_240.onpause = francescaAudio_240.onended = () => {
//  francescaIsPlaying_240 = false;
//  francescaSvg_240.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
//         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
//      <path stroke-linecap="round" stroke-linejoin="round"
//           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
//              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
//              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
//    </svg>`;
//};

const francescoAudio_241 = document.getElementById("FrancescoPremium__audio");
const francescoSvg_241 = document.getElementById("FrancescoPremium__svg");
let francescoIsPlaying_241 = false;

function FrancescoPremiumTogglePlay_241() {
  francescoIsPlaying_241
    ? francescoAudio_241.pause()
    : francescoAudio_241.play();
}

francescoAudio_241.onplaying = () => {
  francescoIsPlaying_241 = true;
  francescoSvg_241.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

francescoAudio_241.onpause = francescoAudio_241.onended = () => {
  francescoIsPlaying_241 = false;
  francescoSvg_241.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const francescoAudio_242 = document.getElementById("FrancescoAlt__audio");
const francescoSvg_242 = document.getElementById("FrancescoAlt__svg");
let francescoIsPlaying_242 = false;

function FrancescoAltTogglePlay_242() {
  francescoIsPlaying_242
    ? francescoAudio_242.pause()
    : francescoAudio_242.play();
}

francescoAudio_242.onplaying = () => {
  francescoIsPlaying_242 = true;
  francescoSvg_242.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

francescoAudio_242.onpause = francescoAudio_242.onended = () => {
  francescoIsPlaying_242 = false;
  francescoSvg_242.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const frankAudio_243 = document.getElementById("FrankNarrator__audio");
const frankSvg_243 = document.getElementById("FrankNarrator__svg");
let frankIsPlaying_243 = false;

function FrankNarratorTogglePlay_243() {
  frankIsPlaying_243 ? frankAudio_243.pause() : frankAudio_243.play();
}

frankAudio_243.onplaying = () => {
  frankIsPlaying_243 = true;
  frankSvg_243.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
             d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

frankAudio_243.onpause = frankAudio_243.onended = () => {
  frankIsPlaying_243 = false;
  frankSvg_243.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
             d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const frederickAudio_244 = document.getElementById(
  "FrederickMeditation__audio"
);
const frederickSvg_244 = document.getElementById("FrederickMeditation__svg");
let frederickIsPlaying_244 = false;

function FrederickMeditationTogglePlay_244() {
  frederickIsPlaying_244
    ? frederickAudio_244.pause()
    : frederickAudio_244.play();
}

frederickAudio_244.onplaying = () => {
  frederickIsPlaying_244 = true;
  frederickSvg_244.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

frederickAudio_244.onpause = frederickAudio_244.onended = () => {
  frederickIsPlaying_244 = false;
  frederickSvg_244.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const frederickAudio_245 = document.getElementById("FrederickSurrey__audio");
const frederickSvg_245 = document.getElementById("FrederickSurrey__svg");
let frederickIsPlaying_245 = false;

function FrederickSurreyTogglePlay_245() {
  frederickIsPlaying_245
    ? frederickAudio_245.pause()
    : frederickAudio_245.play();
}

frederickAudio_245.onplaying = () => {
  frederickIsPlaying_245 = true;
  frederickSvg_245.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

frederickAudio_245.onpause = frederickAudio_245.onended = () => {
  frederickIsPlaying_245 = false;
  frederickSvg_245.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

//const mensaAudio_246 = document.getElementById("BlackMensaTransit__audio");
//const mensaSvg_246 = document.getElementById("BlackMensaTransit__svg");
//let mensaIsPlaying_246 = false;
//
//function BlackMensaTransitTogglePlay_246() {
//  mensaIsPlaying_246 ? mensaAudio_246.pause() : mensaAudio_246.play();
//}
//
//mensaAudio_246.onplaying = () => {
//  mensaIsPlaying_246 = true;
//  mensaSvg_246.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
//         viewBox="0 0 24 24" stroke-width="1.5"
//         stroke="currentColor">
//      <path stroke-linecap="round" stroke-linejoin="round"
//            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
//    </svg>`;
//};
//
//mensaAudio_246.onpause = mensaAudio_246.onended = () => {
//  mensaIsPlaying_246 = false;
//  mensaSvg_246.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
//         viewBox="0 0 24 24" stroke-width="1.5"
//         stroke="#fff">
//      <path stroke-linecap="round" stroke-linejoin="round"
//            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
//               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
//               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
//    </svg>`;
//};

const unrealAudio_247 = document.getElementById("UnrealTone2003__audio");
const unrealSvg_247 = document.getElementById("UnrealTone2003__svg");
let unrealIsPlaying_247 = false;

function UnrealTone2003TogglePlay_247() {
  unrealIsPlaying_247 ? unrealAudio_247.pause() : unrealAudio_247.play();
}

unrealAudio_247.onplaying = () => {
  unrealIsPlaying_247 = true;
  unrealSvg_247.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

unrealAudio_247.onpause = unrealAudio_247.onended = () => {
  unrealIsPlaying_247 = false;
  unrealSvg_247.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const garethAudio_248 = document.getElementById("GarethVoice__audio");
const garethSvg_248 = document.getElementById("GarethVoice__svg");
let garethIsPlaying_248 = false;

function GarethVoiceTogglePlay_248() {
  garethIsPlaying_248 ? garethAudio_248.pause() : garethAudio_248.play();
}

garethAudio_248.onplaying = () => {
  garethIsPlaying_248 = true;
  garethSvg_248.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

garethAudio_248.onpause = garethAudio_248.onended = () => {
  garethIsPlaying_248 = false;
  garethSvg_248.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const gauravAudio_249 = document.getElementById("GauravHindiRelatable__audio");
const gauravSvg_249 = document.getElementById("GauravHindiRelatable__svg");
let gauravIsPlaying_249 = false;

function GauravHindiRelatableTogglePlay_249() {
  gauravIsPlaying_249 ? gauravAudio_249.pause() : gauravAudio_249.play();
}

gauravAudio_249.onplaying = () => {
  gauravIsPlaying_249 = true;
  gauravSvg_249.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

gauravAudio_249.onpause = gauravAudio_249.onended = () => {
  gauravIsPlaying_249 = false;
  gauravSvg_249.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const gezaAudio_250 = document.getElementById("GezaBVoice__audio");
const gezaSvg_250 = document.getElementById("GezaBVoice__svg");
let gezaIsPlaying_250 = false;

function GezaBVoiceTogglePlay_250() {
  gezaIsPlaying_250 ? gezaAudio_250.pause() : gezaAudio_250.play();
}

gezaAudio_250.onplaying = () => {
  gezaIsPlaying_250 = true;
  gezaSvg_250.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

gezaAudio_250.onpause = gezaAudio_250.onended = () => {
  gezaIsPlaying_250 = false;
  gezaSvg_250.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ghizlaneAudio_251 = document.getElementById("GhizlaneVoice__audio");
const ghizlaneSvg_251 = document.getElementById("GhizlaneVoice__svg");
let ghizlaneIsPlaying_251 = false;

function GhizlaneVoiceTogglePlay_251() {
  ghizlaneIsPlaying_251 ? ghizlaneAudio_251.pause() : ghizlaneAudio_251.play();
}

ghizlaneAudio_251.onplaying = () => {
  ghizlaneIsPlaying_251 = true;
  ghizlaneSvg_251.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ghizlaneAudio_251.onpause = ghizlaneAudio_251.onended = () => {
  ghizlaneIsPlaying_251 = false;
  ghizlaneSvg_251.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const gianpAudio_252 = document.getElementById("GianpEduVoice__audio");
const gianpSvg_252 = document.getElementById("GianpEduVoice__svg");
let gianpIsPlaying_252 = false;

function GianpEduVoiceTogglePlay_252() {
  gianpIsPlaying_252 ? gianpAudio_252.pause() : gianpAudio_252.play();
}

gianpAudio_252.onplaying = () => {
  gianpIsPlaying_252 = true;
  gianpSvg_252.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

gianpAudio_252.onpause = gianpAudio_252.onended = () => {
  gianpIsPlaying_252 = false;
  gianpSvg_252.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const gianpAudio_253 = document.getElementById("GianpNarrator__audio");
const gianpSvg_253 = document.getElementById("GianpNarrator__svg");
let gianpIsPlaying_253 = false;

function GianpNarratorTogglePlay_253() {
  gianpIsPlaying_253 ? gianpAudio_253.pause() : gianpAudio_253.play();
}

gianpAudio_253.onplaying = () => {
  gianpIsPlaying_253 = true;
  gianpSvg_253.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

gianpAudio_253.onpause = gianpAudio_253.onended = () => {
  gianpIsPlaying_253 = false;
  gianpSvg_253.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const gianpAudio_254 = document.getElementById("GianpNewsDoc__audio");
const gianpSvg_254 = document.getElementById("GianpNewsDoc__svg");
let gianpIsPlaying_254 = false;

function GianpNewsDocTogglePlay_254() {
  gianpIsPlaying_254 ? gianpAudio_254.pause() : gianpAudio_254.play();
}

gianpAudio_254.onplaying = () => {
  gianpIsPlaying_254 = true;
  gianpSvg_254.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

gianpAudio_254.onpause = gianpAudio_254.onended = () => {
  gianpIsPlaying_254 = false;
  gianpSvg_254.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const gianpAudio_255 = document.getElementById("GianpSocialAds__audio");
const gianpSvg_255 = document.getElementById("GianpSocialAds__svg");
let gianpIsPlaying_255 = false;

function GianpSocialAdsTogglePlay_255() {
  gianpIsPlaying_255 ? gianpAudio_255.pause() : gianpAudio_255.play();
}

gianpAudio_255.onplaying = () => {
  gianpIsPlaying_255 = true;
  gianpSvg_255.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

gianpAudio_255.onpause = gianpAudio_255.onended = () => {
  gianpIsPlaying_255 = false;
  gianpSvg_255.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const giovanniAudio_256 = document.getElementById(
  "GiovanniRossiGiovane__audio"
);
const giovanniSvg_256 = document.getElementById("GiovanniRossiGiovane__svg");
let giovanniIsPlaying_256 = false;

function GiovanniRossiGiovaneTogglePlay_256() {
  giovanniIsPlaying_256 ? giovanniAudio_256.pause() : giovanniAudio_256.play();
}

giovanniAudio_256.onplaying = () => {
  giovanniIsPlaying_256 = true;
  giovanniSvg_256.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

giovanniAudio_256.onpause = giovanniAudio_256.onended = () => {
  giovanniIsPlaying_256 = false;
  giovanniSvg_256.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const godAudio_257 = document.getElementById("GodVoice__audio");
const godSvg_257 = document.getElementById("GodVoice__svg");
let godIsPlaying_257 = false;

function GodVoiceTogglePlay_257() {
  godIsPlaying_257 ? godAudio_257.pause() : godAudio_257.play();
}

godAudio_257.onplaying = () => {
  godIsPlaying_257 = true;
  godSvg_257.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

godAudio_257.onpause = godAudio_257.onended = () => {
  godIsPlaying_257 = false;
  godSvg_257.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const georgAudio_258 = document.getElementById("GrandpaGeorg__audio");
const georgSvg_258 = document.getElementById("GrandpaGeorg__svg");
let georgIsPlaying_258 = false;

function GrandpaGeorgTogglePlay_258() {
  georgIsPlaying_258 ? georgAudio_258.pause() : georgAudio_258.play();
}

georgAudio_258.onplaying = () => {
  georgIsPlaying_258 = true;
  georgSvg_258.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

georgAudio_258.onpause = georgAudio_258.onended = () => {
  georgIsPlaying_258 = false;
  georgSvg_258.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const spudsAudio_259 = document.getElementById("GrandpaSpuds__audio");
const spudsSvg_259 = document.getElementById("GrandpaSpuds__svg");
let spudsIsPlaying_259 = false;

function GrandpaSpudsTogglePlay_259() {
  spudsIsPlaying_259 ? spudsAudio_259.pause() : spudsAudio_259.play();
}

spudsAudio_259.onplaying = () => {
  spudsIsPlaying_259 = true;
  spudsSvg_259.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

spudsAudio_259.onpause = spudsAudio_259.onended = () => {
  spudsIsPlaying_259 = false;
  spudsSvg_259.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const grannyAudio_260 = document.getElementById("GrannyLawitch__audio");
const grannySvg_260 = document.getElementById("GrannyLawitch__svg");
let grannyIsPlaying_260 = false;

function GrannyLawitchTogglePlay_260() {
  grannyIsPlaying_260 ? grannyAudio_260.pause() : grannyAudio_260.play();
}

grannyAudio_260.onplaying = () => {
  grannyIsPlaying_260 = true;
  grannySvg_260.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

grannyAudio_260.onpause = grannyAudio_260.onended = () => {
  grannyIsPlaying_260 = false;
  grannySvg_260.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const gregoryAudio_261 = document.getElementById("GregoryTechReviewer__audio");
const gregorySvg_261 = document.getElementById("GregoryTechReviewer__svg");
let gregoryIsPlaying_261 = false;

function GregoryTechReviewerTogglePlay_261() {
  gregoryIsPlaying_261 ? gregoryAudio_261.pause() : gregoryAudio_261.play();
}

gregoryAudio_261.onplaying = () => {
  gregoryIsPlaying_261 = true;
  gregorySvg_261.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

gregoryAudio_261.onpause = gregoryAudio_261.onended = () => {
  gregoryIsPlaying_261 = false;
  gregorySvg_261.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const grimblewoodAudio_262 = document.getElementById(
  "GrimblewoodThornwhisker__audio"
);
const grimblewoodSvg_262 = document.getElementById(
  "GrimblewoodThornwhisker__svg"
);
let grimblewoodIsPlaying_262 = false;

function GrimblewoodThornwhiskerTogglePlay_262() {
  grimblewoodIsPlaying_262
    ? grimblewoodAudio_262.pause()
    : grimblewoodAudio_262.play();
}

grimblewoodAudio_262.onplaying = () => {
  grimblewoodIsPlaying_262 = true;
  grimblewoodSvg_262.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

grimblewoodAudio_262.onpause = grimblewoodAudio_262.onended = () => {
  grimblewoodIsPlaying_262 = false;
  grimblewoodSvg_262.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const guadeloupeAudio_263 = document.getElementById(
  "GuadeloupeMerryweather__audio"
);
const guadeloupeSvg_263 = document.getElementById(
  "GuadeloupeMerryweather__svg"
);
let guadeloupeIsPlaying_263 = false;

function GuadeloupeMerryweatherTogglePlay_263() {
  guadeloupeIsPlaying_263
    ? guadeloupeAudio_263.pause()
    : guadeloupeAudio_263.play();
}

guadeloupeAudio_263.onplaying = () => {
  guadeloupeIsPlaying_263 = true;
  guadeloupeSvg_263.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

guadeloupeAudio_263.onpause = guadeloupeAudio_263.onended = () => {
  guadeloupeIsPlaying_263 = false;
  guadeloupeSvg_263.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const guillaumeAudio_264 = document.getElementById("GuillaumeNarration__audio");
const guillaumeSvg_264 = document.getElementById("GuillaumeNarration__svg");
let guillaumeIsPlaying_264 = false;

function GuillaumeNarrationTogglePlay_264() {
  guillaumeIsPlaying_264
    ? guillaumeAudio_264.pause()
    : guillaumeAudio_264.play();
}

guillaumeAudio_264.onplaying = () => {
  guillaumeIsPlaying_264 = true;
  guillaumeSvg_264.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

guillaumeAudio_264.onpause = guillaumeAudio_264.onended = () => {
  guillaumeIsPlaying_264 = false;
  guillaumeSvg_264.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const gulabAudio_265 = document.getElementById("GulabNarrative__audio");
const gulabSvg_265 = document.getElementById("GulabNarrative__svg");
let gulabIsPlaying_265 = false;

function GulabNarrativeTogglePlay_265() {
  gulabIsPlaying_265 ? gulabAudio_265.pause() : gulabAudio_265.play();
}

gulabAudio_265.onplaying = () => {
  gulabIsPlaying_265 = true;
  gulabSvg_265.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

gulabAudio_265.onpause = gulabAudio_265.onended = () => {
  gulabIsPlaying_265 = false;
  gulabSvg_265.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const guruAudio_266 = document.getElementById("GuruHindiBass__audio");
const guruSvg_266 = document.getElementById("GuruHindiBass__svg");
let guruIsPlaying_266 = false;

function GuruHindiBassTogglePlay_266() {
  guruIsPlaying_266 ? guruAudio_266.pause() : guruAudio_266.play();
}

guruAudio_266.onplaying = () => {
  guruIsPlaying_266 = true;
  guruSvg_266.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

guruAudio_266.onpause = guruAudio_266.onended = () => {
  guruIsPlaying_266 = false;
  guruSvg_266.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const haleAudio_267 = document.getElementById("HaleCommercial__audio");
const haleSvg_267 = document.getElementById("HaleCommercial__svg");
let haleIsPlaying_267 = false;

function HaleCommercialTogglePlay_267() {
  haleIsPlaying_267 ? haleAudio_267.pause() : haleAudio_267.play();
}

haleAudio_267.onplaying = () => {
  haleIsPlaying_267 = true;
  haleSvg_267.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

haleAudio_267.onpause = haleAudio_267.onended = () => {
  haleIsPlaying_267 = false;
  haleSvg_267.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const halimawmawAudio_268 = document.getElementById(
  "HalimawmawHorrorVoice__audio"
);
const halimawmawSvg_268 = document.getElementById("HalimawmawHorrorVoice__svg");
let halimawmawIsPlaying_268 = false;

function HalimawmawHorrorVoiceTogglePlay_268() {
  halimawmawIsPlaying_268
    ? halimawmawAudio_268.pause()
    : halimawmawAudio_268.play();
}

halimawmawAudio_268.onplaying = () => {
  halimawmawIsPlaying_268 = true;
  halimawmawSvg_268.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

halimawmawAudio_268.onpause = halimawmawAudio_268.onended = () => {
  halimawmawIsPlaying_268 = false;
  halimawmawSvg_268.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const halleyAudio_269 = document.getElementById("HalleyVoice__audio");
const halleySvg_269 = document.getElementById("HalleyVoice__svg");
let halleyIsPlaying_269 = false;

function HalleyVoiceTogglePlay_269() {
  halleyIsPlaying_269 ? halleyAudio_269.pause() : halleyAudio_269.play();
}

halleyAudio_269.onplaying = () => {
  halleyIsPlaying_269 = true;
  halleySvg_269.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

halleyAudio_269.onpause = halleyAudio_269.onended = () => {
  halleyIsPlaying_269 = false;
  halleySvg_269.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hamidAudio_270 = document.getElementById("HamidVoice__audio");
const hamidSvg_270 = document.getElementById("HamidVoice__svg");
let hamidIsPlaying_270 = false;

function HamidVoiceTogglePlay_270() {
  hamidIsPlaying_270 ? hamidAudio_270.pause() : hamidAudio_270.play();
}

hamidAudio_270.onplaying = () => {
  hamidIsPlaying_270 = true;
  hamidSvg_270.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hamidAudio_270.onpause = hamidAudio_270.onended = () => {
  hamidIsPlaying_270 = false;
  hamidSvg_270.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hankaAudio_271 = document.getElementById("HankaBeta__audio");
const hankaSvg_271 = document.getElementById("HankaBeta__svg");
let hankaIsPlaying_271 = false;

function HankaBetaTogglePlay_271() {
  hankaIsPlaying_271 ? hankaAudio_271.pause() : hankaAudio_271.play();
}

hankaAudio_271.onplaying = () => {
  hankaIsPlaying_271 = true;
  hankaSvg_271.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hankaAudio_271.onpause = hankaAudio_271.onended = () => {
  hankaIsPlaying_271 = false;
  hankaSvg_271.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hansAudio_272 = document.getElementById("HansKraftVoice__audio");
const hansSvg_272 = document.getElementById("HansKraftVoice__svg");
let hansIsPlaying_272 = false;

function HansKraftVoiceTogglePlay_272() {
  hansIsPlaying_272 ? hansAudio_272.pause() : hansAudio_272.play();
}

hansAudio_272.onplaying = () => {
  hansIsPlaying_272 = true;
  hansSvg_272.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hansAudio_272.onpause = hansAudio_272.onended = () => {
  hansIsPlaying_272 = false;
  hansSvg_272.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hanscAudio_273 = document.getElementById("HansCVoice__audio");
const hanscSvg_273 = document.getElementById("HansCVoice__svg");
let hanscIsPlaying_273 = false;

function HansCVoiceTogglePlay_273() {
  hanscIsPlaying_273 ? hanscAudio_273.pause() : hanscAudio_273.play();
}

hanscAudio_273.onplaying = () => {
  hanscIsPlaying_273 = true;
  hanscSvg_273.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hanscAudio_273.onpause = hanscAudio_273.onended = () => {
  hanscIsPlaying_273 = false;
  hanscSvg_273.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const harrisonAudio_274 = document.getElementById(
  "HarrisonGaleVelvetVoice__audio"
);
const harrisonSvg_274 = document.getElementById("HarrisonGaleVelvetVoice__svg");
let harrisonIsPlaying_274 = false;

function HarrisonGaleVelvetVoiceTogglePlay_274() {
  harrisonIsPlaying_274 ? harrisonAudio_274.pause() : harrisonAudio_274.play();
}

harrisonAudio_274.onplaying = () => {
  harrisonIsPlaying_274 = true;
  harrisonSvg_274.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

harrisonAudio_274.onpause = harrisonAudio_274.onended = () => {
  harrisonIsPlaying_274 = false;
  harrisonSvg_274.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const haseebAudio_275 = document.getElementById("HaseebCanadianFrench__audio");
const haseebSvg_275 = document.getElementById("HaseebCanadianFrench__svg");
let haseebIsPlaying_275 = false;

function HaseebCanadianFrenchTogglePlay_275() {
  haseebIsPlaying_275 ? haseebAudio_275.pause() : haseebAudio_275.play();
}

haseebAudio_275.onplaying = () => {
  haseebIsPlaying_275 = true;
  haseebSvg_275.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

haseebAudio_275.onpause = haseebAudio_275.onended = () => {
  haseebIsPlaying_275 = false;
  haseebSvg_275.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const haseebAudio_276 = document.getElementById("HaseebNarrationCA__audio");
const haseebSvg_276 = document.getElementById("HaseebNarrationCA__svg");
let haseebIsPlaying_276 = false;

function HaseebNarrationCATogglePlay_276() {
  haseebIsPlaying_276 ? haseebAudio_276.pause() : haseebAudio_276.play();
}

haseebAudio_276.onplaying = () => {
  haseebIsPlaying_276 = true;
  haseebSvg_276.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

haseebAudio_276.onpause = haseebAudio_276.onended = () => {
  haseebIsPlaying_276 = false;
  haseebSvg_276.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const havenAudio_277 = document.getElementById("HavenSandsVoice__audio");
const havenSvg_277 = document.getElementById("HavenSandsVoice__svg");
let havenIsPlaying_277 = false;

function HavenSandsVoiceTogglePlay_277() {
  havenIsPlaying_277 ? havenAudio_277.pause() : havenAudio_277.play();
}

havenAudio_277.onplaying = () => {
  havenIsPlaying_277 = true;
  havenSvg_277.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

havenAudio_277.onpause = havenAudio_277.onended = () => {
  havenIsPlaying_277 = false;
  havenSvg_277.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const haythamAudio_278 = document.getElementById(
  "HaythamConversational__audio"
);
const haythamSvg_278 = document.getElementById("HaythamConversational__svg");
let haythamIsPlaying_278 = false;

function HaythamConversationalTogglePlay_278() {
  haythamIsPlaying_278 ? haythamAudio_278.pause() : haythamAudio_278.play();
}

haythamAudio_278.onplaying = () => {
  haythamIsPlaying_278 = true;
  haythamSvg_278.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

haythamAudio_278.onpause = haythamAudio_278.onended = () => {
  haythamIsPlaying_278 = false;
  haythamSvg_278.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const haythamAudio_279 = document.getElementById("HaythamNarrative__audio");
const haythamSvg_279 = document.getElementById("HaythamNarrative__svg");
let haythamIsPlaying_279 = false;

function HaythamNarrativeTogglePlay_279() {
  haythamIsPlaying_279 ? haythamAudio_279.pause() : haythamAudio_279.play();
}

haythamAudio_279.onplaying = () => {
  haythamIsPlaying_279 = true;
  haythamSvg_279.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

haythamAudio_279.onpause = haythamAudio_279.onended = () => {
  haythamIsPlaying_279 = false;
  haythamSvg_279.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const healthAudio_280 = document.getElementById("HealthNewsNarrator__audio");
const healthSvg_280 = document.getElementById("HealthNewsNarrator__svg");
let healthIsPlaying_280 = false;

function HealthNewsNarratorTogglePlay_280() {
  healthIsPlaying_280 ? healthAudio_280.pause() : healthAudio_280.play();
}

healthAudio_280.onplaying = () => {
  healthIsPlaying_280 = true;
  healthSvg_280.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

healthAudio_280.onpause = healthAudio_280.onended = () => {
  healthIsPlaying_280 = false;
  healthSvg_280.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const helenaAudio_281 = document.getElementById("HelenaKidsStoryteller__audio");
const helenaSvg_281 = document.getElementById("HelenaKidsStoryteller__svg");
let helenaIsPlaying_281 = false;

function HelenaKidsStorytellerTogglePlay_281() {
  helenaIsPlaying_281 ? helenaAudio_281.pause() : helenaAudio_281.play();
}

helenaAudio_281.onplaying = () => {
  helenaIsPlaying_281 = true;
  helenaSvg_281.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

helenaAudio_281.onpause = helenaAudio_281.onended = () => {
  helenaIsPlaying_281 = false;
  helenaSvg_281.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const bradAudio_282 = document.getElementById("BradDocumentaryNarrator__audio");
const bradSvg_282 = document.getElementById("BradDocumentaryNarrator__svg");
let bradIsPlaying_282 = false;

function BradDocumentaryNarratorTogglePlay_282() {
  bradIsPlaying_282 ? bradAudio_282.pause() : bradAudio_282.play();
}

bradAudio_282.onplaying = () => {
  bradIsPlaying_282 = true;
  bradSvg_282.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

bradAudio_282.onpause = bradAudio_282.onended = () => {
  bradIsPlaying_282 = false;
  bradSvg_282.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const bradHelpAudio_283 = document.getElementById("BradHappyToHelp__audio");
const bradHelpSvg_283 = document.getElementById("BradHappyToHelp__svg");
let bradHelpIsPlaying_283 = false;

function BradHappyToHelpTogglePlay_283() {
  bradHelpIsPlaying_283 ? bradHelpAudio_283.pause() : bradHelpAudio_283.play();
}

bradHelpAudio_283.onplaying = () => {
  bradHelpIsPlaying_283 = true;
  bradHelpSvg_283.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

bradHelpAudio_283.onpause = bradHelpAudio_283.onended = () => {
  bradHelpIsPlaying_283 = false;
  bradHelpSvg_283.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const bradBroadcastAudio_284 = document.getElementById(
  "BradBroadcastVoice__audio"
);
const bradBroadcastSvg_284 = document.getElementById("BradBroadcastVoice__svg");
let bradBroadcastIsPlaying_284 = false;

function BradBroadcastVoiceTogglePlay_284() {
  bradBroadcastIsPlaying_284
    ? bradBroadcastAudio_284.pause()
    : bradBroadcastAudio_284.play();
}

bradBroadcastAudio_284.onplaying = () => {
  bradBroadcastIsPlaying_284 = true;
  bradBroadcastSvg_284.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

bradBroadcastAudio_284.onpause = bradBroadcastAudio_284.onended = () => {
  bradBroadcastIsPlaying_284 = false;
  bradBroadcastSvg_284.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const bradBoyfriendAudio_285 = document.getElementById(
  "BradFavoriteBoyfriend__audio"
);
const bradBoyfriendSvg_285 = document.getElementById(
  "BradFavoriteBoyfriend__svg"
);
let bradBoyfriendIsPlaying_285 = false;

function BradFavoriteBoyfriendTogglePlay_285() {
  bradBoyfriendIsPlaying_285
    ? bradBoyfriendAudio_285.pause()
    : bradBoyfriendAudio_285.play();
}

bradBoyfriendAudio_285.onplaying = () => {
  bradBoyfriendIsPlaying_285 = true;
  bradBoyfriendSvg_285.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

bradBoyfriendAudio_285.onpause = bradBoyfriendAudio_285.onended = () => {
  bradBoyfriendIsPlaying_285 = false;
  bradBoyfriendSvg_285.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const himanshuAudio_286 = document.getElementById("HimanshuKumarVoice__audio");
const himanshuSvg_286 = document.getElementById("HimanshuKumarVoice__svg");
let himanshuIsPlaying_286 = false;

function HimanshuKumarVoiceTogglePlay_286() {
  himanshuIsPlaying_286 ? himanshuAudio_286.pause() : himanshuAudio_286.play();
}

himanshuAudio_286.onplaying = () => {
  himanshuIsPlaying_286 = true;
  himanshuSvg_286.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

himanshuAudio_286.onpause = himanshuAudio_286.onended = () => {
  himanshuIsPlaying_286 = false;
  himanshuSvg_286.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hinataAudio_287 = document.getElementById("HinataVoice__audio");
const hinataSvg_287 = document.getElementById("HinataVoice__svg");
let hinataIsPlaying_287 = false;

function HinataVoiceTogglePlay_287() {
  hinataIsPlaying_287 ? hinataAudio_287.pause() : hinataAudio_287.play();
}

hinataAudio_287.onplaying = () => {
  hinataIsPlaying_287 = true;
  hinataSvg_287.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hinataAudio_287.onpause = hinataAudio_287.onended = () => {
  hinataIsPlaying_287 = false;
  hinataSvg_287.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hiroAudio_288 = document.getElementById("HiroSatakeVoice__audio");
const hiroSvg_288 = document.getElementById("HiroSatakeVoice__svg");
let hiroIsPlaying_288 = false;

function HiroSatakeVoiceTogglePlay_288() {
  hiroIsPlaying_288 ? hiroAudio_288.pause() : hiroAudio_288.play();
}

hiroAudio_288.onplaying = () => {
  hiroIsPlaying_288 = true;
  hiroSvg_288.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hiroAudio_288.onpause = hiroAudio_288.onended = () => {
  hiroIsPlaying_288 = false;
  hiroSvg_288.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hopeAudio_289 = document.getElementById("HopeCorporateTrainer__audio");
const hopeSvg_289 = document.getElementById("HopeCorporateTrainer__svg");
let hopeIsPlaying_289 = false;

function HopeCorporateTrainerTogglePlay_289() {
  hopeIsPlaying_289 ? hopeAudio_289.pause() : hopeAudio_289.play();
}

hopeAudio_289.onplaying = () => {
  hopeIsPlaying_289 = true;
  hopeSvg_289.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hopeAudio_289.onpause = hopeAudio_289.onended = () => {
  hopeIsPlaying_289 = false;
  hopeSvg_289.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hopeAudio_290 = document.getElementById("HopeNaturalTone__audio");
const hopeSvg_290 = document.getElementById("HopeNaturalTone__svg");
let hopeIsPlaying_290 = false;

function HopeNaturalToneTogglePlay_290() {
  hopeIsPlaying_290 ? hopeAudio_290.pause() : hopeAudio_290.play();
}

hopeAudio_290.onplaying = () => {
  hopeIsPlaying_290 = true;
  hopeSvg_290.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hopeAudio_290.onpause = hopeAudio_290.onended = () => {
  hopeIsPlaying_290 = false;
  hopeSvg_290.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hopeSmoothAudio_291 = document.getElementById("HopeSmoothTalker__audio");
const hopeSmoothSvg_291 = document.getElementById("HopeSmoothTalker__svg");
let hopeSmoothIsPlaying_291 = false;

function HopeSmoothTalkerTogglePlay_291() {
  hopeSmoothIsPlaying_291
    ? hopeSmoothAudio_291.pause()
    : hopeSmoothAudio_291.play();
}

hopeSmoothAudio_291.onplaying = () => {
  hopeSmoothIsPlaying_291 = true;
  hopeSmoothSvg_291.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hopeSmoothAudio_291.onpause = hopeSmoothAudio_291.onended = () => {
  hopeSmoothIsPlaying_291 = false;
  hopeSmoothSvg_291.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hopeSoothingAudio_292 = document.getElementById(
  "HopeSoothingNarrator__audio"
);
const hopeSoothingSvg_292 = document.getElementById(
  "HopeSoothingNarrator__svg"
);
let hopeSoothingIsPlaying_292 = false;

function HopeSoothingNarratorTogglePlay_292() {
  hopeSoothingIsPlaying_292
    ? hopeSoothingAudio_292.pause()
    : hopeSoothingAudio_292.play();
}

hopeSoothingAudio_292.onplaying = () => {
  hopeSoothingIsPlaying_292 = true;
  hopeSoothingSvg_292.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hopeSoothingAudio_292.onpause = hopeSoothingAudio_292.onended = () => {
  hopeSoothingIsPlaying_292 = false;
  hopeSoothingSvg_292.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hopePodAudio_293 = document.getElementById("HopePodcasterVoice__audio");
const hopePodSvg_293 = document.getElementById("HopePodcasterVoice__svg");
let hopePodIsPlaying_293 = false;

function HopePodcasterVoiceTogglePlay_293() {
  hopePodIsPlaying_293 ? hopePodAudio_293.pause() : hopePodAudio_293.play();
}

hopePodAudio_293.onplaying = () => {
  hopePodIsPlaying_293 = true;
  hopePodSvg_293.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hopePodAudio_293.onpause = hopePodAudio_293.onended = () => {
  hopePodIsPlaying_293 = false;
  hopePodSvg_293.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hopeStoryAudio_294 = document.getElementById("HopeStoryteller__audio");
const hopeStorySvg_294 = document.getElementById("HopeStoryteller__svg");
let hopeStoryIsPlaying_294 = false;

function HopeStorytellerTogglePlay_294() {
  hopeStoryIsPlaying_294
    ? hopeStoryAudio_294.pause()
    : hopeStoryAudio_294.play();
}

hopeStoryAudio_294.onplaying = () => {
  hopeStoryIsPlaying_294 = true;
  hopeStorySvg_294.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hopeStoryAudio_294.onpause = hopeStoryAudio_294.onended = () => {
  hopeStoryIsPlaying_294 = false;
  hopeStorySvg_294.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hopeUpbeatAudio_295 = document.getElementById("HopeUpbeatClear__audio");
const hopeUpbeatSvg_295 = document.getElementById("HopeUpbeatClear__svg");
let hopeUpbeatIsPlaying_295 = false;

function HopeUpbeatClearTogglePlay_295() {
  hopeUpbeatIsPlaying_295
    ? hopeUpbeatAudio_295.pause()
    : hopeUpbeatAudio_295.play();
}

hopeUpbeatAudio_295.onplaying = () => {
  hopeUpbeatIsPlaying_295 = true;
  hopeUpbeatSvg_295.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hopeUpbeatAudio_295.onpause = hopeUpbeatAudio_295.onended = () => {
  hopeUpbeatIsPlaying_295 = false;
  hopeUpbeatSvg_295.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hopeBestieAudio_296 = document.getElementById(
  "HopeConversationalBestie__audio"
);
const hopeBestieSvg_296 = document.getElementById(
  "HopeConversationalBestie__svg"
);
let hopeBestieIsPlaying_296 = false;

function HopeConversationalBestieTogglePlay_296() {
  hopeBestieIsPlaying_296
    ? hopeBestieAudio_296.pause()
    : hopeBestieAudio_296.play();
}

hopeBestieAudio_296.onplaying = () => {
  hopeBestieIsPlaying_296 = true;
  hopeBestieSvg_296.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hopeBestieAudio_296.onpause = hopeBestieAudio_296.onended = () => {
  hopeBestieIsPlaying_296 = false;
  hopeBestieSvg_296.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const huyenAudio_297 = document.getElementById("HuyenVoice__audio");
const huyenSvg_297 = document.getElementById("HuyenVoice__svg");
let huyenIsPlaying_297 = false;

function HuyenVoiceTogglePlay_297() {
  huyenIsPlaying_297 ? huyenAudio_297.pause() : huyenAudio_297.play();
}

huyenAudio_297.onplaying = () => {
  huyenIsPlaying_297 = true;
  huyenSvg_297.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

huyenAudio_297.onpause = huyenAudio_297.onended = () => {
  huyenIsPlaying_297 = false;
  huyenSvg_297.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hyukAudio_298 = document.getElementById("HyukVoice__audio");
const hyukSvg_298 = document.getElementById("HyukVoice__svg");
let hyukIsPlaying_298 = false;

function HyukVoiceTogglePlay_298() {
  hyukIsPlaying_298 ? hyukAudio_298.pause() : hyukAudio_298.play();
}

hyukAudio_298.onplaying = () => {
  hyukIsPlaying_298 = true;
  hyukSvg_298.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hyukAudio_298.onpause = hyukAudio_298.onended = () => {
  hyukIsPlaying_298 = false;
  hyukSvg_298.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ianAudio_299 = document.getElementById("IanCartwellThriller__audio");
const ianSvg_299 = document.getElementById("IanCartwellThriller__svg");
let ianIsPlaying_299 = false;

function IanCartwellThrillerTogglePlay_299() {
  ianIsPlaying_299 ? ianAudio_299.pause() : ianAudio_299.play();
}

ianAudio_299.onplaying = () => {
  ianIsPlaying_299 = true;
  ianSvg_299.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ianAudio_299.onpause = ianAudio_299.onended = () => {
  ianIsPlaying_299 = false;
  ianSvg_299.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ingmarAudio_300 = document.getElementById("IngmarMysteriousTone__audio");
const ingmarSvg_300 = document.getElementById("IngmarMysteriousTone__svg");
let ingmarIsPlaying_300 = false;

function IngmarMysteriousToneTogglePlay_300() {
  ingmarIsPlaying_300 ? ingmarAudio_300.pause() : ingmarAudio_300.play();
}

ingmarAudio_300.onplaying = () => {
  ingmarIsPlaying_300 = true;
  ingmarSvg_300.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ingmarAudio_300.onpause = ingmarAudio_300.onended = () => {
  ingmarIsPlaying_300 = false;
  ingmarSvg_300.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const iremAudio_301 = document.getElementById("IremVoice__audio");
const iremSvg_301 = document.getElementById("IremVoice__svg");
let iremIsPlaying_301 = false;

function IremVoiceTogglePlay_301() {
  iremIsPlaying_301 ? iremAudio_301.pause() : iremAudio_301.play();
}

iremAudio_301.onplaying = () => {
  iremIsPlaying_301 = true;
  iremSvg_301.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

iremAudio_301.onpause = iremAudio_301.onended = () => {
  iremIsPlaying_301 = false;
  iremSvg_301.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const irisAudio_302 = document.getElementById("IrisRomanticVoice__audio");
const irisSvg_302 = document.getElementById("IrisRomanticVoice__svg");
let irisIsPlaying_302 = false;

function IrisRomanticVoiceTogglePlay_302() {
  irisIsPlaying_302 ? irisAudio_302.pause() : irisAudio_302.play();
}

irisAudio_302.onplaying = () => {
  irisIsPlaying_302 = true;
  irisSvg_302.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

irisAudio_302.onpause = irisAudio_302.onended = () => {
  irisIsPlaying_302 = false;
  irisSvg_302.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ishibashiAudio_303 = document.getElementById(
  "IshibashiStrongVoice__audio"
);
const ishibashiSvg_303 = document.getElementById("IshibashiStrongVoice__svg");
let ishibashiIsPlaying_303 = false;

function IshibashiStrongVoiceTogglePlay_303() {
  ishibashiIsPlaying_303
    ? ishibashiAudio_303.pause()
    : ishibashiAudio_303.play();
}

ishibashiAudio_303.onplaying = () => {
  ishibashiIsPlaying_303 = true;
  ishibashiSvg_303.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ishibashiAudio_303.onpause = ishibashiAudio_303.onended = () => {
  ishibashiIsPlaying_303 = false;
  ishibashiSvg_303.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const islaAudio_304 = document.getElementById("IslaVoice__audio");
const islaSvg_304 = document.getElementById("IslaVoice__svg");
let islaIsPlaying_304 = false;

function IslaVoiceTogglePlay_304() {
  islaIsPlaying_304 ? islaAudio_304.pause() : islaAudio_304.play();
}

islaAudio_304.onplaying = () => {
  islaIsPlaying_304 = true;
  islaSvg_304.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

islaAudio_304.onpause = islaAudio_304.onended = () => {
  islaIsPlaying_304 = false;
  islaSvg_304.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ivyAudio_305 = document.getElementById("IvyFreeSpirit__audio");
const ivySvg_305 = document.getElementById("IvyFreeSpirit__svg");
let ivyIsPlaying_305 = false;

function IvyFreeSpiritTogglePlay_305() {
  ivyIsPlaying_305 ? ivyAudio_305.pause() : ivyAudio_305.play();
}

ivyAudio_305.onplaying = () => {
  ivyIsPlaying_305 = true;
  ivySvg_305.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ivyAudio_305.onpause = ivyAudio_305.onended = () => {
  ivyIsPlaying_305 = false;
  ivySvg_305.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ivyAllureAudio_306 = document.getElementById("IvyAlluringTone__audio");
const ivyAllureSvg_306 = document.getElementById("IvyAlluringTone__svg");
let ivyAllureIsPlaying_306 = false;

function IvyAlluringToneTogglePlay_306() {
  ivyAllureIsPlaying_306
    ? ivyAllureAudio_306.pause()
    : ivyAllureAudio_306.play();
}

ivyAllureAudio_306.onplaying = () => {
  ivyAllureIsPlaying_306 = true;
  ivyAllureSvg_306.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ivyAllureAudio_306.onpause = ivyAllureAudio_306.onended = () => {
  ivyAllureIsPlaying_306 = false;
  ivyAllureSvg_306.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jbengtAudio_307 = document.getElementById("JBengtNarrator__audio");
const jbengtSvg_307 = document.getElementById("JBengtNarrator__svg");
let jbengtIsPlaying_307 = false;

function JBengtNarratorTogglePlay_307() {
  jbengtIsPlaying_307 ? jbengtAudio_307.pause() : jbengtAudio_307.play();
}

jbengtAudio_307.onplaying = () => {
  jbengtIsPlaying_307 = true;
  jbengtSvg_307.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jbengtAudio_307.onpause = jbengtAudio_307.onended = () => {
  jbengtIsPlaying_307 = false;
  jbengtSvg_307.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jClassicAudio_308 = document.getElementById("JClassicAudiobook__audio");
const jClassicSvg_308 = document.getElementById("JClassicAudiobook__svg");
let jClassicIsPlaying_308 = false;

function JClassicAudiobookTogglePlay_308() {
  jClassicIsPlaying_308 ? jClassicAudio_308.pause() : jClassicAudio_308.play();
}

jClassicAudio_308.onplaying = () => {
  jClassicIsPlaying_308 = true;
  jClassicSvg_308.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jClassicAudio_308.onpause = jClassicAudio_308.onended = () => {
  jClassicIsPlaying_308 = false;
  jClassicSvg_308.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jackBassAudio_309 = document.getElementById("JackBassStoryteller__audio");
const jackBassSvg_309 = document.getElementById("JackBassStoryteller__svg");
let jackBassIsPlaying_309 = false;

function JackBassStorytellerTogglePlay_309() {
  jackBassIsPlaying_309 ? jackBassAudio_309.pause() : jackBassAudio_309.play();
}

jackBassAudio_309.onplaying = () => {
  jackBassIsPlaying_309 = true;
  jackBassSvg_309.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jackBassAudio_309.onpause = jackBassAudio_309.onended = () => {
  jackBassIsPlaying_309 = false;
  jackBassSvg_309.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jackieAudio_310 = document.getElementById("JackieShawFriendly__audio");
const jackieSvg_310 = document.getElementById("JackieShawFriendly__svg");
let jackieIsPlaying_310 = false;

function JackieShawFriendlyTogglePlay_310() {
  jackieIsPlaying_310 ? jackieAudio_310.pause() : jackieAudio_310.play();
}

jackieAudio_310.onplaying = () => {
  jackieIsPlaying_310 = true;
  jackieSvg_310.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jackieAudio_310.onpause = jackieAudio_310.onended = () => {
  jackieIsPlaying_310 = false;
  jackieSvg_310.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jaimeAudio_311 = document.getElementById("JaimeFregosoAnnouncer__audio");
const jaimeSvg_311 = document.getElementById("JaimeFregosoAnnouncer__svg");
let jaimeIsPlaying_311 = false;

function JaimeFregosoAnnouncerTogglePlay_311() {
  jaimeIsPlaying_311 ? jaimeAudio_311.pause() : jaimeAudio_311.play();
}

jaimeAudio_311.onplaying = () => {
  jaimeIsPlaying_311 = true;
  jaimeSvg_311.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jaimeAudio_311.onpause = jaimeAudio_311.onended = () => {
  jaimeIsPlaying_311 = false;
  jaimeSvg_311.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jaimeOnlineAudio_312 = document.getElementById("JaimeOnlineVoice__audio");
const jaimeOnlineSvg_312 = document.getElementById("JaimeOnlineVoice__svg");
let jaimeOnlineIsPlaying_312 = false;

function JaimeOnlineVoiceTogglePlay_312() {
  jaimeOnlineIsPlaying_312
    ? jaimeOnlineAudio_312.pause()
    : jaimeOnlineAudio_312.play();
}

jaimeOnlineAudio_312.onplaying = () => {
  jaimeOnlineIsPlaying_312 = true;
  jaimeOnlineSvg_312.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jaimeOnlineAudio_312.onpause = jaimeOnlineAudio_312.onended = () => {
  jaimeOnlineIsPlaying_312 = false;
  jaimeOnlineSvg_312.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jamahalAudio_313 = document.getElementById("JamahalVoice__audio");
const jamahalSvg_313 = document.getElementById("JamahalVoice__svg");
let jamahalIsPlaying_313 = false;

function JamahalVoiceTogglePlay_313() {
  jamahalIsPlaying_313 ? jamahalAudio_313.pause() : jamahalAudio_313.play();
}

jamahalAudio_313.onplaying = () => {
  jamahalIsPlaying_313 = true;
  jamahalSvg_313.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jamahalAudio_313.onpause = jamahalAudio_313.onended = () => {
  jamahalIsPlaying_313 = false;
  jamahalSvg_313.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jamesAudio_314 = document.getElementById("JamesHuskyNarrator__audio");
const jamesSvg_314 = document.getElementById("JamesHuskyNarrator__svg");
let jamesIsPlaying_314 = false;

function JamesHuskyNarratorTogglePlay_314() {
  jamesIsPlaying_314 ? jamesAudio_314.pause() : jamesAudio_314.play();
}

jamesAudio_314.onplaying = () => {
  jamesIsPlaying_314 = true;
  jamesSvg_314.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jamesAudio_314.onpause = jamesAudio_314.onended = () => {
  jamesIsPlaying_314 = false;
  jamesSvg_314.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jamesNarrativeAudio_315 = document.getElementById(
  "JamesNarrativeStyle__audio"
);
const jamesNarrativeSvg_315 = document.getElementById(
  "JamesNarrativeStyle__svg"
);
let jamesNarrativeIsPlaying_315 = false;

function JamesNarrativeStyleTogglePlay_315() {
  jamesNarrativeIsPlaying_315
    ? jamesNarrativeAudio_315.pause()
    : jamesNarrativeAudio_315.play();
}

jamesNarrativeAudio_315.onplaying = () => {
  jamesNarrativeIsPlaying_315 = true;
  jamesNarrativeSvg_315.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jamesNarrativeAudio_315.onpause = jamesNarrativeAudio_315.onended = () => {
  jamesNarrativeIsPlaying_315 = false;
  jamesNarrativeSvg_315.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jamesGrimAudio_316 = document.getElementById("JamesSeriousGrim__audio");
const jamesGrimSvg_316 = document.getElementById("JamesSeriousGrim__svg");
let jamesGrimIsPlaying_316 = false;

function JamesSeriousGrimTogglePlay_316() {
  jamesGrimIsPlaying_316
    ? jamesGrimAudio_316.pause()
    : jamesGrimAudio_316.play();
}

jamesGrimAudio_316.onplaying = () => {
  jamesGrimIsPlaying_316 = true;
  jamesGrimSvg_316.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jamesGrimAudio_316.onpause = jamesGrimAudio_316.onended = () => {
  jamesGrimIsPlaying_316 = false;
  jamesGrimSvg_316.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jamesDutchAudio_317 = document.getElementById("JamesNativeDutch__audio");
const jamesDutchSvg_317 = document.getElementById("JamesNativeDutch__svg");
let jamesDutchIsPlaying_317 = false;

function JamesNativeDutchTogglePlay_317() {
  jamesDutchIsPlaying_317
    ? jamesDutchAudio_317.pause()
    : jamesDutchAudio_317.play();
}

jamesDutchAudio_317.onplaying = () => {
  jamesDutchIsPlaying_317 = true;
  jamesDutchSvg_317.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jamesDutchAudio_317.onpause = jamesDutchAudio_317.onended = () => {
  jamesDutchIsPlaying_317 = false;
  jamesDutchSvg_317.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jamesGaoAudio_318 = document.getElementById("JamesGaoVoice__audio");
const jamesGaoSvg_318 = document.getElementById("JamesGaoVoice__svg");
let jamesGaoIsPlaying_318 = false;

function JamesGaoVoiceTogglePlay_318() {
  jamesGaoIsPlaying_318 ? jamesGaoAudio_318.pause() : jamesGaoAudio_318.play();
}

jamesGaoAudio_318.onplaying = () => {
  jamesGaoIsPlaying_318 = true;
  jamesGaoSvg_318.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jamesGaoAudio_318.onpause = jamesGaoAudio_318.onended = () => {
  jamesGaoIsPlaying_318 = false;
  jamesGaoSvg_318.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jamesonAudio_319 = document.getElementById(
  "JamesonMeditationNarrator__audio"
);
const jamesonSvg_319 = document.getElementById(
  "JamesonMeditationNarrator__svg"
);
let jamesonIsPlaying_319 = false;

function JamesonMeditationNarratorTogglePlay_319() {
  jamesonIsPlaying_319 ? jamesonAudio_319.pause() : jamesonAudio_319.play();
}

jamesonAudio_319.onplaying = () => {
  jamesonIsPlaying_319 = true;
  jamesonSvg_319.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jamesonAudio_319.onpause = jamesonAudio_319.onended = () => {
  jamesonIsPlaying_319 = false;
  jamesonSvg_319.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const janAudio_320 = document.getElementById("JanGentleVoice__audio");
const janSvg_320 = document.getElementById("JanGentleVoice__svg");
let janIsPlaying_320 = false;

function JanGentleVoiceTogglePlay_320() {
  janIsPlaying_320 ? janAudio_320.pause() : janAudio_320.play();
}

janAudio_320.onplaying = () => {
  janIsPlaying_320 = true;
  janSvg_320.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

janAudio_320.onpause = janAudio_320.onended = () => {
  janIsPlaying_320 = false;
  janSvg_320.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const janComfortAudio_321 = document.getElementById("JanComfortingTone__audio");
const janComfortSvg_321 = document.getElementById("JanComfortingTone__svg");
let janComfortIsPlaying_321 = false;

function JanComfortingToneTogglePlay_321() {
  janComfortIsPlaying_321
    ? janComfortAudio_321.pause()
    : janComfortAudio_321.play();
}

janComfortAudio_321.onplaying = () => {
  janComfortIsPlaying_321 = true;
  janComfortSvg_321.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

janComfortAudio_321.onpause = janComfortAudio_321.onended = () => {
  janComfortIsPlaying_321 = false;
  janComfortSvg_321.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const janeAudio_322 = document.getElementById("JaneAudiobookVoice__audio");
const janeSvg_322 = document.getElementById("JaneAudiobookVoice__svg");
let janeIsPlaying_322 = false;

function JaneAudiobookVoiceTogglePlay_322() {
  janeIsPlaying_322 ? janeAudio_322.pause() : janeAudio_322.play();
}

janeAudio_322.onplaying = () => {
  janeIsPlaying_322 = true;
  janeSvg_322.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

janeAudio_322.onpause = janeAudio_322.onended = () => {
  janeIsPlaying_322 = false;
  janeSvg_322.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const janeDoeAudio_323 = document.getElementById("JaneDoeSoftTone__audio");
const janeDoeSvg_323 = document.getElementById("JaneDoeSoftTone__svg");
let janeDoeIsPlaying_323 = false;

function JaneDoeSoftToneTogglePlay_323() {
  janeDoeIsPlaying_323 ? janeDoeAudio_323.pause() : janeDoeAudio_323.play();
}

janeDoeAudio_323.onplaying = () => {
  janeDoeIsPlaying_323 = true;
  janeDoeSvg_323.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

janeDoeAudio_323.onpause = janeDoeAudio_323.onended = () => {
  janeDoeIsPlaying_323 = false;
  janeDoeSvg_323.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jannAudio_324 = document.getElementById("JannFlemishVoice__audio");
const jannSvg_324 = document.getElementById("JannFlemishVoice__svg");
let jannIsPlaying_324 = false;

function JannFlemishVoiceTogglePlay_324() {
  jannIsPlaying_324 ? jannAudio_324.pause() : jannAudio_324.play();
}

jannAudio_324.onplaying = () => {
  jannIsPlaying_324 = true;
  jannSvg_324.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jannAudio_324.onpause = jannAudio_324.onended = () => {
  jannIsPlaying_324 = false;
  jannSvg_324.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const janviAudio_325 = document.getElementById("JanviExpressiveVoice__audio");
const janviSvg_325 = document.getElementById("JanviExpressiveVoice__svg");
let janviIsPlaying_325 = false;

function JanviExpressiveVoiceTogglePlay_325() {
  janviIsPlaying_325 ? janviAudio_325.pause() : janviAudio_325.play();
}

janviAudio_325.onplaying = () => {
  janviIsPlaying_325 = true;
  janviSvg_325.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

janviAudio_325.onpause = janviAudio_325.onended = () => {
  janviIsPlaying_325 = false;
  janviSvg_325.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jawidAudio_326 = document.getElementById("JawidIqbalProVoice__audio");
const jawidSvg_326 = document.getElementById("JawidIqbalProVoice__svg");
let jawidIsPlaying_326 = false;

function JawidIqbalProVoiceTogglePlay_326() {
  jawidIsPlaying_326 ? jawidAudio_326.pause() : jawidAudio_326.play();
}

jawidAudio_326.onplaying = () => {
  jawidIsPlaying_326 = true;
  jawidSvg_326.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jawidAudio_326.onpause = jawidAudio_326.onended = () => {
  jawidIsPlaying_326 = false;
  jawidSvg_326.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jaxMeridianAudio_327 = document.getElementById("JaxMeridianVoice__audio");
const jaxMeridianSvg_327 = document.getElementById("JaxMeridianVoice__svg");
let jaxMeridianIsPlaying_327 = false;

function JaxMeridianVoiceTogglePlay_327() {
  jaxMeridianIsPlaying_327
    ? jaxMeridianAudio_327.pause()
    : jaxMeridianAudio_327.play();
}

jaxMeridianAudio_327.onplaying = () => {
  jaxMeridianIsPlaying_327 = true;
  jaxMeridianSvg_327.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jaxMeridianAudio_327.onpause = jaxMeridianAudio_327.onended = () => {
  jaxMeridianIsPlaying_327 = false;
  jaxMeridianSvg_327.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jayMancAudio_328 = document.getElementById("JayMancunianVoice__audio");
const jayMancSvg_328 = document.getElementById("JayMancunianVoice__svg");
let jayMancIsPlaying_328 = false;

function JayMancunianVoiceTogglePlay_328() {
  jayMancIsPlaying_328 ? jayMancAudio_328.pause() : jayMancAudio_328.play();
}

jayMancAudio_328.onplaying = () => {
  jayMancIsPlaying_328 = true;
  jayMancSvg_328.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jayMancAudio_328.onpause = jayMancAudio_328.onended = () => {
  jayMancIsPlaying_328 = false;
  jayMancSvg_328.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jaySoftAudio_329 = document.getElementById("JaySoftIntrospective__audio");
const jaySoftSvg_329 = document.getElementById("JaySoftIntrospective__svg");
let jaySoftIsPlaying_329 = false;

function JaySoftIntrospectiveTogglePlay_329() {
  jaySoftIsPlaying_329 ? jaySoftAudio_329.pause() : jaySoftAudio_329.play();
}

jaySoftAudio_329.onplaying = () => {
  jaySoftIsPlaying_329 = true;
  jaySoftSvg_329.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jaySoftAudio_329.onpause = jaySoftAudio_329.onended = () => {
  jaySoftIsPlaying_329 = false;
  jaySoftSvg_329.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jayceAudio_330 = document.getElementById("JayceModernTone__audio");
const jayceSvg_330 = document.getElementById("JayceModernTone__svg");
let jayceIsPlaying_330 = false;

function JayceModernToneTogglePlay_330() {
  jayceIsPlaying_330 ? jayceAudio_330.pause() : jayceAudio_330.play();
}

jayceAudio_330.onplaying = () => {
  jayceIsPlaying_330 = true;
  jayceSvg_330.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jayceAudio_330.onpause = jayceAudio_330.onended = () => {
  jayceIsPlaying_330 = false;
  jayceSvg_330.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jaysoftAudio_331 = document.getElementById("JaysoftGentleTone__audio");
const jaysoftSvg_331 = document.getElementById("JaysoftGentleTone__svg");
let jaysoftIsPlaying_331 = false;

function JaysoftGentleToneTogglePlay_331() {
  jaysoftIsPlaying_331 ? jaysoftAudio_331.pause() : jaysoftAudio_331.play();
}

jaysoftAudio_331.onplaying = () => {
  jaysoftIsPlaying_331 = true;
  jaysoftSvg_331.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jaysoftAudio_331.onpause = jaysoftAudio_331.onended = () => {
  jaysoftIsPlaying_331 = false;
  jaysoftSvg_331.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jeanPetitAudio_332 = document.getElementById("JeanPetitYouthful__audio");
const jeanPetitSvg_332 = document.getElementById("JeanPetitYouthful__svg");
let jeanPetitIsPlaying_332 = false;

function JeanPetitYouthfulTogglePlay_332() {
  jeanPetitIsPlaying_332
    ? jeanPetitAudio_332.pause()
    : jeanPetitAudio_332.play();
}

jeanPetitAudio_332.onplaying = () => {
  jeanPetitIsPlaying_332 = true;
  jeanPetitSvg_332.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jeanPetitAudio_332.onpause = jeanPetitAudio_332.onended = () => {
  jeanPetitIsPlaying_332 = false;
  jeanPetitSvg_332.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jeevanAudio_333 = document.getElementById("JeevanExpressiveVoice__audio");
const jeevanSvg_333 = document.getElementById("JeevanExpressiveVoice__svg");
let jeevanIsPlaying_333 = false;

function JeevanExpressiveVoiceTogglePlay_333() {
  jeevanIsPlaying_333 ? jeevanAudio_333.pause() : jeevanAudio_333.play();
}

jeevanAudio_333.onplaying = () => {
  jeevanIsPlaying_333 = true;
  jeevanSvg_333.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jeevanAudio_333.onpause = jeevanAudio_333.onended = () => {
  jeevanIsPlaying_333 = false;
  jeevanSvg_333.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jeffAudio_334 = document.getElementById("JeffClearVoice__audio");
const jeffSvg_334 = document.getElementById("JeffClearVoice__svg");
let jeffIsPlaying_334 = false;

function JeffClearVoiceTogglePlay_334() {
  jeffIsPlaying_334 ? jeffAudio_334.pause() : jeffAudio_334.play();
}

jeffAudio_334.onplaying = () => {
  jeffIsPlaying_334 = true;
  jeffSvg_334.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jeffAudio_334.onpause = jeffAudio_334.onended = () => {
  jeffIsPlaying_334 = false;
  jeffSvg_334.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jennaAudio_335 = document.getElementById("JennaWarmArticulate__audio");
const jennaSvg_335 = document.getElementById("JennaWarmArticulate__svg");
let jennaIsPlaying_335 = false;

function JennaWarmArticulateTogglePlay_335() {
  jennaIsPlaying_335 ? jennaAudio_335.pause() : jennaAudio_335.play();
}

jennaAudio_335.onplaying = () => {
  jennaIsPlaying_335 = true;
  jennaSvg_335.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jennaAudio_335.onpause = jennaAudio_335.onended = () => {
  jennaIsPlaying_335 = false;
  jennaSvg_335.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jennyAudio_336 = document.getElementById("JennyUpbeatCorporate__audio");
const jennySvg_336 = document.getElementById("JennyUpbeatCorporate__svg");
let jennyIsPlaying_336 = false;

function JennyUpbeatCorporateTogglePlay_336() {
  jennyIsPlaying_336 ? jennyAudio_336.pause() : jennyAudio_336.play();
}

jennyAudio_336.onplaying = () => {
  jennyIsPlaying_336 = true;
  jennySvg_336.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jennyAudio_336.onpause = jennyAudio_336.onended = () => {
  jennyIsPlaying_336 = false;
  jennySvg_336.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jerryAudio_337 = document.getElementById("JerryCorporateNarrator__audio");
const jerrySvg_337 = document.getElementById("JerryCorporateNarrator__svg");
let jerryIsPlaying_337 = false;

function JerryCorporateNarratorTogglePlay_337() {
  jerryIsPlaying_337 ? jerryAudio_337.pause() : jerryAudio_337.play();
}

jerryAudio_337.onplaying = () => {
  jerryIsPlaying_337 = true;
  jerrySvg_337.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jerryAudio_337.onpause = jerryAudio_337.onended = () => {
  jerryIsPlaying_337 = false;
  jerrySvg_337.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jerryCalmAudio_338 = document.getElementById(
  "JerryCalmMeditation__audio"
);
const jerryCalmSvg_338 = document.getElementById("JerryCalmMeditation__svg");
let jerryCalmIsPlaying_338 = false;

function JerryCalmMeditationTogglePlay_338() {
  jerryCalmIsPlaying_338
    ? jerryCalmAudio_338.pause()
    : jerryCalmAudio_338.play();
}

jerryCalmAudio_338.onplaying = () => {
  jerryCalmIsPlaying_338 = true;
  jerryCalmSvg_338.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jerryCalmAudio_338.onpause = jerryCalmAudio_338.onended = () => {
  jerryCalmIsPlaying_338 = false;
  jerryCalmSvg_338.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jerryEventAudio_339 = document.getElementById(
  "JerryEventAnnouncer__audio"
);
const jerryEventSvg_339 = document.getElementById("JerryEventAnnouncer__svg");
let jerryEventIsPlaying_339 = false;

function JerryEventAnnouncerTogglePlay_339() {
  jerryEventIsPlaying_339
    ? jerryEventAudio_339.pause()
    : jerryEventAudio_339.play();
}

jerryEventAudio_339.onplaying = () => {
  jerryEventIsPlaying_339 = true;
  jerryEventSvg_339.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jerryEventAudio_339.onpause = jerryEventAudio_339.onended = () => {
  jerryEventIsPlaying_339 = false;
  jerryEventSvg_339.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jerryBAudio_340 = document.getElementById("JerryBStoryteller__audio");
const jerryBSvg_340 = document.getElementById("JerryBStoryteller__svg");
let jerryBIsPlaying_340 = false;

function JerryBStorytellerTogglePlay_340() {
  jerryBIsPlaying_340 ? jerryBAudio_340.pause() : jerryBAudio_340.play();
}

jerryBAudio_340.onplaying = () => {
  jerryBIsPlaying_340 = true;
  jerryBSvg_340.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jerryBAudio_340.onpause = jerryBAudio_340.onended = () => {
  jerryBIsPlaying_340 = false;
  jerryBSvg_340.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jerryEvilAudio_341 = document.getElementById("JerryBEvilNarrator__audio");
const jerryEvilSvg_341 = document.getElementById("JerryBEvilNarrator__svg");
let jerryEvilIsPlaying_341 = false;

function JerryBEvilNarratorTogglePlay_341() {
  jerryEvilIsPlaying_341
    ? jerryEvilAudio_341.pause()
    : jerryEvilAudio_341.play();
}

jerryEvilAudio_341.onplaying = () => {
  jerryEvilIsPlaying_341 = true;
  jerryEvilSvg_341.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jerryEvilAudio_341.onpause = jerryEvilAudio_341.onended = () => {
  jerryEvilIsPlaying_341 = false;
  jerryEvilSvg_341.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jerryConversationalAudio_342 = document.getElementById(
  "JerryBConversational__audio"
);
const jerryConversationalSvg_342 = document.getElementById(
  "JerryBConversational__svg"
);
let jerryConversationalIsPlaying_342 = false;

function JerryBConversationalTogglePlay_342() {
  jerryConversationalIsPlaying_342
    ? jerryConversationalAudio_342.pause()
    : jerryConversationalAudio_342.play();
}

jerryConversationalAudio_342.onplaying = () => {
  jerryConversationalIsPlaying_342 = true;
  jerryConversationalSvg_342.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jerryConversationalAudio_342.onpause = jerryConversationalAudio_342.onended =
  () => {
    jerryConversationalIsPlaying_342 = false;
    jerryConversationalSvg_342.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const jerryPromoAudio_343 = document.getElementById("JerryBPromoEnergy__audio");
const jerryPromoSvg_343 = document.getElementById("JerryBPromoEnergy__svg");
let jerryPromoIsPlaying_343 = false;

function JerryBPromoEnergyTogglePlay_343() {
  jerryPromoIsPlaying_343
    ? jerryPromoAudio_343.pause()
    : jerryPromoAudio_343.play();
}

jerryPromoAudio_343.onplaying = () => {
  jerryPromoIsPlaying_343 = true;
  jerryPromoSvg_343.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jerryPromoAudio_343.onpause = jerryPromoAudio_343.onended = () => {
  jerryPromoIsPlaying_343 = false;
  jerryPromoSvg_343.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jerryBeharryAudio_344 = document.getElementById(
  "JerryBeharryConversational__audio"
);
const jerryBeharrySvg_344 = document.getElementById(
  "JerryBeharryConversational__svg"
);
let jerryBeharryIsPlaying_344 = false;

function JerryBeharryConversationalTogglePlay_344() {
  jerryBeharryIsPlaying_344
    ? jerryBeharryAudio_344.pause()
    : jerryBeharryAudio_344.play();
}

jerryBeharryAudio_344.onplaying = () => {
  jerryBeharryIsPlaying_344 = true;
  jerryBeharrySvg_344.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jerryBeharryAudio_344.onpause = jerryBeharryAudio_344.onended = () => {
  jerryBeharryIsPlaying_344 = false;
  jerryBeharrySvg_344.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jerryDefaultAudio_345 = document.getElementById(
  "JerryDefaultProfessional__audio"
);
const jerryDefaultSvg_345 = document.getElementById(
  "JerryDefaultProfessional__svg"
);
let jerryDefaultIsPlaying_345 = false;

function JerryDefaultProfessionalTogglePlay_345() {
  jerryDefaultIsPlaying_345
    ? jerryDefaultAudio_345.pause()
    : jerryDefaultAudio_345.play();
}

jerryDefaultAudio_345.onplaying = () => {
  jerryDefaultIsPlaying_345 = true;
  jerryDefaultSvg_345.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jerryDefaultAudio_345.onpause = jerryDefaultAudio_345.onended = () => {
  jerryDefaultIsPlaying_345 = false;
  jerryDefaultSvg_345.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jessicaAudio_346 = document.getElementById(
  "JessicaCharacterAnimation__audio"
);
const jessicaSvg_346 = document.getElementById(
  "JessicaCharacterAnimation__svg"
);
let jessicaIsPlaying_346 = false;

function JessicaCharacterAnimationTogglePlay_346() {
  jessicaIsPlaying_346 ? jessicaAudio_346.pause() : jessicaAudio_346.play();
}

jessicaAudio_346.onplaying = () => {
  jessicaIsPlaying_346 = true;
  jessicaSvg_346.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jessicaAudio_346.onpause = jessicaAudio_346.onended = () => {
  jessicaIsPlaying_346 = false;
  jessicaSvg_346.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

//const jessicaConvAudio_347 = document.getElementById(
//  "JessicaConversationalCharm__audio"
//);
//const jessicaConvSvg_347 = document.getElementById(
//  "JessicaConversationalCharm__svg"
//);
//let jessicaConvIsPlaying_347 = false;
//
//function JessicaConversationalCharmTogglePlay_347() {
//  jessicaConvIsPlaying_347
//    ? jessicaConvAudio_347.pause()
//    : jessicaConvAudio_347.play();
//}
//
//jessicaConvAudio_347.onplaying = () => {
//  jessicaConvIsPlaying_347 = true;
//  jessicaConvSvg_347.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
//         viewBox="0 0 24 24" stroke-width="1.5"
//         stroke="currentColor">
//      <path stroke-linecap="round" stroke-linejoin="round"
//           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
//    </svg>`;
//};
//
//jessicaConvAudio_347.onpause = jessicaConvAudio_347.onended = () => {
//  jessicaConvIsPlaying_347 = false;
//  jessicaConvSvg_347.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
//         viewBox="0 0 24 24" stroke-width="1.5"
//         stroke="#fff">
//      <path stroke-linecap="round" stroke-linejoin="round"
//        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
//           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
//           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
//    </svg>`;
//};
//
const jessyAudio_348 = document.getElementById("JessyBrightVoice__audio");
const jessySvg_348 = document.getElementById("JessyBrightVoice__svg");
let jessyIsPlaying_348 = false;

function JessyBrightVoiceTogglePlay_348() {
  jessyIsPlaying_348 ? jessyAudio_348.pause() : jessyAudio_348.play();
}

jessyAudio_348.onplaying = () => {
  jessyIsPlaying_348 = true;
  jessySvg_348.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jessyAudio_348.onpause = jessyAudio_348.onended = () => {
  jessyIsPlaying_348 = false;
  jessySvg_348.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jhennyAudio_349 = document.getElementById("JhennySmoothNarrator__audio");
const jhennySvg_349 = document.getElementById("JhennySmoothNarrator__svg");
let jhennyIsPlaying_349 = false;

function JhennySmoothNarratorTogglePlay_349() {
  jhennyIsPlaying_349 ? jhennyAudio_349.pause() : jhennyAudio_349.play();
}

jhennyAudio_349.onplaying = () => {
  jhennyIsPlaying_349 = true;
  jhennySvg_349.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jhennyAudio_349.onpause = jhennyAudio_349.onended = () => {
  jhennyIsPlaying_349 = false;
  jhennySvg_349.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jhennyAffirmAudio_350 = document.getElementById(
  "JhennyMeditationAffirmations__audio"
);
const jhennyAffirmSvg_350 = document.getElementById(
  "JhennyMeditationAffirmations__svg"
);
let jhennyAffirmIsPlaying_350 = false;

function JhennyMeditationAffirmationsTogglePlay_350() {
  jhennyAffirmIsPlaying_350
    ? jhennyAffirmAudio_350.pause()
    : jhennyAffirmAudio_350.play();
}

jhennyAffirmAudio_350.onplaying = () => {
  jhennyAffirmIsPlaying_350 = true;
  jhennyAffirmSvg_350.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jhennyAffirmAudio_350.onpause = jhennyAffirmAudio_350.onended = () => {
  jhennyAffirmIsPlaying_350 = false;
  jhennyAffirmSvg_350.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jhennyAntiqueAudio_351 = document.getElementById(
  "JhennyAntiqueWhisper__audio"
);
const jhennyAntiqueSvg_351 = document.getElementById(
  "JhennyAntiqueWhisper__svg"
);
let jhennyAntiqueIsPlaying_351 = false;

function JhennyAntiqueWhisperTogglePlay_351() {
  jhennyAntiqueIsPlaying_351
    ? jhennyAntiqueAudio_351.pause()
    : jhennyAntiqueAudio_351.play();
}

jhennyAntiqueAudio_351.onplaying = () => {
  jhennyAntiqueIsPlaying_351 = true;
  jhennyAntiqueSvg_351.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jhennyAntiqueAudio_351.onpause = jhennyAntiqueAudio_351.onended = () => {
  jhennyAntiqueIsPlaying_351 = false;
  jhennyAntiqueSvg_351.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const joeInglewoodAudio_352 = document.getElementById(
  "JoeInglewoodVoice__audio"
);
const joeInglewoodSvg_352 = document.getElementById("JoeInglewoodVoice__svg");
let joeInglewoodIsPlaying_352 = false;

function JoeInglewoodVoiceTogglePlay_352() {
  joeInglewoodIsPlaying_352
    ? joeInglewoodAudio_352.pause()
    : joeInglewoodAudio_352.play();
}

joeInglewoodAudio_352.onplaying = () => {
  joeInglewoodIsPlaying_352 = true;
  joeInglewoodSvg_352.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

joeInglewoodAudio_352.onpause = joeInglewoodAudio_352.onended = () => {
  joeInglewoodIsPlaying_352 = false;
  joeInglewoodSvg_352.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const joelPoeticAudio_353 = document.getElementById("JoelPoeticReciter__audio");
const joelPoeticSvg_353 = document.getElementById("JoelPoeticReciter__svg");
let joelPoeticIsPlaying_353 = false;

function JoelPoeticReciterTogglePlay_353() {
  joelPoeticIsPlaying_353
    ? joelPoeticAudio_353.pause()
    : joelPoeticAudio_353.play();
}

joelPoeticAudio_353.onplaying = () => {
  joelPoeticIsPlaying_353 = true;
  joelPoeticSvg_353.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

joelPoeticAudio_353.onpause = joelPoeticAudio_353.onended = () => {
  joelPoeticIsPlaying_353 = false;
  joelPoeticSvg_353.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const joeyNewsAudio_354 = document.getElementById("JoeyUpbeatNewsHost__audio");
const joeyNewsSvg_354 = document.getElementById("JoeyUpbeatNewsHost__svg");
let joeyNewsIsPlaying_354 = false;

function JoeyUpbeatNewsHostTogglePlay_354() {
  joeyNewsIsPlaying_354 ? joeyNewsAudio_354.pause() : joeyNewsAudio_354.play();
}

joeyNewsAudio_354.onplaying = () => {
  joeyNewsIsPlaying_354 = true;
  joeyNewsSvg_354.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

joeyNewsAudio_354.onpause = joeyNewsAudio_354.onended = () => {
  joeyNewsIsPlaying_354 = false;
  joeyNewsSvg_354.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const johnDoeAudio_355 = document.getElementById("JohnDoeDeepNarrator__audio");
const johnDoeSvg_355 = document.getElementById("JohnDoeDeepNarrator__svg");
let johnDoeIsPlaying_355 = false;

function JohnDoeDeepNarratorTogglePlay_355() {
  johnDoeIsPlaying_355 ? johnDoeAudio_355.pause() : johnDoeAudio_355.play();
}

johnDoeAudio_355.onplaying = () => {
  johnDoeIsPlaying_355 = true;
  johnDoeSvg_355.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

johnDoeAudio_355.onpause = johnDoeAudio_355.onended = () => {
  johnDoeIsPlaying_355 = false;
  johnDoeSvg_355.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const johnDoeStandardAudio_356 = document.getElementById(
  "JohnDoeStandardVoice__audio"
);
const johnDoeStandardSvg_356 = document.getElementById(
  "JohnDoeStandardVoice__svg"
);
let johnDoeStandardIsPlaying_356 = false;

function JohnDoeStandardVoiceTogglePlay_356() {
  johnDoeStandardIsPlaying_356
    ? johnDoeStandardAudio_356.pause()
    : johnDoeStandardAudio_356.play();
}

johnDoeStandardAudio_356.onplaying = () => {
  johnDoeStandardIsPlaying_356 = true;
  johnDoeStandardSvg_356.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

johnDoeStandardAudio_356.onpause = johnDoeStandardAudio_356.onended = () => {
  johnDoeStandardIsPlaying_356 = false;
  johnDoeStandardSvg_356.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const johnDoeGentleAudio_357 = document.getElementById(
  "JohnDoeGentleTone__audio"
);
const johnDoeGentleSvg_357 = document.getElementById("JohnDoeGentleTone__svg");
let johnDoeGentleIsPlaying_357 = false;

function JohnDoeGentleToneTogglePlay_357() {
  johnDoeGentleIsPlaying_357
    ? johnDoeGentleAudio_357.pause()
    : johnDoeGentleAudio_357.play();
}

johnDoeGentleAudio_357.onplaying = () => {
  johnDoeGentleIsPlaying_357 = true;
  johnDoeGentleSvg_357.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

johnDoeGentleAudio_357.onpause = johnDoeGentleAudio_357.onended = () => {
  johnDoeGentleIsPlaying_357 = false;
  johnDoeGentleSvg_357.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const johnShawAudio_358 = document.getElementById(
  "JohnShawCustomerCare__audio"
);
const johnShawSvg_358 = document.getElementById("JohnShawCustomerCare__svg");
let johnShawIsPlaying_358 = false;

function JohnShawCustomerCareTogglePlay_358() {
  johnShawIsPlaying_358 ? johnShawAudio_358.pause() : johnShawAudio_358.play();
}

johnShawAudio_358.onplaying = () => {
  johnShawIsPlaying_358 = true;
  johnShawSvg_358.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

johnShawAudio_358.onpause = johnShawAudio_358.onended = () => {
  johnShawIsPlaying_358 = false;
  johnShawSvg_358.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const johnnyBoyAudio_359 = document.getElementById(
  "JohnnyBoyActionVoice__audio"
);
const johnnyBoySvg_359 = document.getElementById("JohnnyBoyActionVoice__svg");
let johnnyBoyIsPlaying_359 = false;

function JohnnyBoyActionVoiceTogglePlay_359() {
  johnnyBoyIsPlaying_359
    ? johnnyBoyAudio_359.pause()
    : johnnyBoyAudio_359.play();
}

johnnyBoyAudio_359.onplaying = () => {
  johnnyBoyIsPlaying_359 = true;
  johnnyBoySvg_359.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

johnnyBoyAudio_359.onpause = johnnyBoyAudio_359.onended = () => {
  johnnyBoyIsPlaying_359 = false;
  johnnyBoySvg_359.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const johnnyKidAudio_360 = document.getElementById(
  "JohnnyKidSeriousTone__audio"
);
const johnnyKidSvg_360 = document.getElementById("JohnnyKidSeriousTone__svg");
let johnnyKidIsPlaying_360 = false;

function JohnnyKidSeriousToneTogglePlay_360() {
  johnnyKidIsPlaying_360
    ? johnnyKidAudio_360.pause()
    : johnnyKidAudio_360.play();
}

johnnyKidAudio_360.onplaying = () => {
  johnnyKidIsPlaying_360 = true;
  johnnyKidSvg_360.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

johnnyKidAudio_360.onpause = johnnyKidAudio_360.onended = () => {
  johnnyKidIsPlaying_360 = false;
  johnnyKidSvg_360.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jonasAudio_361 = document.getElementById("JonasSwedishCalmVoice__audio");
const jonasSvg_361 = document.getElementById("JonasSwedishCalmVoice__svg");
let jonasIsPlaying_361 = false;

function JonasSwedishCalmVoiceTogglePlay_361() {
  jonasIsPlaying_361 ? jonasAudio_361.pause() : jonasAudio_361.play();
}

jonasAudio_361.onplaying = () => {
  jonasIsPlaying_361 = true;
  jonasSvg_361.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jonasAudio_361.onpause = jonasAudio_361.onended = () => {
  jonasIsPlaying_361 = false;
  jonasSvg_361.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const joseBordaAudio_362 = document.getElementById("JoseBordaDeepVoice__audio");
const joseBordaSvg_362 = document.getElementById("JoseBordaDeepVoice__svg");
let joseBordaIsPlaying_362 = false;

function JoseBordaDeepVoiceTogglePlay_362() {
  joseBordaIsPlaying_362
    ? joseBordaAudio_362.pause()
    : joseBordaAudio_362.play();
}

joseBordaAudio_362.onplaying = () => {
  joseBordaIsPlaying_362 = true;
  joseBordaSvg_362.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

joseBordaAudio_362.onpause = joseBordaAudio_362.onended = () => {
  joseBordaIsPlaying_362 = false;
  joseBordaSvg_362.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const joseBordaExpAudio_363 = document.getElementById(
  "JoseBordaExpressive__audio"
);
const joseBordaExpSvg_363 = document.getElementById("JoseBordaExpressive__svg");
let joseBordaExpIsPlaying_363 = false;

function JoseBordaExpressiveTogglePlay_363() {
  joseBordaExpIsPlaying_363
    ? joseBordaExpAudio_363.pause()
    : joseBordaExpAudio_363.play();
}

joseBordaExpAudio_363.onplaying = () => {
  joseBordaExpIsPlaying_363 = true;
  joseBordaExpSvg_363.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

joseBordaExpAudio_363.onpause = joseBordaExpAudio_363.onended = () => {
  joseBordaExpIsPlaying_363 = false;
  joseBordaExpSvg_363.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const joshTAudio_364 = document.getElementById("JoshTClarityVoice__audio");
const joshTSvg_364 = document.getElementById("JoshTClarityVoice__svg");
let joshTIsPlaying_364 = false;

function JoshTClarityVoiceTogglePlay_364() {
  joshTIsPlaying_364 ? joshTAudio_364.pause() : joshTAudio_364.play();
}

joshTAudio_364.onplaying = () => {
  joshTIsPlaying_364 = true;
  joshTSvg_364.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

joshTAudio_364.onpause = joshTAudio_364.onended = () => {
  joshTIsPlaying_364 = false;
  joshTSvg_364.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const juanCarlosAudio_365 = document.getElementById(
  "JuanCarlosNarrativeWarmth__audio"
);
const juanCarlosSvg_365 = document.getElementById(
  "JuanCarlosNarrativeWarmth__svg"
);
let juanCarlosIsPlaying_365 = false;

function JuanCarlosNarrativeWarmthTogglePlay_365() {
  juanCarlosIsPlaying_365
    ? juanCarlosAudio_365.pause()
    : juanCarlosAudio_365.play();
}

juanCarlosAudio_365.onplaying = () => {
  juanCarlosIsPlaying_365 = true;
  juanCarlosSvg_365.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

juanCarlosAudio_365.onpause = juanCarlosAudio_365.onended = () => {
  juanCarlosIsPlaying_365 = false;
  juanCarlosSvg_365.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const juanManuelAudio_366 = document.getElementById(
  "JuanManuelNarrator__audio"
);
const juanManuelSvg_366 = document.getElementById("JuanManuelNarrator__svg");
let juanManuelIsPlaying_366 = false;

function JuanManuelNarratorTogglePlay_366() {
  juanManuelIsPlaying_366
    ? juanManuelAudio_366.pause()
    : juanManuelAudio_366.play();
}

juanManuelAudio_366.onplaying = () => {
  juanManuelIsPlaying_366 = true;
  juanManuelSvg_366.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

juanManuelAudio_366.onpause = juanManuelAudio_366.onended = () => {
  juanManuelIsPlaying_366 = false;
  juanManuelSvg_366.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const julianClassicAudio_367 = document.getElementById(
  "JulianBritishClassic__audio"
);
const julianClassicSvg_367 = document.getElementById(
  "JulianBritishClassic__svg"
);
let julianClassicIsPlaying_367 = false;

function JulianBritishClassicTogglePlay_367() {
  julianClassicIsPlaying_367
    ? julianClassicAudio_367.pause()
    : julianClassicAudio_367.play();
}

julianClassicAudio_367.onplaying = () => {
  julianClassicIsPlaying_367 = true;
  julianClassicSvg_367.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

julianClassicAudio_367.onpause = julianClassicAudio_367.onended = () => {
  julianClassicIsPlaying_367 = false;
  julianClassicSvg_367.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const juniperAudio_368 = document.getElementById(
  "JuniperPlayfulNarrator__audio"
);
const juniperSvg_368 = document.getElementById("JuniperPlayfulNarrator__svg");
let juniperIsPlaying_368 = false;

function JuniperPlayfulNarratorTogglePlay_368() {
  juniperIsPlaying_368 ? juniperAudio_368.pause() : juniperAudio_368.play();
}

juniperAudio_368.onplaying = () => {
  juniperIsPlaying_368 = true;
  juniperSvg_368.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

juniperAudio_368.onpause = juniperAudio_368.onended = () => {
  juniperIsPlaying_368 = false;
  juniperSvg_368.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jurekAudio_370 = document.getElementById("JurekMelodicNarrator__audio");
const jurekSvg_370 = document.getElementById("JurekMelodicNarrator__svg");
let jurekIsPlaying_370 = false;

function JurekMelodicNarratorTogglePlay_370() {
  jurekIsPlaying_370 ? jurekAudio_370.pause() : jurekAudio_370.play();
}

jurekAudio_370.onplaying = () => {
  jurekIsPlaying_370 = true;
  jurekSvg_370.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jurekAudio_370.onpause = jurekAudio_370.onended = () => {
  jurekIsPlaying_370 = false;
  jurekSvg_370.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const jusufAudio_371 = document.getElementById("JusufBalkanNarrator__audio");
const jusufSvg_371 = document.getElementById("JusufBalkanNarrator__svg");
let jusufIsPlaying_371 = false;

function JusufBalkanNarratorTogglePlay_371() {
  jusufIsPlaying_371 ? jusufAudio_371.pause() : jusufAudio_371.play();
}

jusufAudio_371.onplaying = () => {
  jusufIsPlaying_371 = true;
  jusufSvg_371.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

jusufAudio_371.onpause = jusufAudio_371.onended = () => {
  jusufIsPlaying_371 = false;
  jusufSvg_371.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kabayanAudio_372 = document.getElementById(
  "KabayanNewscasterVoice__audio"
);
const kabayanSvg_372 = document.getElementById("KabayanNewscasterVoice__svg");
let kabayanIsPlaying_372 = false;

function KabayanNewscasterVoiceTogglePlay_372() {
  kabayanIsPlaying_372 ? kabayanAudio_372.pause() : kabayanAudio_372.play();
}

kabayanAudio_372.onplaying = () => {
  kabayanIsPlaying_372 = true;
  kabayanSvg_372.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kabayanAudio_372.onpause = kabayanAudio_372.onended = () => {
  kabayanIsPlaying_372 = false;
  kabayanSvg_372.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kadeAudio_373 = document.getElementById("KadeMurdockVoice__audio");
const kadeSvg_373 = document.getElementById("KadeMurdockVoice__svg");
let kadeIsPlaying_373 = false;

function KadeMurdockVoiceTogglePlay_373() {
  kadeIsPlaying_373 ? kadeAudio_373.pause() : kadeAudio_373.play();
}

kadeAudio_373.onplaying = () => {
  kadeIsPlaying_373 = true;
  kadeSvg_373.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kadeAudio_373.onpause = kadeAudio_373.onended = () => {
  kadeIsPlaying_373 = false;
  kadeSvg_373.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kaiAudio_374 = document.getElementById("KaiModernNarrator__audio");
const kaiSvg_374 = document.getElementById("KaiModernNarrator__svg");
let kaiIsPlaying_374 = false;

function KaiModernNarratorTogglePlay_374() {
  kaiIsPlaying_374 ? kaiAudio_374.pause() : kaiAudio_374.play();
}

kaiAudio_374.onplaying = () => {
  kaiIsPlaying_374 = true;
  kaiSvg_374.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kaiAudio_374.onpause = kaiAudio_374.onended = () => {
  kaiIsPlaying_374 = false;
  kaiSvg_374.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kallixisAudio_375 = document.getElementById(
  "KallixisMonsterDepth__audio"
);
const kallixisSvg_375 = document.getElementById("KallixisMonsterDepth__svg");
let kallixisIsPlaying_375 = false;

function KallixisMonsterDepthTogglePlay_375() {
  kallixisIsPlaying_375 ? kallixisAudio_375.pause() : kallixisAudio_375.play();
}

kallixisAudio_375.onplaying = () => {
  kallixisIsPlaying_375 = true;
  kallixisSvg_375.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kallixisAudio_375.onpause = kallixisAudio_375.onended = () => {
  kallixisIsPlaying_375 = false;
  kallixisSvg_375.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kanikaAudio_376 = document.getElementById("KanikaHindiRelatable__audio");
const kanikaSvg_376 = document.getElementById("KanikaHindiRelatable__svg");
let kanikaIsPlaying_376 = false;

function KanikaHindiRelatableTogglePlay_376() {
  kanikaIsPlaying_376 ? kanikaAudio_376.pause() : kanikaAudio_376.play();
}

kanikaAudio_376.onplaying = () => {
  kanikaIsPlaying_376 = true;
  kanikaSvg_376.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kanikaAudio_376.onpause = kanikaAudio_376.onended = () => {
  kanikaIsPlaying_376 = false;
  kanikaSvg_376.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kanikaCozyAudio_377 = document.getElementById(
  "KanikaCozyStoryteller__audio"
);
const kanikaCozySvg_377 = document.getElementById("KanikaCozyStoryteller__svg");
let kanikaCozyIsPlaying_377 = false;

function KanikaCozyStorytellerTogglePlay_377() {
  kanikaCozyIsPlaying_377
    ? kanikaCozyAudio_377.pause()
    : kanikaCozyAudio_377.play();
}

kanikaCozyAudio_377.onplaying = () => {
  kanikaCozyIsPlaying_377 = true;
  kanikaCozySvg_377.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kanikaCozyAudio_377.onpause = kanikaCozyAudio_377.onended = () => {
  kanikaCozyIsPlaying_377 = false;
  kanikaCozySvg_377.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const karanAudio_378 = document.getElementById("KaranBoldNarrator__audio");
const karanSvg_378 = document.getElementById("KaranBoldNarrator__svg");
let karanIsPlaying_378 = false;

function KaranBoldNarratorTogglePlay_378() {
  karanIsPlaying_378 ? karanAudio_378.pause() : karanAudio_378.play();
}

karanAudio_378.onplaying = () => {
  karanIsPlaying_378 = true;
  karanSvg_378.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

karanAudio_378.onpause = karanAudio_378.onended = () => {
  karanIsPlaying_378 = false;
  karanSvg_378.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const karlAudio_379 = document.getElementById("KarlProfessionalCalm__audio");
const karlSvg_379 = document.getElementById("KarlProfessionalCalm__svg");
let karlIsPlaying_379 = false;

function KarlProfessionalCalmTogglePlay_379() {
  karlIsPlaying_379 ? karlAudio_379.pause() : karlAudio_379.play();
}

karlAudio_379.onplaying = () => {
  karlIsPlaying_379 = true;
  karlSvg_379.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

karlAudio_379.onpause = karlAudio_379.onended = () => {
  karlIsPlaying_379 = false;
  karlSvg_379.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const karlAudio_380 = document.getElementById("KarlReliableNarrator__audio");
const karlSvg_380 = document.getElementById("KarlReliableNarrator__svg");
let karlIsPlaying_380 = false;

function KarlReliableNarratorTogglePlay_380() {
  karlIsPlaying_380 ? karlAudio_380.pause() : karlAudio_380.play();
}

karlAudio_380.onplaying = () => {
  karlIsPlaying_380 = true;
  karlSvg_380.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

karlAudio_380.onpause = karlAudio_380.onended = () => {
  karlIsPlaying_380 = false;
  karlSvg_380.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kassandraAudio_381 = document.getElementById(
  "KassandraOracleVoice__audio"
);
const kassandraSvg_381 = document.getElementById("KassandraOracleVoice__svg");
let kassandraIsPlaying_381 = false;

function KassandraOracleVoiceTogglePlay_381() {
  kassandraIsPlaying_381
    ? kassandraAudio_381.pause()
    : kassandraAudio_381.play();
}

kassandraAudio_381.onplaying = () => {
  kassandraIsPlaying_381 = true;
  kassandraSvg_381.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kassandraAudio_381.onpause = kassandraAudio_381.onended = () => {
  kassandraIsPlaying_381 = false;
  kassandraSvg_381.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const katieAudio_382 = document.getElementById("KatieCallSupportVoice__audio");
const katieSvg_382 = document.getElementById("KatieCallSupportVoice__svg");
let katieIsPlaying_382 = false;

function KatieCallSupportVoiceTogglePlay_382() {
  katieIsPlaying_382 ? katieAudio_382.pause() : katieAudio_382.play();
}

katieAudio_382.onplaying = () => {
  katieIsPlaying_382 = true;
  katieSvg_382.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

katieAudio_382.onpause = katieAudio_382.onended = () => {
  katieIsPlaying_382 = false;
  katieSvg_382.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kaylaAudio_383 = document.getElementById("KaylaUrbanCasual__audio");
const kaylaSvg_383 = document.getElementById("KaylaUrbanCasual__svg");
let kaylaIsPlaying_383 = false;

function KaylaUrbanCasualTogglePlay_383() {
  kaylaIsPlaying_383 ? kaylaAudio_383.pause() : kaylaAudio_383.play();
}

kaylaAudio_383.onplaying = () => {
  kaylaIsPlaying_383 = true;
  kaylaSvg_383.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kaylaAudio_383.onpause = kaylaAudio_383.onended = () => {
  kaylaIsPlaying_383 = false;
  kaylaSvg_383.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kishanAudio_384 = document.getElementById("KishanMatureNarrator__audio");
const kishanSvg_384 = document.getElementById("KishanMatureNarrator__svg");
let kishanIsPlaying_384 = false;

function KishanMatureNarratorTogglePlay_384() {
  kishanIsPlaying_384 ? kishanAudio_384.pause() : kishanAudio_384.play();
}

kishanAudio_384.onplaying = () => {
  kishanIsPlaying_384 = true;
  kishanSvg_384.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kishanAudio_384.onpause = kishanAudio_384.onended = () => {
  kishanIsPlaying_384 = false;
  kishanSvg_384.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const knoxAudio_385 = document.getElementById("KnoxDarkVoice__audio");
const knoxSvg_385 = document.getElementById("KnoxDarkVoice__svg");
let knoxIsPlaying_385 = false;

function KnoxDarkVoiceTogglePlay_385() {
  knoxIsPlaying_385 ? knoxAudio_385.pause() : knoxAudio_385.play();
}

knoxAudio_385.onplaying = () => {
  knoxIsPlaying_385 = true;
  knoxSvg_385.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

knoxAudio_385.onpause = knoxAudio_385.onended = () => {
  knoxIsPlaying_385 = false;
  knoxSvg_385.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kokoAudio_386 = document.getElementById("KokoTeenDramaVoice__audio");
const kokoSvg_386 = document.getElementById("KokoTeenDramaVoice__svg");
let kokoIsPlaying_386 = false;

function KokoTeenDramaVoiceTogglePlay_386() {
  kokoIsPlaying_386 ? kokoAudio_386.pause() : kokoAudio_386.play();
}

kokoAudio_386.onplaying = () => {
  kokoIsPlaying_386 = true;
  kokoSvg_386.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kokoAudio_386.onpause = kokoAudio_386.onended = () => {
  kokoIsPlaying_386 = false;
  kokoSvg_386.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kaimilAudio_387 = document.getElementById(
  "KaimilConversationalTone__audio"
);
const kaimilSvg_387 = document.getElementById("KaimilConversationalTone__svg");
let kaimilIsPlaying_387 = false;

function KaimilConversationalToneTogglePlay_387() {
  kaimilIsPlaying_387 ? kaimilAudio_387.pause() : kaimilAudio_387.play();
}

kaimilAudio_387.onplaying = () => {
  kaimilIsPlaying_387 = true;
  kaimilSvg_387.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kaimilAudio_387.onpause = kaimilAudio_387.onended = () => {
  kaimilIsPlaying_387 = false;
  kaimilSvg_387.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const krishnaAudio_388 = document.getElementById(
  "KrishnaEnergeticHindi__audio"
);
const krishnaSvg_388 = document.getElementById("KrishnaEnergeticHindi__svg");
let krishnaIsPlaying_388 = false;

function KrishnaEnergeticHindiTogglePlay_388() {
  krishnaIsPlaying_388 ? krishnaAudio_388.pause() : krishnaAudio_388.play();
}

krishnaAudio_388.onplaying = () => {
  krishnaIsPlaying_388 = true;
  krishnaSvg_388.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

krishnaAudio_388.onpause = krishnaAudio_388.onended = () => {
  krishnaIsPlaying_388 = false;
  krishnaSvg_388.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kuyaChrisAudio_389 = document.getElementById(
  "KuyaChrisVoiceCoach__audio"
);
const kuyaChrisSvg_389 = document.getElementById("KuyaChrisVoiceCoach__svg");
let kuyaChrisIsPlaying_389 = false;

function KuyaChrisVoiceCoachTogglePlay_389() {
  kuyaChrisIsPlaying_389
    ? kuyaChrisAudio_389.pause()
    : kuyaChrisAudio_389.play();
}

kuyaChrisAudio_389.onplaying = () => {
  kuyaChrisIsPlaying_389 = true;
  kuyaChrisSvg_389.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kuyaChrisAudio_389.onpause = kuyaChrisAudio_389.onended = () => {
  kuyaChrisIsPlaying_389 = false;
  kuyaChrisSvg_389.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kuyaJerryAudio_390 = document.getElementById("KuyaJerryTriviaDJ__audio");
const kuyaJerrySvg_390 = document.getElementById("KuyaJerryTriviaDJ__svg");
let kuyaJerryIsPlaying_390 = false;

function KuyaJerryTriviaDJTogglePlay_390() {
  kuyaJerryIsPlaying_390
    ? kuyaJerryAudio_390.pause()
    : kuyaJerryAudio_390.play();
}

kuyaJerryAudio_390.onplaying = () => {
  kuyaJerryIsPlaying_390 = true;
  kuyaJerrySvg_390.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kuyaJerryAudio_390.onpause = kuyaJerryAudio_390.onended = () => {
  kuyaJerryIsPlaying_390 = false;
  kuyaJerrySvg_390.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kuyaJerryStudentAudio_391 = document.getElementById(
  "KuyaJerryStudentNarrator__audio"
);
const kuyaJerryStudentSvg_391 = document.getElementById(
  "KuyaJerryStudentNarrator__svg"
);
let kuyaJerryStudentIsPlaying_391 = false;

function KuyaJerryStudentNarratorTogglePlay_391() {
  kuyaJerryStudentIsPlaying_391
    ? kuyaJerryStudentAudio_391.pause()
    : kuyaJerryStudentAudio_391.play();
}

kuyaJerryStudentAudio_391.onplaying = () => {
  kuyaJerryStudentIsPlaying_391 = true;
  kuyaJerryStudentSvg_391.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kuyaJerryStudentAudio_391.onpause = kuyaJerryStudentAudio_391.onended = () => {
  kuyaJerryStudentIsPlaying_391 = false;
  kuyaJerryStudentSvg_391.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kuyaMannyAudio_392 = document.getElementById("KuyaMannyNarrator__audio");
const kuyaMannySvg_392 = document.getElementById("KuyaMannyNarrator__svg");
let kuyaMannyIsPlaying_392 = false;

function KuyaMannyNarratorTogglePlay_392() {
  kuyaMannyIsPlaying_392
    ? kuyaMannyAudio_392.pause()
    : kuyaMannyAudio_392.play();
}

kuyaMannyAudio_392.onplaying = () => {
  kuyaMannyIsPlaying_392 = true;
  kuyaMannySvg_392.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kuyaMannyAudio_392.onpause = kuyaMannyAudio_392.onended = () => {
  kuyaMannyIsPlaying_392 = false;
  kuyaMannySvg_392.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kuyaPedroAudio_393 = document.getElementById(
  "KuyaPedroHealingVoice__audio"
);
const kuyaPedroSvg_393 = document.getElementById("KuyaPedroHealingVoice__svg");
let kuyaPedroIsPlaying_393 = false;

function KuyaPedroHealingVoiceTogglePlay_393() {
  kuyaPedroIsPlaying_393
    ? kuyaPedroAudio_393.pause()
    : kuyaPedroAudio_393.play();
}

kuyaPedroAudio_393.onplaying = () => {
  kuyaPedroIsPlaying_393 = true;
  kuyaPedroSvg_393.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kuyaPedroAudio_393.onpause = kuyaPedroAudio_393.onended = () => {
  kuyaPedroIsPlaying_393 = false;
  kuyaPedroSvg_393.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kuyaTagalogAudio_394 = document.getElementById(
  "KuyaTagalogDocumentary__audio"
);
const kuyaTagalogSvg_394 = document.getElementById(
  "KuyaTagalogDocumentary__svg"
);
let kuyaTagalogIsPlaying_394 = false;

function KuyaTagalogDocumentaryTogglePlay_394() {
  kuyaTagalogIsPlaying_394
    ? kuyaTagalogAudio_394.pause()
    : kuyaTagalogAudio_394.play();
}

kuyaTagalogAudio_394.onplaying = () => {
  kuyaTagalogIsPlaying_394 = true;
  kuyaTagalogSvg_394.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kuyaTagalogAudio_394.onpause = kuyaTagalogAudio_394.onended = () => {
  kuyaTagalogIsPlaying_394 = false;
  kuyaTagalogSvg_394.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kwSmithAudio_395 = document.getElementById("KWSmithMellowBass__audio");
const kwSmithSvg_395 = document.getElementById("KWSmithMellowBass__svg");
let kwSmithIsPlaying_395 = false;

function KWSmithMellowBassTogglePlay_395() {
  kwSmithIsPlaying_395 ? kwSmithAudio_395.pause() : kwSmithAudio_395.play();
}

kwSmithAudio_395.onplaying = () => {
  kwSmithIsPlaying_395 = true;
  kwSmithSvg_395.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kwSmithAudio_395.onpause = kwSmithAudio_395.onended = () => {
  kwSmithIsPlaying_395 = false;
  kwSmithSvg_395.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const kyleeAudio_396 = document.getElementById("KyleeModernVoice__audio");
const kyleeSvg_396 = document.getElementById("KyleeModernVoice__svg");
let kyleeIsPlaying_396 = false;

function KyleeModernVoiceTogglePlay_396() {
  kyleeIsPlaying_396 ? kyleeAudio_396.pause() : kyleeAudio_396.play();
}

kyleeAudio_396.onplaying = () => {
  kyleeIsPlaying_396 = true;
  kyleeSvg_396.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

kyleeAudio_396.onpause = kyleeAudio_396.onended = () => {
  kyleeIsPlaying_396 = false;
  kyleeSvg_396.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const labhaoiseAudio_397 = document.getElementById(
  "LabhaoiseIrishNarrator__audio"
);
const labhaoiseSvg_397 = document.getElementById("LabhaoiseIrishNarrator__svg");
let labhaoiseIsPlaying_397 = false;

function LabhaoiseIrishNarratorTogglePlay_397() {
  labhaoiseIsPlaying_397
    ? labhaoiseAudio_397.pause()
    : labhaoiseAudio_397.play();
}

labhaoiseAudio_397.onplaying = () => {
  labhaoiseIsPlaying_397 = true;
  labhaoiseSvg_397.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

labhaoiseAudio_397.onpause = labhaoiseAudio_397.onended = () => {
  labhaoiseIsPlaying_397 = false;
  labhaoiseSvg_397.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lakshAudio_398 = document.getElementById("LakshSoftEmotion__audio");
const lakshSvg_398 = document.getElementById("LakshSoftEmotion__svg");
let lakshIsPlaying_398 = false;

function LakshSoftEmotionTogglePlay_398() {
  lakshIsPlaying_398 ? lakshAudio_398.pause() : lakshAudio_398.play();
}

lakshAudio_398.onplaying = () => {
  lakshIsPlaying_398 = true;
  lakshSvg_398.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lakshAudio_398.onpause = lakshAudio_398.onended = () => {
  lakshIsPlaying_398 = false;
  lakshSvg_398.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lanaAudio_399 = document.getElementById("LanaMeditationVoice__audio");
const lanaSvg_399 = document.getElementById("LanaMeditationVoice__svg");
let lanaIsPlaying_399 = false;

function LanaMeditationVoiceTogglePlay_399() {
  lanaIsPlaying_399 ? lanaAudio_399.pause() : lanaAudio_399.play();
}

lanaAudio_399.onplaying = () => {
  lanaIsPlaying_399 = true;
  lanaSvg_399.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lanaAudio_399.onpause = lanaAudio_399.onended = () => {
  lanaIsPlaying_399 = false;
  lanaSvg_399.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const larisaAudio_400 = document.getElementById("LarisaTheatricalVoice__audio");
const larisaSvg_400 = document.getElementById("LarisaTheatricalVoice__svg");
let larisaIsPlaying_400 = false;

function LarisaTheatricalVoiceTogglePlay_400() {
  larisaIsPlaying_400 ? larisaAudio_400.pause() : larisaAudio_400.play();
}

larisaAudio_400.onplaying = () => {
  larisaIsPlaying_400 = true;
  larisaSvg_400.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

larisaAudio_400.onpause = larisaAudio_400.onended = () => {
  larisaIsPlaying_400 = false;
  larisaSvg_400.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lavenderAudio_401 = document.getElementById(
  "LavenderEducatorTone__audio"
);
const lavenderSvg_401 = document.getElementById("LavenderEducatorTone__svg");
let lavenderIsPlaying_401 = false;

function LavenderEducatorToneTogglePlay_401() {
  lavenderIsPlaying_401 ? lavenderAudio_401.pause() : lavenderAudio_401.play();
}

lavenderAudio_401.onplaying = () => {
  lavenderIsPlaying_401 = true;
  lavenderSvg_401.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lavenderAudio_401.onpause = lavenderAudio_401.onended = () => {
  lavenderIsPlaying_401 = false;
  lavenderSvg_401.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lavishAudio_402 = document.getElementById("LavishBedtimeNarrator__audio");
const lavishSvg_402 = document.getElementById("LavishBedtimeNarrator__svg");
let lavishIsPlaying_402 = false;

function LavishBedtimeNarratorTogglePlay_402() {
  lavishIsPlaying_402 ? lavishAudio_402.pause() : lavishAudio_402.play();
}

lavishAudio_402.onplaying = () => {
  lavishIsPlaying_402 = true;
  lavishSvg_402.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lavishAudio_402.onpause = lavishAudio_402.onended = () => {
  lavishIsPlaying_402 = false;
  lavishSvg_402.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const laxAudio_403 = document.getElementById("LaxChillNarrator__audio");
const laxSvg_403 = document.getElementById("LaxChillNarrator__svg");
let laxIsPlaying_403 = false;

function LaxChillNarratorTogglePlay_403() {
  laxIsPlaying_403 ? laxAudio_403.pause() : laxAudio_403.play();
}

laxAudio_403.onplaying = () => {
  laxIsPlaying_403 = true;
  laxSvg_403.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

laxAudio_403.onpause = laxAudio_403.onended = () => {
  laxIsPlaying_403 = false;
  laxSvg_403.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leaAudio_404 = document.getElementById("LeaExplainerVoice__audio");
const leaSvg_404 = document.getElementById("LeaExplainerVoice__svg");
let leaIsPlaying_404 = false;

function LeaExplainerVoiceTogglePlay_404() {
  leaIsPlaying_404 ? leaAudio_404.pause() : leaAudio_404.play();
}

leaAudio_404.onplaying = () => {
  leaIsPlaying_404 = true;
  leaSvg_404.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leaAudio_404.onpause = leaAudio_404.onended = () => {
  leaIsPlaying_404 = false;
  leaSvg_404.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leaWarmAudio_405 = document.getElementById("LeaWarmExplainer__audio");
const leaWarmSvg_405 = document.getElementById("LeaWarmExplainer__svg");
let leaWarmIsPlaying_405 = false;

function LeaWarmExplainerTogglePlay_405() {
  leaWarmIsPlaying_405 ? leaWarmAudio_405.pause() : leaWarmAudio_405.play();
}

leaWarmAudio_405.onplaying = () => {
  leaWarmIsPlaying_405 = true;
  leaWarmSvg_405.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leaWarmAudio_405.onpause = leaWarmAudio_405.onended = () => {
  leaWarmIsPlaying_405 = false;
  leaWarmSvg_405.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leeAudio_406 = document.getElementById("LeeAussieNarrator__audio");
const leeSvg_406 = document.getElementById("LeeAussieNarrator__svg");
let leeIsPlaying_406 = false;

function LeeAussieNarratorTogglePlay_406() {
  leeIsPlaying_406 ? leeAudio_406.pause() : leeAudio_406.play();
}

leeAudio_406.onplaying = () => {
  leeIsPlaying_406 = true;
  leeSvg_406.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leeAudio_406.onpause = leeAudio_406.onended = () => {
  leeIsPlaying_406 = false;
  leeSvg_406.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leoAudio_407 = document.getElementById("LeoEnergeticHindi__audio");
const leoSvg_407 = document.getElementById("LeoEnergeticHindi__svg");
let leoIsPlaying_407 = false;

function LeoEnergeticHindiTogglePlay_407() {
  leoIsPlaying_407 ? leoAudio_407.pause() : leoAudio_407.play();
}

leoAudio_407.onplaying = () => {
  leoIsPlaying_407 = true;
  leoSvg_407.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leoAudio_407.onpause = leoAudio_407.onended = () => {
  leoIsPlaying_407 = false;
  leoSvg_407.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leoIndianAudio_408 = document.getElementById(
  "LeoIndianEnergyVoice__audio"
);
const leoIndianSvg_408 = document.getElementById("LeoIndianEnergyVoice__svg");
let leoIndianIsPlaying_408 = false;

function LeoIndianEnergyVoiceTogglePlay_408() {
  leoIndianIsPlaying_408
    ? leoIndianAudio_408.pause()
    : leoIndianAudio_408.play();
}

leoIndianAudio_408.onplaying = () => {
  leoIndianIsPlaying_408 = true;
  leoIndianSvg_408.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leoIndianAudio_408.onpause = leoIndianAudio_408.onended = () => {
  leoIndianIsPlaying_408 = false;
  leoIndianSvg_408.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leoQuebecAudio_409 = document.getElementById("LeoQuebecFrench__audio");
const leoQuebecSvg_409 = document.getElementById("LeoQuebecFrench__svg");
let leoQuebecIsPlaying_409 = false;

function LeoQuebecFrenchTogglePlay_409() {
  leoQuebecIsPlaying_409
    ? leoQuebecAudio_409.pause()
    : leoQuebecAudio_409.play();
}

leoQuebecAudio_409.onplaying = () => {
  leoQuebecIsPlaying_409 = true;
  leoQuebecSvg_409.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leoQuebecAudio_409.onpause = leoQuebecAudio_409.onended = () => {
  leoQuebecIsPlaying_409 = false;
  leoQuebecSvg_409.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leoKidAudio_410 = document.getElementById(
  "LeoKidSpanishCharacter__audio"
);
const leoKidSvg_410 = document.getElementById("LeoKidSpanishCharacter__svg");
let leoKidIsPlaying_410 = false;

function LeoKidSpanishCharacterTogglePlay_410() {
  leoKidIsPlaying_410 ? leoKidAudio_410.pause() : leoKidAudio_410.play();
}

leoKidAudio_410.onplaying = () => {
  leoKidIsPlaying_410 = true;
  leoKidSvg_410.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leoKidAudio_410.onpause = leoKidAudio_410.onended = () => {
  leoKidIsPlaying_410 = false;
  leoKidSvg_410.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leonAudio_411 = document.getElementById("LeonFantasyNarrator__audio");
const leonSvg_411 = document.getElementById("LeonFantasyNarrator__svg");
let leonIsPlaying_411 = false;

function LeonFantasyNarratorTogglePlay_411() {
  leonIsPlaying_411 ? leonAudio_411.pause() : leonAudio_411.play();
}

leonAudio_411.onplaying = () => {
  leonIsPlaying_411 = true;
  leonSvg_411.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leonAudio_411.onpause = leonAudio_411.onended = () => {
  leonIsPlaying_411 = false;
  leonSvg_411.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leoniAudio_412 = document.getElementById("LeoniNarrativeElegance__audio");
const leoniSvg_412 = document.getElementById("LeoniNarrativeElegance__svg");
let leoniIsPlaying_412 = false;

function LeoniNarrativeEleganceTogglePlay_412() {
  leoniIsPlaying_412 ? leoniAudio_412.pause() : leoniAudio_412.play();
}

leoniAudio_412.onplaying = () => {
  leoniIsPlaying_412 = true;
  leoniSvg_412.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leoniAudio_412.onpause = leoniAudio_412.onended = () => {
  leoniIsPlaying_412 = false;
  leoniSvg_412.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const leonieAudio_413 = document.getElementById("LeonieGracefulTone__audio");
const leonieSvg_413 = document.getElementById("LeonieGracefulTone__svg");
let leonieIsPlaying_413 = false;

function LeonieGracefulToneTogglePlay_413() {
  leonieIsPlaying_413 ? leonieAudio_413.pause() : leonieAudio_413.play();
}

leonieAudio_413.onplaying = () => {
  leonieIsPlaying_413 = true;
  leonieSvg_413.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

leonieAudio_413.onpause = leonieAudio_413.onended = () => {
  leonieIsPlaying_413 = false;
  leonieSvg_413.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const libertyXAudio_414 = document.getElementById("LibertyXPersona__audio");
const libertyXSvg_414 = document.getElementById("LibertyXPersona__svg");
let libertyXIsPlaying_414 = false;

function LibertyXPersonaTogglePlay_414() {
  libertyXIsPlaying_414 ? libertyXAudio_414.pause() : libertyXAudio_414.play();
}

libertyXAudio_414.onplaying = () => {
  libertyXIsPlaying_414 = true;
  libertyXSvg_414.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

libertyXAudio_414.onpause = libertyXAudio_414.onended = () => {
  libertyXIsPlaying_414 = false;
  libertyXSvg_414.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lilithAudio_415 = document.getElementById("LilithDarkQueen__audio");
const lilithSvg_415 = document.getElementById("LilithDarkQueen__svg");
let lilithIsPlaying_415 = false;

function LilithDarkQueenTogglePlay_415() {
  lilithIsPlaying_415 ? lilithAudio_415.pause() : lilithAudio_415.play();
}

lilithAudio_415.onplaying = () => {
  lilithIsPlaying_415 = true;
  lilithSvg_415.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lilithAudio_415.onpause = lilithAudio_415.onended = () => {
  lilithIsPlaying_415 = false;
  lilithSvg_415.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lindaFioreAudio_416 = document.getElementById("LindaFioreVoice__audio");
const lindaFioreSvg_416 = document.getElementById("LindaFioreVoice__svg");
let lindaFioreIsPlaying_416 = false;

function LindaFioreVoiceTogglePlay_416() {
  lindaFioreIsPlaying_416
    ? lindaFioreAudio_416.pause()
    : lindaFioreAudio_416.play();
}

lindaFioreAudio_416.onplaying = () => {
  lindaFioreIsPlaying_416 = true;
  lindaFioreSvg_416.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lindaFioreAudio_416.onpause = lindaFioreAudio_416.onended = () => {
  lindaFioreIsPlaying_416 = false;
  lindaFioreSvg_416.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const livelyAmyAudio_417 = document.getElementById("LivelyAmySpark__audio");
const livelyAmySvg_417 = document.getElementById("LivelyAmySpark__svg");
let livelyAmyIsPlaying_417 = false;

function LivelyAmySparkTogglePlay_417() {
  livelyAmyIsPlaying_417
    ? livelyAmyAudio_417.pause()
    : livelyAmyAudio_417.play();
}

livelyAmyAudio_417.onplaying = () => {
  livelyAmyIsPlaying_417 = true;
  livelyAmySvg_417.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

livelyAmyAudio_417.onpause = livelyAmyAudio_417.onended = () => {
  livelyAmyIsPlaying_417 = false;
  livelyAmySvg_417.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lizyAudio_418 = document.getElementById("LizyChicNarrator__audio");
const lizySvg_418 = document.getElementById("LizyChicNarrator__svg");
let lizyIsPlaying_418 = false;

function LizyChicNarratorTogglePlay_418() {
  lizyIsPlaying_418 ? lizyAudio_418.pause() : lizyAudio_418.play();
}

lizyAudio_418.onplaying = () => {
  lizyIsPlaying_418 = true;
  lizySvg_418.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lizyAudio_418.onpause = lizyAudio_418.onended = () => {
  lizyIsPlaying_418 = false;
  lizySvg_418.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const llorandoAudio_419 = document.getElementById("LlorandoDramaVoice__audio");
const llorandoSvg_419 = document.getElementById("LlorandoDramaVoice__svg");
let llorandoIsPlaying_419 = false;

function LlorandoDramaVoiceTogglePlay_419() {
  llorandoIsPlaying_419 ? llorandoAudio_419.pause() : llorandoAudio_419.play();
}

llorandoAudio_419.onplaying = () => {
  llorandoIsPlaying_419 = true;
  llorandoSvg_419.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

llorandoAudio_419.onpause = llorandoAudio_419.onended = () => {
  llorandoIsPlaying_419 = false;
  llorandoSvg_419.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const locucaoAudio_420 = document.getElementById("LocucaoAdVoice__audio");
const locucaoSvg_420 = document.getElementById("LocucaoAdVoice__svg");
let locucaoIsPlaying_420 = false;

function LocucaoAdVoiceTogglePlay_420() {
  locucaoIsPlaying_420 ? locucaoAudio_420.pause() : locucaoAudio_420.play();
}

locucaoAudio_420.onplaying = () => {
  locucaoIsPlaying_420 = true;
  locucaoSvg_420.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

locucaoAudio_420.onpause = locucaoAudio_420.onended = () => {
  locucaoIsPlaying_420 = false;
  locucaoSvg_420.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const louisaAudio_421 = document.getElementById(
  "LouisaProfessionalTone__audio"
);
const louisaSvg_421 = document.getElementById("LouisaProfessionalTone__svg");
let louisaIsPlaying_421 = false;

function LouisaProfessionalToneTogglePlay_421() {
  louisaIsPlaying_421 ? louisaAudio_421.pause() : louisaAudio_421.play();
}

louisaAudio_421.onplaying = () => {
  louisaIsPlaying_421 = true;
  louisaSvg_421.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

louisaAudio_421.onpause = louisaAudio_421.onended = () => {
  louisaIsPlaying_421 = false;
  louisaSvg_421.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lucaBrasiAudio_422 = document.getElementById(
  "LucaBrasiGentleVoice__audio"
);
const lucaBrasiSvg_422 = document.getElementById("LucaBrasiGentleVoice__svg");
let lucaBrasiIsPlaying_422 = false;

function LucaBrasiGentleVoiceTogglePlay_422() {
  lucaBrasiIsPlaying_422
    ? lucaBrasiAudio_422.pause()
    : lucaBrasiAudio_422.play();
}

lucaBrasiAudio_422.onplaying = () => {
  lucaBrasiIsPlaying_422 = true;
  lucaBrasiSvg_422.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lucaBrasiAudio_422.onpause = lucaBrasiAudio_422.onended = () => {
  lucaBrasiIsPlaying_422 = false;
  lucaBrasiSvg_422.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lucaIntimateAudio_423 = document.getElementById(
  "LucaBrasiIntimateTone__audio"
);
const lucaIntimateSvg_423 = document.getElementById(
  "LucaBrasiIntimateTone__svg"
);
let lucaIntimateIsPlaying_423 = false;

function LucaBrasiIntimateToneTogglePlay_423() {
  lucaIntimateIsPlaying_423
    ? lucaIntimateAudio_423.pause()
    : lucaIntimateAudio_423.play();
}

lucaIntimateAudio_423.onplaying = () => {
  lucaIntimateIsPlaying_423 = true;
  lucaIntimateSvg_423.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lucaIntimateAudio_423.onpause = lucaIntimateAudio_423.onended = () => {
  lucaIntimateIsPlaying_423 = false;
  lucaIntimateSvg_423.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lucaProfondoAudio_424 = document.getElementById(
  "LucaBrasiDeepResonance__audio"
);
const lucaProfondoSvg_424 = document.getElementById(
  "LucaBrasiDeepResonance__svg"
);
let lucaProfondoIsPlaying_424 = false;

function LucaBrasiDeepResonanceTogglePlay_424() {
  lucaProfondoIsPlaying_424
    ? lucaProfondoAudio_424.pause()
    : lucaProfondoAudio_424.play();
}

lucaProfondoAudio_424.onplaying = () => {
  lucaProfondoIsPlaying_424 = true;
  lucaProfondoSvg_424.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lucaProfondoAudio_424.onpause = lucaProfondoAudio_424.onended = () => {
  lucaProfondoIsPlaying_424 = false;
  lucaProfondoSvg_424.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lucanAudio_425 = document.getElementById("LucanHeroicVoice__audio");
const lucanSvg_425 = document.getElementById("LucanHeroicVoice__svg");
let lucanIsPlaying_425 = false;

function LucanHeroicVoiceTogglePlay_425() {
  lucanIsPlaying_425 ? lucanAudio_425.pause() : lucanAudio_425.play();
}

lucanAudio_425.onplaying = () => {
  lucanIsPlaying_425 = true;
  lucanSvg_425.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lucanAudio_425.onpause = lucanAudio_425.onended = () => {
  lucanIsPlaying_425 = false;
  lucanSvg_425.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lucyFennekAudio_426 = document.getElementById(
  "LucyFennekCalmNarrator__audio"
);
const lucyFennekSvg_426 = document.getElementById(
  "LucyFennekCalmNarrator__svg"
);
let lucyFennekIsPlaying_426 = false;

function LucyFennekCalmNarratorTogglePlay_426() {
  lucyFennekIsPlaying_426
    ? lucyFennekAudio_426.pause()
    : lucyFennekAudio_426.play();
}

lucyFennekAudio_426.onplaying = () => {
  lucyFennekIsPlaying_426 = true;
  lucyFennekSvg_426.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lucyFennekAudio_426.onpause = lucyFennekAudio_426.onended = () => {
  lucyFennekIsPlaying_426 = false;
  lucyFennekSvg_426.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lucyFictionAudio_427 = document.getElementById(
  "LucyFennekFictionNarrator__audio"
);
const lucyFictionSvg_427 = document.getElementById(
  "LucyFennekFictionNarrator__svg"
);
let lucyFictionIsPlaying_427 = false;

function LucyFennekFictionNarratorTogglePlay_427() {
  lucyFictionIsPlaying_427
    ? lucyFictionAudio_427.pause()
    : lucyFictionAudio_427.play();
}

lucyFictionAudio_427.onplaying = () => {
  lucyFictionIsPlaying_427 = true;
  lucyFictionSvg_427.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lucyFictionAudio_427.onpause = lucyFictionAudio_427.onended = () => {
  lucyFictionIsPlaying_427 = false;
  lucyFictionSvg_427.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const luminaAudio_428 = document.getElementById("LuminaNaturalClarity__audio");
const luminaSvg_428 = document.getElementById("LuminaNaturalClarity__svg");
let luminaIsPlaying_428 = false;

function LuminaNaturalClarityTogglePlay_428() {
  luminaIsPlaying_428 ? luminaAudio_428.pause() : luminaAudio_428.play();
}

luminaAudio_428.onplaying = () => {
  luminaIsPlaying_428 = true;
  luminaSvg_428.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

luminaAudio_428.onpause = luminaAudio_428.onended = () => {
  luminaIsPlaying_428 = false;
  luminaSvg_428.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lunaAudio_429 = document.getElementById("LunaMysticWhisper__audio");
const lunaSvg_429 = document.getElementById("LunaMysticWhisper__svg");
let lunaIsPlaying_429 = false;

function LunaMysticWhisperTogglePlay_429() {
  lunaIsPlaying_429 ? lunaAudio_429.pause() : lunaAudio_429.play();
}

lunaAudio_429.onplaying = () => {
  lunaIsPlaying_429 = true;
  lunaSvg_429.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lunaAudio_429.onpause = lunaAudio_429.onended = () => {
  lunaIsPlaying_429 = false;
  lunaSvg_429.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lutzAudio_430 = document.getElementById("LutzGigglyLaugh__audio");
const lutzSvg_430 = document.getElementById("LutzGigglyLaugh__svg");
let lutzIsPlaying_430 = false;

function LutzGigglyLaughTogglePlay_430() {
  lutzIsPlaying_430 ? lutzAudio_430.pause() : lutzAudio_430.play();
}

lutzAudio_430.onplaying = () => {
  lutzIsPlaying_430 = true;
  lutzSvg_430.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lutzAudio_430.onpause = lutzAudio_430.onended = () => {
  lutzIsPlaying_430 = false;
  lutzSvg_430.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const lylaAudio_431 = document.getElementById("LylaVictorianElegance__audio");
const lylaSvg_431 = document.getElementById("LylaVictorianElegance__svg");
let lylaIsPlaying_431 = false;

function LylaVictorianEleganceTogglePlay_431() {
  lylaIsPlaying_431 ? lylaAudio_431.pause() : lylaAudio_431.play();
}

lylaAudio_431.onplaying = () => {
  lylaIsPlaying_431 = true;
  lylaSvg_431.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

lylaAudio_431.onpause = lylaAudio_431.onended = () => {
  lylaIsPlaying_431 = false;
  lylaSvg_431.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const maciekAudio_432 = document.getElementById("MaciekFriendlyGuide__audio");
const maciekSvg_432 = document.getElementById("MaciekFriendlyGuide__svg");
let maciekIsPlaying_432 = false;

function MaciekFriendlyGuideTogglePlay_432() {
  maciekIsPlaying_432 ? maciekAudio_432.pause() : maciekAudio_432.play();
}

maciekAudio_432.onplaying = () => {
  maciekIsPlaying_432 = true;
  maciekSvg_432.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

maciekAudio_432.onpause = maciekAudio_432.onended = () => {
  maciekIsPlaying_432 = false;
  maciekSvg_432.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mademoiselleAudio_433 = document.getElementById(
  "MademoiselleFrenchGuide__audio"
);
const mademoiselleSvg_433 = document.getElementById(
  "MademoiselleFrenchGuide__svg"
);
let mademoiselleIsPlaying_433 = false;

function MademoiselleFrenchGuideTogglePlay_433() {
  mademoiselleIsPlaying_433
    ? mademoiselleAudio_433.pause()
    : mademoiselleAudio_433.play();
}

mademoiselleAudio_433.onplaying = () => {
  mademoiselleIsPlaying_433 = true;
  mademoiselleSvg_433.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mademoiselleAudio_433.onpause = mademoiselleAudio_433.onended = () => {
  mademoiselleIsPlaying_433 = false;
  mademoiselleSvg_433.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mademoiselleAudio_434 = document.getElementById(
  "MademoiselleFrenchAudiotel__audio"
);
const mademoiselleSvg_434 = document.getElementById(
  "MademoiselleFrenchAudiotel__svg"
);
let mademoiselleIsPlaying_434 = false;

function MademoiselleFrenchAudiotelTogglePlay_434() {
  mademoiselleIsPlaying_434
    ? mademoiselleAudio_434.pause()
    : mademoiselleAudio_434.play();
}

mademoiselleAudio_434.onplaying = () => {
  mademoiselleIsPlaying_434 = true;
  mademoiselleSvg_434.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mademoiselleAudio_434.onpause = mademoiselleAudio_434.onended = () => {
  mademoiselleIsPlaying_434 = false;
  mademoiselleSvg_434.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mademoiselleConvAudio_435 = document.getElementById(
  "MademoiselleFrenchConversational__audio"
);
const mademoiselleConvSvg_435 = document.getElementById(
  "MademoiselleFrenchConversational__svg"
);
let mademoiselleConvIsPlaying_435 = false;

function MademoiselleFrenchConversationalTogglePlay_435() {
  mademoiselleConvIsPlaying_435
    ? mademoiselleConvAudio_435.pause()
    : mademoiselleConvAudio_435.play();
}

mademoiselleConvAudio_435.onplaying = () => {
  mademoiselleConvIsPlaying_435 = true;
  mademoiselleConvSvg_435.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mademoiselleConvAudio_435.onpause = mademoiselleConvAudio_435.onended = () => {
  mademoiselleConvIsPlaying_435 = false;
  mademoiselleConvSvg_435.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mademoiselleInstAudio_436 = document.getElementById(
  "MademoiselleFrenchInstitutional__audio"
);
const mademoiselleInstSvg_436 = document.getElementById(
  "MademoiselleFrenchInstitutional__svg"
);
let mademoiselleInstIsPlaying_436 = false;

function MademoiselleFrenchInstitutionalTogglePlay_436() {
  mademoiselleInstIsPlaying_436
    ? mademoiselleInstAudio_436.pause()
    : mademoiselleInstAudio_436.play();
}

mademoiselleInstAudio_436.onplaying = () => {
  mademoiselleInstIsPlaying_436 = true;
  mademoiselleInstSvg_436.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mademoiselleInstAudio_436.onpause = mademoiselleInstAudio_436.onended = () => {
  mademoiselleInstIsPlaying_436 = false;
  mademoiselleInstSvg_436.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mademoiselleELearningAudio_437 = document.getElementById(
  "MademoiselleFrenchELearning__audio"
);
const mademoiselleELearningSvg_437 = document.getElementById(
  "MademoiselleFrenchELearning__svg"
);
let mademoiselleELearningIsPlaying_437 = false;

function MademoiselleFrenchELearningTogglePlay_437() {
  mademoiselleELearningIsPlaying_437
    ? mademoiselleELearningAudio_437.pause()
    : mademoiselleELearningAudio_437.play();
}

mademoiselleELearningAudio_437.onplaying = () => {
  mademoiselleELearningIsPlaying_437 = true;
  mademoiselleELearningSvg_437.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mademoiselleELearningAudio_437.onpause =
  mademoiselleELearningAudio_437.onended = () => {
    mademoiselleELearningIsPlaying_437 = false;
    mademoiselleELearningSvg_437.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const madsriAudio_438 = document.getElementById("MadsriFriendlyTamil__audio");
const madsriSvg_438 = document.getElementById("MadsriFriendlyTamil__svg");
let madsriIsPlaying_438 = false;

function MadsriFriendlyTamilTogglePlay_438() {
  madsriIsPlaying_438 ? madsriAudio_438.pause() : madsriAudio_438.play();
}

madsriAudio_438.onplaying = () => {
  madsriIsPlaying_438 = true;
  madsriSvg_438.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

madsriAudio_438.onpause = madsriAudio_438.onended = () => {
  madsriIsPlaying_438 = false;
  madsriSvg_438.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const magdalenaAudio_439 = document.getElementById(
  "MagdalenaPolishWarmth__audio"
);
const magdalenaSvg_439 = document.getElementById("MagdalenaPolishWarmth__svg");
let magdalenaIsPlaying_439 = false;

function MagdalenaPolishWarmthTogglePlay_439() {
  magdalenaIsPlaying_439
    ? magdalenaAudio_439.pause()
    : magdalenaAudio_439.play();
}

magdalenaAudio_439.onplaying = () => {
  magdalenaIsPlaying_439 = true;
  magdalenaSvg_439.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

magdalenaAudio_439.onpause = magdalenaAudio_439.onended = () => {
  magdalenaIsPlaying_439 = false;
  magdalenaSvg_439.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const hungarianAudio_440 = document.getElementById(
  "HungarianGentleVoice__audio"
);
const hungarianSvg_440 = document.getElementById("HungarianGentleVoice__svg");
let hungarianIsPlaying_440 = false;

function HungarianGentleVoiceTogglePlay_440() {
  hungarianIsPlaying_440
    ? hungarianAudio_440.pause()
    : hungarianAudio_440.play();
}

hungarianAudio_440.onplaying = () => {
  hungarianIsPlaying_440 = true;
  hungarianSvg_440.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

hungarianAudio_440.onpause = hungarianAudio_440.onended = () => {
  hungarianIsPlaying_440 = false;
  hungarianSvg_440.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mahidevranAudio_441 = document.getElementById(
  "MahidevranDynamicNarrator__audio"
);
const mahidevranSvg_441 = document.getElementById(
  "MahidevranDynamicNarrator__svg"
);
let mahidevranIsPlaying_441 = false;

function MahidevranDynamicNarratorTogglePlay_441() {
  mahidevranIsPlaying_441
    ? mahidevranAudio_441.pause()
    : mahidevranAudio_441.play();
}

mahidevranAudio_441.onplaying = () => {
  mahidevranIsPlaying_441 = true;
  mahidevranSvg_441.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mahidevranAudio_441.onpause = mahidevranAudio_441.onended = () => {
  mahidevranIsPlaying_441 = false;
  mahidevranSvg_441.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const maicolangelAudio_442 = document.getElementById(
  "MaicolangelExpressiveVoice__audio"
);
const maicolangelSvg_442 = document.getElementById(
  "MaicolangelExpressiveVoice__svg"
);
let maicolangelIsPlaying_442 = false;

function MaicolangelExpressiveVoiceTogglePlay_442() {
  maicolangelIsPlaying_442
    ? maicolangelAudio_442.pause()
    : maicolangelAudio_442.play();
}

maicolangelAudio_442.onplaying = () => {
  maicolangelIsPlaying_442 = true;
  maicolangelSvg_442.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

maicolangelAudio_442.onpause = maicolangelAudio_442.onended = () => {
  maicolangelIsPlaying_442 = false;
  maicolangelSvg_442.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const makitoAudio_443 = document.getElementById("MakitoPlayfulTagalog__audio");
const makitoSvg_443 = document.getElementById("MakitoPlayfulTagalog__svg");
let makitoIsPlaying_443 = false;

function MakitoPlayfulTagalogTogglePlay_443() {
  makitoIsPlaying_443 ? makitoAudio_443.pause() : makitoAudio_443.play();
}

makitoAudio_443.onplaying = () => {
  makitoIsPlaying_443 = true;
  makitoSvg_443.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

makitoAudio_443.onpause = makitoAudio_443.onended = () => {
  makitoIsPlaying_443 = false;
  makitoSvg_443.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const malenaAudio_444 = document.getElementById("MalenaTangoNarrator__audio");
const malenaSvg_444 = document.getElementById("MalenaTangoNarrator__svg");
let malenaIsPlaying_444 = false;

function MalenaTangoNarratorTogglePlay_444() {
  malenaIsPlaying_444 ? malenaAudio_444.pause() : malenaAudio_444.play();
}

malenaAudio_444.onplaying = () => {
  malenaIsPlaying_444 = true;
  malenaSvg_444.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

malenaAudio_444.onpause = malenaAudio_444.onended = () => {
  malenaIsPlaying_444 = false;
  malenaSvg_444.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const manavAudio_445 = document.getElementById(
  "ManavConversationalTone__audio"
);
const manavSvg_445 = document.getElementById("ManavConversationalTone__svg");
let manavIsPlaying_445 = false;

function ManavConversationalToneTogglePlay_445() {
  manavIsPlaying_445 ? manavAudio_445.pause() : manavAudio_445.play();
}

manavAudio_445.onplaying = () => {
  manavIsPlaying_445 = true;
  manavSvg_445.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

manavAudio_445.onpause = manavAudio_445.onended = () => {
  manavIsPlaying_445 = false;
  manavSvg_445.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const marcAureleAudio_446 = document.getElementById(
  "MarcAureleStoicNarrator__audio"
);
const marcAureleSvg_446 = document.getElementById(
  "MarcAureleStoicNarrator__svg"
);
let marcAureleIsPlaying_446 = false;

function MarcAureleStoicNarratorTogglePlay_446() {
  marcAureleIsPlaying_446
    ? marcAureleAudio_446.pause()
    : marcAureleAudio_446.play();
}

marcAureleAudio_446.onplaying = () => {
  marcAureleIsPlaying_446 = true;
  marcAureleSvg_446.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

marcAureleAudio_446.onpause = marcAureleAudio_446.onended = () => {
  marcAureleIsPlaying_446 = false;
  marcAureleSvg_446.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const marcWeberAudio_447 = document.getElementById(
  "MarcWeberNonFictionVoice__audio"
);
const marcWeberSvg_447 = document.getElementById(
  "MarcWeberNonFictionVoice__svg"
);
let marcWeberIsPlaying_447 = false;

function MarcWeberNonFictionVoiceTogglePlay_447() {
  marcWeberIsPlaying_447
    ? marcWeberAudio_447.pause()
    : marcWeberAudio_447.play();
}

marcWeberAudio_447.onplaying = () => {
  marcWeberIsPlaying_447 = true;
  marcWeberSvg_447.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

marcWeberAudio_447.onpause = marcWeberAudio_447.onended = () => {
  marcWeberIsPlaying_447 = false;
  marcWeberSvg_447.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const marcelAudio_448 = document.getElementById("MarcelFrenchElegance__audio");
const marcelSvg_448 = document.getElementById("MarcelFrenchElegance__svg");
let marcelIsPlaying_448 = false;

function MarcelFrenchEleganceTogglePlay_448() {
  marcelIsPlaying_448 ? marcelAudio_448.pause() : marcelAudio_448.play();
}

marcelAudio_448.onplaying = () => {
  marcelIsPlaying_448 = true;
  marcelSvg_448.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

marcelAudio_448.onpause = marcelAudio_448.onended = () => {
  marcelIsPlaying_448 = false;
  marcelSvg_448.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const marcotroxAudio_449 = document.getElementById(
  "MarcotroxItalianNarrator__audio"
);
const marcotroxSvg_449 = document.getElementById(
  "MarcotroxItalianNarrator__svg"
);
let marcotroxIsPlaying_449 = false;

function MarcotroxItalianNarratorTogglePlay_449() {
  marcotroxIsPlaying_449
    ? marcotroxAudio_449.pause()
    : marcotroxAudio_449.play();
}

marcotroxAudio_449.onplaying = () => {
  marcotroxIsPlaying_449 = true;
  marcotroxSvg_449.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

marcotroxAudio_449.onpause = marcotroxAudio_449.onended = () => {
  marcotroxIsPlaying_449 = false;
  marcotroxSvg_449.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

//const maricarmenAudio_450 = document.getElementById(
//  "MaricarmenFriendlySpanish__audio"
//);
//const maricarmenSvg_450 = document.getElementById(
//  "MaricarmenFriendlySpanish__svg"
//);
//let maricarmenIsPlaying_450 = false;
//
//function MaricarmenFriendlySpanishTogglePlay_450() {
//  maricarmenIsPlaying_450
//    ? maricarmenAudio_450.pause()
//    : maricarmenAudio_450.play();
//}
//
//maricarmenAudio_450.onplaying = () => {
//  maricarmenIsPlaying_450 = true;
//  maricarmenSvg_450.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
//         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
//      <path stroke-linecap="round" stroke-linejoin="round"
//        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
//    </svg>`;
//};
//
//maricarmenAudio_450.onpause = maricarmenAudio_450.onended = () => {
//  maricarmenIsPlaying_450 = false;
//  maricarmenSvg_450.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
//         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
//      <path stroke-linecap="round" stroke-linejoin="round"
//        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
//           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
//           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
//    </svg>`;
//};

const marieAudio_451 = document.getElementById("MarieSincereNarrator__audio");
const marieSvg_451 = document.getElementById("MarieSincereNarrator__svg");
let marieIsPlaying_451 = false;

function MarieSincereNarratorTogglePlay_451() {
  marieIsPlaying_451 ? marieAudio_451.pause() : marieAudio_451.play();
}

marieAudio_451.onplaying = () => {
  marieIsPlaying_451 = true;
  marieSvg_451.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

marieAudio_451.onpause = marieAudio_451.onended = () => {
  marieIsPlaying_451 = false;
  marieSvg_451.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const markAudio_452 = document.getElementById("MarkConvoAI__audio");
const markSvg_452 = document.getElementById("MarkConvoAI__svg");
let markIsPlaying_452 = false;

function MarkConvoAITogglePlay_452() {
  markIsPlaying_452 ? markAudio_452.pause() : markAudio_452.play();
}

markAudio_452.onplaying = () => {
  markIsPlaying_452 = true;
  markSvg_452.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

markAudio_452.onpause = markAudio_452.onended = () => {
  markIsPlaying_452 = false;
  markSvg_452.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const markAudio_453 = document.getElementById(
  "MarkNaturalConversations__audio"
);
const markSvg_453 = document.getElementById("MarkNaturalConversations__svg");
let markIsPlaying_453 = false;

function MarkNaturalConversationsTogglePlay_453() {
  markIsPlaying_453 ? markAudio_453.pause() : markAudio_453.play();
}

markAudio_453.onplaying = () => {
  markIsPlaying_453 = true;
  markSvg_453.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

markAudio_453.onpause = markAudio_453.onended = () => {
  markIsPlaying_453 = false;
  markSvg_453.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const markusAudio_454 = document.getElementById("MarkusKästlerDocVoice__audio");
const markusSvg_454 = document.getElementById("MarkusKästlerDocVoice__svg");
let markusIsPlaying_454 = false;

function MarkusKästlerDocVoiceTogglePlay_454() {
  markusIsPlaying_454 ? markusAudio_454.pause() : markusAudio_454.play();
}

markusAudio_454.onplaying = () => {
  markusIsPlaying_454 = true;
  markusSvg_454.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

markusAudio_454.onpause = markusAudio_454.onended = () => {
  markusIsPlaying_454 = false;
  markusSvg_454.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const martinDupontAudio_455 = document.getElementById(
  "MartinDupontCharmingVoice__audio"
);
const martinDupontSvg_455 = document.getElementById(
  "MartinDupontCharmingVoice__svg"
);
let martinDupontIsPlaying_455 = false;

function MartinDupontCharmingVoiceTogglePlay_455() {
  martinDupontIsPlaying_455
    ? martinDupontAudio_455.pause()
    : martinDupontAudio_455.play();
}

martinDupontAudio_455.onplaying = () => {
  martinDupontIsPlaying_455 = true;
  martinDupontSvg_455.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

martinDupontAudio_455.onpause = martinDupontAudio_455.onended = () => {
  martinDupontIsPlaying_455 = false;
  martinDupontSvg_455.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const martinIntimeAudio_456 = document.getElementById(
  "MartinDupontIntimateVoice__audio"
);
const martinIntimeSvg_456 = document.getElementById(
  "MartinDupontIntimateVoice__svg"
);
let martinIntimeIsPlaying_456 = false;

function MartinDupontIntimateVoiceTogglePlay_456() {
  martinIntimeIsPlaying_456
    ? martinIntimeAudio_456.pause()
    : martinIntimeAudio_456.play();
}

martinIntimeAudio_456.onplaying = () => {
  martinIntimeIsPlaying_456 = true;
  martinIntimeSvg_456.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

martinIntimeAudio_456.onpause = martinIntimeAudio_456.onended = () => {
  martinIntimeIsPlaying_456 = false;
  martinIntimeSvg_456.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const martinProfondAudio_457 = document.getElementById(
  "MartinDupontProfoundVoice__audio"
);
const martinProfondSvg_457 = document.getElementById(
  "MartinDupontProfoundVoice__svg"
);
let martinProfondIsPlaying_457 = false;

function MartinDupontProfoundVoiceTogglePlay_457() {
  martinProfondIsPlaying_457
    ? martinProfondAudio_457.pause()
    : martinProfondAudio_457.play();
}

martinProfondAudio_457.onplaying = () => {
  martinProfondIsPlaying_457 = true;
  martinProfondSvg_457.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

martinProfondAudio_457.onpause = martinProfondAudio_457.onended = () => {
  martinProfondIsPlaying_457 = false;
  martinProfondSvg_457.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const martinLiAudio_458 = document.getElementById(
  "MartinLiCalmNarrator__audio"
);
const martinLiSvg_458 = document.getElementById("MartinLiCalmNarrator__svg");
let martinLiIsPlaying_458 = false;

function MartinLiCalmNarratorTogglePlay_458() {
  martinLiIsPlaying_458 ? martinLiAudio_458.pause() : martinLiAudio_458.play();
}

martinLiAudio_458.onplaying = () => {
  martinLiIsPlaying_458 = true;
  martinLiSvg_458.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

martinLiAudio_458.onpause = martinLiAudio_458.onended = () => {
  martinLiIsPlaying_458 = false;
  martinLiSvg_458.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const martinOsborneAudio_459 = document.getElementById(
  "MartinOsborneRefinedVoice__audio"
);
const martinOsborneSvg_459 = document.getElementById(
  "MartinOsborneRefinedVoice__svg"
);
let martinOsborneIsPlaying_459 = false;

function MartinOsborneRefinedVoiceTogglePlay_459() {
  martinOsborneIsPlaying_459
    ? martinOsborneAudio_459.pause()
    : martinOsborneAudio_459.play();
}

martinOsborneAudio_459.onplaying = () => {
  martinOsborneIsPlaying_459 = true;
  martinOsborneSvg_459.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

martinOsborneAudio_459.onpause = martinOsborneAudio_459.onended = () => {
  martinOsborneIsPlaying_459 = false;
  martinOsborneSvg_459.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const martinOsborne6Audio_460 = document.getElementById(
  "MartinOsborneNarrativeAuthority__audio"
);
const martinOsborne6Svg_460 = document.getElementById(
  "MartinOsborneNarrativeAuthority__svg"
);
let martinOsborne6IsPlaying_460 = false;

function MartinOsborneNarrativeAuthorityTogglePlay_460() {
  martinOsborne6IsPlaying_460
    ? martinOsborne6Audio_460.pause()
    : martinOsborne6Audio_460.play();
}

martinOsborne6Audio_460.onplaying = () => {
  martinOsborne6IsPlaying_460 = true;
  martinOsborne6Svg_460.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

martinOsborne6Audio_460.onpause = martinOsborne6Audio_460.onended = () => {
  martinOsborne6IsPlaying_460 = false;
  martinOsborne6Svg_460.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const martinElegantAudio_461 = document.getElementById(
  "MartinOsborneElegantVoice__audio"
);
const martinElegantSvg_461 = document.getElementById(
  "MartinOsborneElegantVoice__svg"
);
let martinElegantIsPlaying_461 = false;

function MartinOsborneElegantVoiceTogglePlay_461() {
  martinElegantIsPlaying_461
    ? martinElegantAudio_461.pause()
    : martinElegantAudio_461.play();
}

martinElegantAudio_461.onplaying = () => {
  martinElegantIsPlaying_461 = true;
  martinElegantSvg_461.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

martinElegantAudio_461.onpause = martinElegantAudio_461.onended = () => {
  martinElegantIsPlaying_461 = false;
  martinElegantSvg_461.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const martinOsborne4Audio_462 = document.getElementById(
  "MartinOsborneConfidentWarmth__audio"
);
const martinOsborne4Svg_462 = document.getElementById(
  "MartinOsborneConfidentWarmth__svg"
);
let martinOsborne4IsPlaying_462 = false;

function MartinOsborneConfidentWarmthTogglePlay_462() {
  martinOsborne4IsPlaying_462
    ? martinOsborne4Audio_462.pause()
    : martinOsborne4Audio_462.play();
}

martinOsborne4Audio_462.onplaying = () => {
  martinOsborne4IsPlaying_462 = true;
  martinOsborne4Svg_462.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

martinOsborne4Audio_462.onpause = martinOsborne4Audio_462.onended = () => {
  martinOsborne4IsPlaying_462 = false;
  martinOsborne4Svg_462.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const martinOsborne5Audio_463 = document.getElementById(
  "MartinOsborneInspiringClarity__audio"
);
const martinOsborne5Svg_463 = document.getElementById(
  "MartinOsborneInspiringClarity__svg"
);
let martinOsborne5IsPlaying_463 = false;

function MartinOsborneInspiringClarityTogglePlay_463() {
  martinOsborne5IsPlaying_463
    ? martinOsborne5Audio_463.pause()
    : martinOsborne5Audio_463.play();
}

martinOsborne5Audio_463.onplaying = () => {
  martinOsborne5IsPlaying_463 = true;
  martinOsborne5Svg_463.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

martinOsborne5Audio_463.onpause = martinOsborne5Audio_463.onended = () => {
  martinOsborne5IsPlaying_463 = false;
  martinOsborne5Svg_463.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mathewAudio_464 = document.getElementById(
  "MathewVersatileNarrator__audio"
);
const mathewSvg_464 = document.getElementById("MathewVersatileNarrator__svg");
let mathewIsPlaying_464 = false;

function MathewVersatileNarratorTogglePlay_464() {
  mathewIsPlaying_464 ? mathewAudio_464.pause() : mathewAudio_464.play();
}

mathewAudio_464.onplaying = () => {
  mathewIsPlaying_464 = true;
  mathewSvg_464.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mathewAudio_464.onpause = mathewAudio_464.onended = () => {
  mathewIsPlaying_464 = false;
  mathewSvg_464.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const matthewAudio_465 = document.getElementById(
  "MatthewCasualAmerican__audio"
);
const matthewSvg_465 = document.getElementById("MatthewCasualAmerican__svg");
let matthewIsPlaying_465 = false;

function MatthewCasualAmericanTogglePlay_465() {
  matthewIsPlaying_465 ? matthewAudio_465.pause() : matthewAudio_465.play();
}

matthewAudio_465.onplaying = () => {
  matthewIsPlaying_465 = true;
  matthewSvg_465.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewAudio_465.onpause = matthewAudio_465.onended = () => {
  matthewIsPlaying_465 = false;
  matthewSvg_465.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const matthewSchmitzAudio_466 = document.getElementById(
  "MatthewSchmitzExplorerVoice__audio"
);
const matthewSchmitzSvg_466 = document.getElementById(
  "MatthewSchmitzExplorerVoice__svg"
);
let matthewSchmitzIsPlaying_466 = false;

function MatthewSchmitzExplorerVoiceTogglePlay_466() {
  matthewSchmitzIsPlaying_466
    ? matthewSchmitzAudio_466.pause()
    : matthewSchmitzAudio_466.play();
}

matthewSchmitzAudio_466.onplaying = () => {
  matthewSchmitzIsPlaying_466 = true;
  matthewSchmitzSvg_466.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewSchmitzAudio_466.onpause = matthewSchmitzAudio_466.onended = () => {
  matthewSchmitzIsPlaying_466 = false;
  matthewSchmitzSvg_466.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const matthewSchmitzAntiHeroAudio_467 = document.getElementById(
  "MatthewSchmitzToughGuyVoice__audio"
);
const matthewSchmitzAntiHeroSvg_467 = document.getElementById(
  "MatthewSchmitzToughGuyVoice__svg"
);
let matthewSchmitzAntiHeroIsPlaying_467 = false;

function MatthewSchmitzToughGuyVoiceTogglePlay_467() {
  matthewSchmitzAntiHeroIsPlaying_467
    ? matthewSchmitzAntiHeroAudio_467.pause()
    : matthewSchmitzAntiHeroAudio_467.play();
}

matthewSchmitzAntiHeroAudio_467.onplaying = () => {
  matthewSchmitzAntiHeroIsPlaying_467 = true;
  matthewSchmitzAntiHeroSvg_467.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewSchmitzAntiHeroAudio_467.onpause =
  matthewSchmitzAntiHeroAudio_467.onended = () => {
    matthewSchmitzAntiHeroIsPlaying_467 = false;
    matthewSchmitzAntiHeroSvg_467.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const matthewSchmitzChillAudio_468 = document.getElementById(
  "MatthewSchmitzChillFriend__audio"
);
const matthewSchmitzChillSvg_468 = document.getElementById(
  "MatthewSchmitzChillFriend__svg"
);
let matthewSchmitzChillIsPlaying_468 = false;

function MatthewSchmitzChillFriendTogglePlay_468() {
  matthewSchmitzChillIsPlaying_468
    ? matthewSchmitzChillAudio_468.pause()
    : matthewSchmitzChillAudio_468.play();
}

matthewSchmitzChillAudio_468.onplaying = () => {
  matthewSchmitzChillIsPlaying_468 = true;
  matthewSchmitzChillSvg_468.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewSchmitzChillAudio_468.onpause = matthewSchmitzChillAudio_468.onended =
  () => {
    matthewSchmitzChillIsPlaying_468 = false;
    matthewSchmitzChillSvg_468.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const matthewSchmitzTyrantAudio_469 = document.getElementById(
  "MatthewSchmitzVillainMonarch__audio"
);
const matthewSchmitzTyrantSvg_469 = document.getElementById(
  "MatthewSchmitzVillainMonarch__svg"
);
let matthewSchmitzTyrantIsPlaying_469 = false;

function MatthewSchmitzVillainMonarchTogglePlay_469() {
  matthewSchmitzTyrantIsPlaying_469
    ? matthewSchmitzTyrantAudio_469.pause()
    : matthewSchmitzTyrantAudio_469.play();
}

matthewSchmitzTyrantAudio_469.onplaying = () => {
  matthewSchmitzTyrantIsPlaying_469 = true;
  matthewSchmitzTyrantSvg_469.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewSchmitzTyrantAudio_469.onpause = matthewSchmitzTyrantAudio_469.onended =
  () => {
    matthewSchmitzTyrantIsPlaying_469 = false;
    matthewSchmitzTyrantSvg_469.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const matthewSchmitzWarmProAudio_470 = document.getElementById(
  "MatthewSchmitzWarmProVoice__audio"
);
const matthewSchmitzWarmProSvg_470 = document.getElementById(
  "MatthewSchmitzWarmProVoice__svg"
);
let matthewSchmitzWarmProIsPlaying_470 = false;

function MatthewSchmitzWarmProVoiceTogglePlay_470() {
  matthewSchmitzWarmProIsPlaying_470
    ? matthewSchmitzWarmProAudio_470.pause()
    : matthewSchmitzWarmProAudio_470.play();
}

matthewSchmitzWarmProAudio_470.onplaying = () => {
  matthewSchmitzWarmProIsPlaying_470 = true;
  matthewSchmitzWarmProSvg_470.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewSchmitzWarmProAudio_470.onpause =
  matthewSchmitzWarmProAudio_470.onended = () => {
    matthewSchmitzWarmProIsPlaying_470 = false;
    matthewSchmitzWarmProSvg_470.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const matthewMysticAudio_471 = document.getElementById(
  "MatthewSchmitzLateNightMystic__audio"
);
const matthewMysticSvg_471 = document.getElementById(
  "MatthewSchmitzLateNightMystic__svg"
);
let matthewMysticIsPlaying_471 = false;

function MatthewSchmitzLateNightMysticTogglePlay_471() {
  matthewMysticIsPlaying_471
    ? matthewMysticAudio_471.pause()
    : matthewMysticAudio_471.play();
}

matthewMysticAudio_471.onplaying = () => {
  matthewMysticIsPlaying_471 = true;
  matthewMysticSvg_471.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewMysticAudio_471.onpause = matthewMysticAudio_471.onended = () => {
  matthewMysticIsPlaying_471 = false;
  matthewMysticSvg_471.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const matthewOldStorytellerAudio_472 = document.getElementById(
  "MatthewSchmitzOldStoryteller__audio"
);
const matthewOldStorytellerSvg_472 = document.getElementById(
  "MatthewSchmitzOldStoryteller__svg"
);
let matthewOldStorytellerIsPlaying_472 = false;

function MatthewSchmitzOldStorytellerTogglePlay_472() {
  matthewOldStorytellerIsPlaying_472
    ? matthewOldStorytellerAudio_472.pause()
    : matthewOldStorytellerAudio_472.play();
}

matthewOldStorytellerAudio_472.onplaying = () => {
  matthewOldStorytellerIsPlaying_472 = true;
  matthewOldStorytellerSvg_472.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewOldStorytellerAudio_472.onpause =
  matthewOldStorytellerAudio_472.onended = () => {
    matthewOldStorytellerIsPlaying_472 = false;
    matthewOldStorytellerSvg_472.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const matthewMountainManAudio_473 = document.getElementById(
  "MatthewSchmitzMountainMan__audio"
);
const matthewMountainManSvg_473 = document.getElementById(
  "MatthewSchmitzMountainMan__svg"
);
let matthewMountainManIsPlaying_473 = false;

function MatthewSchmitzMountainManTogglePlay_473() {
  matthewMountainManIsPlaying_473
    ? matthewMountainManAudio_473.pause()
    : matthewMountainManAudio_473.play();
}

matthewMountainManAudio_473.onplaying = () => {
  matthewMountainManIsPlaying_473 = true;
  matthewMountainManSvg_473.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewMountainManAudio_473.onpause = matthewMountainManAudio_473.onended =
  () => {
    matthewMountainManIsPlaying_473 = false;
    matthewMountainManSvg_473.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const matthewInfernalAudio_474 = document.getElementById(
  "MatthewSchmitzInfernalVoice__audio"
);
const matthewInfernalSvg_474 = document.getElementById(
  "MatthewSchmitzInfernalVoice__svg"
);
let matthewInfernalIsPlaying_474 = false;

function MatthewSchmitzInfernalVoiceTogglePlay_474() {
  matthewInfernalIsPlaying_474
    ? matthewInfernalAudio_474.pause()
    : matthewInfernalAudio_474.play();
}

matthewInfernalAudio_474.onplaying = () => {
  matthewInfernalIsPlaying_474 = true;
  matthewInfernalSvg_474.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewInfernalAudio_474.onpause = matthewInfernalAudio_474.onended = () => {
  matthewInfernalIsPlaying_474 = false;
  matthewInfernalSvg_474.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const matthewWhisperingSpiritAudio_475 = document.getElementById(
  "MatthewSchmitzWhisperingSpirit__audio"
);
const matthewWhisperingSpiritSvg_475 = document.getElementById(
  "MatthewSchmitzWhisperingSpirit__svg"
);
let matthewWhisperingSpiritIsPlaying_475 = false;

function MatthewSchmitzWhisperingSpiritTogglePlay_475() {
  matthewWhisperingSpiritIsPlaying_475
    ? matthewWhisperingSpiritAudio_475.pause()
    : matthewWhisperingSpiritAudio_475.play();
}

matthewWhisperingSpiritAudio_475.onplaying = () => {
  matthewWhisperingSpiritIsPlaying_475 = true;
  matthewWhisperingSpiritSvg_475.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewWhisperingSpiritAudio_475.onpause =
  matthewWhisperingSpiritAudio_475.onended = () => {
    matthewWhisperingSpiritIsPlaying_475 = false;
    matthewWhisperingSpiritSvg_475.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const matthewMeasuredAudio_476 = document.getElementById(
  "MatthewSchmitzMeasuredNarrator__audio"
);
const matthewMeasuredSvg_476 = document.getElementById(
  "MatthewSchmitzMeasuredNarrator__svg"
);
let matthewMeasuredIsPlaying_476 = false;

function MatthewSchmitzMeasuredNarratorTogglePlay_476() {
  matthewMeasuredIsPlaying_476
    ? matthewMeasuredAudio_476.pause()
    : matthewMeasuredAudio_476.play();
}

matthewMeasuredAudio_476.onplaying = () => {
  matthewMeasuredIsPlaying_476 = true;
  matthewMeasuredSvg_476.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

matthewMeasuredAudio_476.onpause = matthewMeasuredAudio_476.onended = () => {
  matthewMeasuredIsPlaying_476 = false;
  matthewMeasuredSvg_476.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mauricioAudio_477 = document.getElementById(
  "MauricioGlobalNarrator__audio"
);
const mauricioSvg_477 = document.getElementById("MauricioGlobalNarrator__svg");
let mauricioIsPlaying_477 = false;

function MauricioGlobalNarratorTogglePlay_477() {
  mauricioIsPlaying_477 ? mauricioAudio_477.pause() : mauricioAudio_477.play();
}

mauricioAudio_477.onplaying = () => {
  mauricioIsPlaying_477 = true;
  mauricioSvg_477.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mauricioAudio_477.onpause = mauricioAudio_477.onended = () => {
  mauricioIsPlaying_477 = false;
  mauricioSvg_477.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mauricioConfidentAudio_478 = document.getElementById(
  "MauricioConfidentNarrator__audio"
);
const mauricioConfidentSvg_478 = document.getElementById(
  "MauricioConfidentNarrator__svg"
);
let mauricioConfidentIsPlaying_478 = false;

function MauricioConfidentNarratorTogglePlay_478() {
  mauricioConfidentIsPlaying_478
    ? mauricioConfidentAudio_478.pause()
    : mauricioConfidentAudio_478.play();
}

mauricioConfidentAudio_478.onplaying = () => {
  mauricioConfidentIsPlaying_478 = true;
  mauricioConfidentSvg_478.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mauricioConfidentAudio_478.onpause = mauricioConfidentAudio_478.onended =
  () => {
    mauricioConfidentIsPlaying_478 = false;
    mauricioConfidentSvg_478.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const mayaAudio_479 = document.getElementById("MayaYoungAussieVoice__audio");
const mayaSvg_479 = document.getElementById("MayaYoungAussieVoice__svg");
let mayaIsPlaying_479 = false;

function MayaYoungAussieVoiceTogglePlay_479() {
  mayaIsPlaying_479 ? mayaAudio_479.pause() : mayaAudio_479.play();
}

mayaAudio_479.onplaying = () => {
  mayaIsPlaying_479 = true;
  mayaSvg_479.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mayaAudio_479.onpause = mayaAudio_479.onended = () => {
  mayaIsPlaying_479 = false;
  mayaSvg_479.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mayaJAudio_480 = document.getElementById("MayaJFriendlyCheer__audio");
const mayaJSvg_480 = document.getElementById("MayaJFriendlyCheer__svg");
let mayaJIsPlaying_480 = false;

function MayaJFriendlyCheerTogglePlay_480() {
  mayaJIsPlaying_480 ? mayaJAudio_480.pause() : mayaJAudio_480.play();
}

mayaJAudio_480.onplaying = () => {
  mayaJIsPlaying_480 = true;
  mayaJSvg_480.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mayaJAudio_480.onpause = mayaJAudio_480.onended = () => {
  mayaJIsPlaying_480 = false;
  mayaJSvg_480.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const medrautAudio_481 = document.getElementById(
  "MedrautTheatricalTyrant__audio"
);
const medrautSvg_481 = document.getElementById("MedrautTheatricalTyrant__svg");
let medrautIsPlaying_481 = false;

function MedrautTheatricalTyrantTogglePlay_481() {
  medrautIsPlaying_481 ? medrautAudio_481.pause() : medrautAudio_481.play();
}

medrautAudio_481.onplaying = () => {
  medrautIsPlaying_481 = true;
  medrautSvg_481.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

medrautAudio_481.onpause = medrautAudio_481.onended = () => {
  medrautIsPlaying_481 = false;
  medrautSvg_481.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const meeraAudio_482 = document.getElementById(
  "MeeraTamilConversational__audio"
);
const meeraSvg_482 = document.getElementById("MeeraTamilConversational__svg");
let meeraIsPlaying_482 = false;

function MeeraTamilConversationalTogglePlay_482() {
  meeraIsPlaying_482 ? meeraAudio_482.pause() : meeraAudio_482.play();
}

meeraAudio_482.onplaying = () => {
  meeraIsPlaying_482 = true;
  meeraSvg_482.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

meeraAudio_482.onpause = meeraAudio_482.onended = () => {
  meeraIsPlaying_482 = false;
  meeraSvg_482.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const meherAudio_483 = document.getElementById("MeherMysteryNarrator__audio");
const meherSvg_483 = document.getElementById("MeherMysteryNarrator__svg");
let meherIsPlaying_483 = false;

function MeherMysteryNarratorTogglePlay_483() {
  meherIsPlaying_483 ? meherAudio_483.pause() : meherAudio_483.play();
}

meherAudio_483.onplaying = () => {
  meherIsPlaying_483 = true;
  meherSvg_483.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

meherAudio_483.onpause = meherAudio_483.onended = () => {
  meherIsPlaying_483 = false;
  meherSvg_483.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mexitonyAudio_484 = document.getElementById(
  "MexitonyVibrantPersona__audio"
);
const mexitonySvg_484 = document.getElementById("MexitonyVibrantPersona__svg");
let mexitonyIsPlaying_484 = false;

function MexitonyVibrantPersonaTogglePlay_484() {
  mexitonyIsPlaying_484 ? mexitonyAudio_484.pause() : mexitonyAudio_484.play();
}

mexitonyAudio_484.onplaying = () => {
  mexitonyIsPlaying_484 = true;
  mexitonySvg_484.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mexitonyAudio_484.onpause = mexitonyAudio_484.onended = () => {
  mexitonyIsPlaying_484 = false;
  mexitonySvg_484.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const miaEvansAudio_485 = document.getElementById(
  "MiaEvansPolishedNarrator__audio"
);
const miaEvansSvg_485 = document.getElementById(
  "MiaEvansPolishedNarrator__svg"
);
let miaEvansIsPlaying_485 = false;

function MiaEvansPolishedNarratorTogglePlay_485() {
  miaEvansIsPlaying_485 ? miaEvansAudio_485.pause() : miaEvansAudio_485.play();
}

miaEvansAudio_485.onplaying = () => {
  miaEvansIsPlaying_485 = true;
  miaEvansSvg_485.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

miaEvansAudio_485.onpause = miaEvansAudio_485.onended = () => {
  miaEvansIsPlaying_485 = false;
  miaEvansSvg_485.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const miaGarciaAudio_486 = document.getElementById(
  "MiaGarciaBusinessVoice__audio"
);
const miaGarciaSvg_486 = document.getElementById("MiaGarciaBusinessVoice__svg");
let miaGarciaIsPlaying_486 = false;

function MiaGarciaBusinessVoiceTogglePlay_486() {
  miaGarciaIsPlaying_486
    ? miaGarciaAudio_486.pause()
    : miaGarciaAudio_486.play();
}

miaGarciaAudio_486.onplaying = () => {
  miaGarciaIsPlaying_486 = true;
  miaGarciaSvg_486.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

miaGarciaAudio_486.onpause = miaGarciaAudio_486.onended = () => {
  miaGarciaIsPlaying_486 = false;
  miaGarciaSvg_486.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

//const miaInstructorAudio_487 = document.getElementById(
//  "MiaInstructorES__audio"
//);
//const miaInstructorSvg_487 = document.getElementById("MiaInstructorES__svg");
//let miaInstructorIsPlaying_487 = false;
//
//function MiaInstructorESTogglePlay_487() {
//  miaInstructorIsPlaying_487
//    ? miaInstructorAudio_487.pause()
//    : miaInstructorAudio_487.play();
//}
//
//miaInstructorAudio_487.onplaying = () => {
//  miaInstructorIsPlaying_487 = true;
//  miaInstructorSvg_487.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
//         viewBox="0 0 24 24" stroke-width="1.5"
//         stroke="currentColor">
//      <path stroke-linecap="round" stroke-linejoin="round"
//        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
//    </svg>`;
//};
//
//miaInstructorAudio_487.onpause = miaInstructorAudio_487.onended = () => {
//  miaInstructorIsPlaying_487 = false;
//  miaInstructorSvg_487.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
//         viewBox="0 0 24 24" stroke-width="1.5"
//         stroke="#fff">
//      <path stroke-linecap="round" stroke-linejoin="round"
//        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
//           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
//           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
//    </svg>`;
//};

const miaStarsetAudio_488 = document.getElementById(
  "MiaStarsetNarrator__audio"
);
const miaStarsetSvg_488 = document.getElementById("MiaStarsetNarrator__svg");
let miaStarsetIsPlaying_488 = false;

function MiaStarsetNarratorTogglePlay_488() {
  miaStarsetIsPlaying_488
    ? miaStarsetAudio_488.pause()
    : miaStarsetAudio_488.play();
}

miaStarsetAudio_488.onplaying = () => {
  miaStarsetIsPlaying_488 = true;
  miaStarsetSvg_488.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

miaStarsetAudio_488.onpause = miaStarsetAudio_488.onended = () => {
  miaStarsetIsPlaying_488 = false;
  miaStarsetSvg_488.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const michaelVincentAudio_489 = document.getElementById(
  "MichaelCVincentEpicNarrator__audio"
);
const michaelVincentSvg_489 = document.getElementById(
  "MichaelCVincentEpicNarrator__svg"
);
let michaelVincentIsPlaying_489 = false;

function MichaelCVincentEpicNarratorTogglePlay_489() {
  michaelVincentIsPlaying_489
    ? michaelVincentAudio_489.pause()
    : michaelVincentAudio_489.play();
}

michaelVincentAudio_489.onplaying = () => {
  michaelVincentIsPlaying_489 = true;
  michaelVincentSvg_489.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

michaelVincentAudio_489.onpause = michaelVincentAudio_489.onended = () => {
  michaelVincentIsPlaying_489 = false;
  michaelVincentSvg_489.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const michaelMouseAudio_490 = document.getElementById(
  "MichaelMouseComicEnergy__audio"
);
const michaelMouseSvg_490 = document.getElementById(
  "MichaelMouseComicEnergy__svg"
);
let michaelMouseIsPlaying_490 = false;

function MichaelMouseComicEnergyTogglePlay_490() {
  michaelMouseIsPlaying_490
    ? michaelMouseAudio_490.pause()
    : michaelMouseAudio_490.play();
}

michaelMouseAudio_490.onplaying = () => {
  michaelMouseIsPlaying_490 = true;
  michaelMouseSvg_490.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

michaelMouseAudio_490.onpause = michaelMouseAudio_490.onended = () => {
  michaelMouseIsPlaying_490 = false;
  michaelMouseSvg_490.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const michaelGroundedAudio_491 = document.getElementById(
  "MichaelGroundedNarrator__audio"
);
const michaelGroundedSvg_491 = document.getElementById(
  "MichaelGroundedNarrator__svg"
);
let michaelGroundedIsPlaying_491 = false;

function MichaelGroundedNarratorTogglePlay_491() {
  michaelGroundedIsPlaying_491
    ? michaelGroundedAudio_491.pause()
    : michaelGroundedAudio_491.play();
}

michaelGroundedAudio_491.onplaying = () => {
  michaelGroundedIsPlaying_491 = true;
  michaelGroundedSvg_491.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

michaelGroundedAudio_491.onpause = michaelGroundedAudio_491.onended = () => {
  michaelGroundedIsPlaying_491 = false;
  michaelGroundedSvg_491.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mikeRomanianAudio_492 = document.getElementById(
  "MikeLRomanianNarrator__audio"
);
const mikeRomanianSvg_492 = document.getElementById(
  "MikeLRomanianNarrator__svg"
);
let mikeRomanianIsPlaying_492 = false;

function MikeLRomanianNarratorTogglePlay_492() {
  mikeRomanianIsPlaying_492
    ? mikeRomanianAudio_492.pause()
    : mikeRomanianAudio_492.play();
}

mikeRomanianAudio_492.onplaying = () => {
  mikeRomanianIsPlaying_492 = true;
  mikeRomanianSvg_492.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mikeRomanianAudio_492.onpause = mikeRomanianAudio_492.onended = () => {
  mikeRomanianIsPlaying_492 = false;
  mikeRomanianSvg_492.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const milaAudio_493 = document.getElementById("MilaElegantVoice__audio");
const milaSvg_493 = document.getElementById("MilaElegantVoice__svg");
let milaIsPlaying_493 = false;

function MilaElegantVoiceTogglePlay_493() {
  milaIsPlaying_493 ? milaAudio_493.pause() : milaAudio_493.play();
}

milaAudio_493.onplaying = () => {
  milaIsPlaying_493 = true;
  milaSvg_493.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

milaAudio_493.onpause = milaAudio_493.onended = () => {
  milaIsPlaying_493 = false;
  milaSvg_493.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const milenaAudio_494 = document.getElementById("MilenaWarmExplainer__audio");
const milenaSvg_494 = document.getElementById("MilenaWarmExplainer__svg");
let milenaIsPlaying_494 = false;

function MilenaWarmExplainerTogglePlay_494() {
  milenaIsPlaying_494 ? milenaAudio_494.pause() : milenaAudio_494.play();
}

milenaAudio_494.onplaying = () => {
  milenaIsPlaying_494 = true;
  milenaSvg_494.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

milenaAudio_494.onpause = milenaAudio_494.onended = () => {
  milenaIsPlaying_494 = false;
  milenaSvg_494.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const millyMapleAudio_495 = document.getElementById(
  "MillyMaplePlayfulCharm__audio"
);
const millyMapleSvg_495 = document.getElementById(
  "MillyMaplePlayfulCharm__svg"
);
let millyMapleIsPlaying_495 = false;

function MillyMaplePlayfulCharmTogglePlay_495() {
  millyMapleIsPlaying_495
    ? millyMapleAudio_495.pause()
    : millyMapleAudio_495.play();
}

millyMapleAudio_495.onplaying = () => {
  millyMapleIsPlaying_495 = true;
  millyMapleSvg_495.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

millyMapleAudio_495.onpause = millyMapleAudio_495.onended = () => {
  millyMapleIsPlaying_495 = false;
  millyMapleSvg_495.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const miloAudio_496 = document.getElementById("MiloMeditativeVoice__audio");
const miloSvg_496 = document.getElementById("MiloMeditativeVoice__svg");
let miloIsPlaying_496 = false;

function MiloMeditativeVoiceTogglePlay_496() {
  miloIsPlaying_496 ? miloAudio_496.pause() : miloAudio_496.play();
}

miloAudio_496.onplaying = () => {
  miloIsPlaying_496 = true;
  miloSvg_496.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

miloAudio_496.onpause = miloAudio_496.onended = () => {
  miloIsPlaying_496 = false;
  miloSvg_496.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mirandaAudio_497 = document.getElementById(
  "MirandaConfidentNarrator__audio"
);
const mirandaSvg_497 = document.getElementById("MirandaConfidentNarrator__svg");
let mirandaIsPlaying_497 = false;

function MirandaConfidentNarratorTogglePlay_497() {
  mirandaIsPlaying_497 ? mirandaAudio_497.pause() : mirandaAudio_497.play();
}

mirandaAudio_497.onplaying = () => {
  mirandaIsPlaying_497 = true;
  mirandaSvg_497.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mirandaAudio_497.onpause = mirandaAudio_497.onended = () => {
  mirandaIsPlaying_497 = false;
  mirandaSvg_497.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const missRadioAudio_498 = document.getElementById("MissRadioVoice__audio");
const missRadioSvg_498 = document.getElementById("MissRadioVoice__svg");
let missRadioIsPlaying_498 = false;

function MissRadioVoiceTogglePlay_498() {
  missRadioIsPlaying_498
    ? missRadioAudio_498.pause()
    : missRadioAudio_498.play();
}

missRadioAudio_498.onplaying = () => {
  missRadioIsPlaying_498 = true;
  missRadioSvg_498.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

missRadioAudio_498.onpause = missRadioAudio_498.onended = () => {
  missRadioIsPlaying_498 = false;
  missRadioSvg_498.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const misterRadioAudio_499 = document.getElementById("MisterRadioVibe__audio");
const misterRadioSvg_499 = document.getElementById("MisterRadioVibe__svg");
let misterRadioIsPlaying_499 = false;

function MisterRadioVibeTogglePlay_499() {
  misterRadioIsPlaying_499
    ? misterRadioAudio_499.pause()
    : misterRadioAudio_499.play();
}

misterRadioAudio_499.onplaying = () => {
  misterRadioIsPlaying_499 = true;
  misterRadioSvg_499.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

misterRadioAudio_499.onpause = misterRadioAudio_499.onended = () => {
  misterRadioIsPlaying_499 = false;
  misterRadioSvg_499.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mizAudio_500 = document.getElementById("MizFiercePersonality__audio");
const mizSvg_500 = document.getElementById("MizFiercePersonality__svg");
let mizIsPlaying_500 = false;

function MizFiercePersonalityTogglePlay_500() {
  mizIsPlaying_500 ? mizAudio_500.pause() : mizAudio_500.play();
}

mizAudio_500.onplaying = () => {
  mizIsPlaying_500 = true;
  mizSvg_500.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mizAudio_500.onpause = mizAudio_500.onended = () => {
  mizIsPlaying_500 = false;
  mizSvg_500.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const moWisemanAudio_501 = document.getElementById(
  "MoWisemanTrustedVoice__audio"
);
const moWisemanSvg_501 = document.getElementById("MoWisemanTrustedVoice__svg");
let moWisemanIsPlaying_501 = false;

function MoWisemanTrustedVoiceTogglePlay_501() {
  moWisemanIsPlaying_501
    ? moWisemanAudio_501.pause()
    : moWisemanAudio_501.play();
}

moWisemanAudio_501.onplaying = () => {
  moWisemanIsPlaying_501 = true;
  moWisemanSvg_501.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

moWisemanAudio_501.onpause = moWisemanAudio_501.onended = () => {
  moWisemanIsPlaying_501 = false;
  moWisemanSvg_501.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mohammedAudio_502 = document.getElementById(
  "MohammedNarrativeDepth__audio"
);
const mohammedSvg_502 = document.getElementById("MohammedNarrativeDepth__svg");
let mohammedIsPlaying_502 = false;

function MohammedNarrativeDepthTogglePlay_502() {
  mohammedIsPlaying_502 ? mohammedAudio_502.pause() : mohammedAudio_502.play();
}

mohammedAudio_502.onplaying = () => {
  mohammedIsPlaying_502 = true;
  mohammedSvg_502.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mohammedAudio_502.onpause = mohammedAudio_502.onended = () => {
  mohammedIsPlaying_502 = false;
  mohammedSvg_502.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const monaAudio_503 = document.getElementById("MonaGracefulGuide__audio");
const monaSvg_503 = document.getElementById("MonaGracefulGuide__svg");
let monaIsPlaying_503 = false;

function MonaGracefulGuideTogglePlay_503() {
  monaIsPlaying_503 ? monaAudio_503.pause() : monaAudio_503.play();
}

monaAudio_503.onplaying = () => {
  monaIsPlaying_503 = true;
  monaSvg_503.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

monaAudio_503.onpause = monaAudio_503.onended = () => {
  monaIsPlaying_503 = false;
  monaSvg_503.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

//const monikaAudio_504 = document.getElementById("MonikaSogamHindiVoice__audio");
//const monikaSvg_504 = document.getElementById("MonikaSogamHindiVoice__svg");
//let monikaIsPlaying_504 = false;
//
//function MonikaSogamHindiVoiceTogglePlay_504() {
//  monikaIsPlaying_504 ? monikaAudio_504.pause() : monikaAudio_504.play();
//}
//
//monikaAudio_504.onplaying = () => {
//  monikaIsPlaying_504 = true;
//  monikaSvg_504.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
//         viewBox="0 0 24 24" stroke-width="1.5" 
//         stroke="currentColor">
//      <path stroke-linecap="round" stroke-linejoin="round" 
//            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
//    </svg>`;
//};
//
//monikaAudio_504.onpause = monikaAudio_504.onended = () => {
//  monikaIsPlaying_504 = false;
//  monikaSvg_504.innerHTML = `
//    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
//         viewBox="0 0 24 24" stroke-width="1.5" 
//         stroke="#fff">
//      <path stroke-linecap="round" stroke-linejoin="round"
//            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
//               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
//               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
//    </svg>`;
//};

const monikaCareAudio_505 = document.getElementById(
  "MonikaSogamCustomerCare__audio"
);
const monikaCareSvg_505 = document.getElementById(
  "MonikaSogamCustomerCare__svg"
);
let monikaCareIsPlaying_505 = false;

function MonikaSogamCustomerCareTogglePlay_505() {
  monikaCareIsPlaying_505
    ? monikaCareAudio_505.pause()
    : monikaCareAudio_505.play();
}

monikaCareAudio_505.onplaying = () => {
  monikaCareIsPlaying_505 = true;
  monikaCareSvg_505.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

monikaCareAudio_505.onpause = monikaCareAudio_505.onended = () => {
  monikaCareIsPlaying_505 = false;
  monikaCareSvg_505.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const monikaSuspenseAudio_506 = document.getElementById(
  "MonikaSogamSuspenseVoice__audio"
);
const monikaSuspenseSvg_506 = document.getElementById(
  "MonikaSogamSuspenseVoice__svg"
);
let monikaSuspenseIsPlaying_506 = false;

function MonikaSogamSuspenseVoiceTogglePlay_506() {
  monikaSuspenseIsPlaying_506
    ? monikaSuspenseAudio_506.pause()
    : monikaSuspenseAudio_506.play();
}

monikaSuspenseAudio_506.onplaying = () => {
  monikaSuspenseIsPlaying_506 = true;
  monikaSuspenseSvg_506.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

monikaSuspenseAudio_506.onpause = monikaSuspenseAudio_506.onended = () => {
  monikaSuspenseIsPlaying_506 = false;
  monikaSuspenseSvg_506.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const monikaVersatileAudio_507 = document.getElementById(
  "MonikaSogamVersatileTone__audio"
);
const monikaVersatileSvg_507 = document.getElementById(
  "MonikaSogamVersatileTone__svg"
);
let monikaVersatileIsPlaying_507 = false;

function MonikaSogamVersatileToneTogglePlay_507() {
  monikaVersatileIsPlaying_507
    ? monikaVersatileAudio_507.pause()
    : monikaVersatileAudio_507.play();
}

monikaVersatileAudio_507.onplaying = () => {
  monikaVersatileIsPlaying_507 = true;
  monikaVersatileSvg_507.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

monikaVersatileAudio_507.onpause = monikaVersatileAudio_507.onended = () => {
  monikaVersatileIsPlaying_507 = false;
  monikaVersatileSvg_507.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const monsieurAudio_508 = document.getElementById(
  "MonsieurFrenchElegance__audio"
);
const monsieurSvg_508 = document.getElementById("MonsieurFrenchElegance__svg");
let monsieurIsPlaying_508 = false;

function MonsieurFrenchEleganceTogglePlay_508() {
  monsieurIsPlaying_508 ? monsieurAudio_508.pause() : monsieurAudio_508.play();
}

monsieurAudio_508.onplaying = () => {
  monsieurIsPlaying_508 = true;
  monsieurSvg_508.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

monsieurAudio_508.onpause = monsieurAudio_508.onended = () => {
  monsieurIsPlaying_508 = false;
  monsieurSvg_508.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mordredAudio_509 = document.getElementById("MordredEvilVillain__audio");
const mordredSvg_509 = document.getElementById("MordredEvilVillain__svg");
let mordredIsPlaying_509 = false;

function MordredEvilVillainTogglePlay_509() {
  mordredIsPlaying_509 ? mordredAudio_509.pause() : mordredAudio_509.play();
}

mordredAudio_509.onplaying = () => {
  mordredIsPlaying_509 = true;
  mordredSvg_509.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mordredAudio_509.onpause = mordredAudio_509.onended = () => {
  mordredIsPlaying_509 = false;
  mordredSvg_509.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mortimerAudio_510 = document.getElementById(
  "MortimerFolchartNarrator__audio"
);
const mortimerSvg_510 = document.getElementById(
  "MortimerFolchartNarrator__svg"
);
let mortimerIsPlaying_510 = false;

function MortimerFolchartNarratorTogglePlay_510() {
  mortimerIsPlaying_510 ? mortimerAudio_510.pause() : mortimerAudio_510.play();
}

mortimerAudio_510.onplaying = () => {
  mortimerIsPlaying_510 = true;
  mortimerSvg_510.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mortimerAudio_510.onpause = mortimerAudio_510.onended = () => {
  mortimerIsPlaying_510 = false;
  mortimerSvg_510.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const motivationalCoachAudio_511 = document.getElementById(
  "MotivationalCoachLeader__audio"
);
const motivationalCoachSvg_511 = document.getElementById(
  "MotivationalCoachLeader__svg"
);
let motivationalCoachIsPlaying_511 = false;

function MotivationalCoachLeaderTogglePlay_511() {
  motivationalCoachIsPlaying_511
    ? motivationalCoachAudio_511.pause()
    : motivationalCoachAudio_511.play();
}

motivationalCoachAudio_511.onplaying = () => {
  motivationalCoachIsPlaying_511 = true;
  motivationalCoachSvg_511.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

motivationalCoachAudio_511.onpause = motivationalCoachAudio_511.onended =
  () => {
    motivationalCoachIsPlaying_511 = false;
    motivationalCoachSvg_511.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const muhammadUmmAudio_512 = document.getElementById(
  "MuhammadUmmStoryVoice__audio"
);
const muhammadUmmSvg_512 = document.getElementById(
  "MuhammadUmmStoryVoice__svg"
);
let muhammadUmmIsPlaying_512 = false;

function MuhammadUmmStoryVoiceTogglePlay_512() {
  muhammadUmmIsPlaying_512
    ? muhammadUmmAudio_512.pause()
    : muhammadUmmAudio_512.play();
}

muhammadUmmAudio_512.onplaying = () => {
  muhammadUmmIsPlaying_512 = true;
  muhammadUmmSvg_512.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

muhammadUmmAudio_512.onpause = muhammadUmmAudio_512.onended = () => {
  muhammadUmmIsPlaying_512 = false;
  muhammadUmmSvg_512.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const muskaanAudio_513 = document.getElementById(
  "MuskaanCasualHindiVoice__audio"
);
const muskaanSvg_513 = document.getElementById("MuskaanCasualHindiVoice__svg");
let muskaanIsPlaying_513 = false;

function MuskaanCasualHindiVoiceTogglePlay_513() {
  muskaanIsPlaying_513 ? muskaanAudio_513.pause() : muskaanAudio_513.play();
}

muskaanAudio_513.onplaying = () => {
  muskaanIsPlaying_513 = true;
  muskaanSvg_513.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

muskaanAudio_513.onpause = muskaanAudio_513.onended = () => {
  muskaanIsPlaying_513 = false;
  muskaanSvg_513.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const myleneAudio_514 = document.getElementById(
  "MyleneConversationalFrench__audio"
);
const myleneSvg_514 = document.getElementById(
  "MyleneConversationalFrench__svg"
);
let myleneIsPlaying_514 = false;

function MyleneConversationalFrenchTogglePlay_514() {
  myleneIsPlaying_514 ? myleneAudio_514.pause() : myleneAudio_514.play();
}

myleneAudio_514.onplaying = () => {
  myleneIsPlaying_514 = true;
  myleneSvg_514.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

myleneAudio_514.onpause = myleneAudio_514.onended = () => {
  myleneIsPlaying_514 = false;
  myleneSvg_514.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const myrddinAudio_515 = document.getElementById("MyrddinMagicalMentor__audio");
const myrddinSvg_515 = document.getElementById("MyrddinMagicalMentor__svg");
let myrddinIsPlaying_515 = false;

function MyrddinMagicalMentorTogglePlay_515() {
  myrddinIsPlaying_515 ? myrddinAudio_515.pause() : myrddinAudio_515.play();
}

myrddinAudio_515.onplaying = () => {
  myrddinIsPlaying_515 = true;
  myrddinSvg_515.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

myrddinAudio_515.onpause = myrddinAudio_515.onended = () => {
  myrddinIsPlaying_515 = false;
  myrddinSvg_515.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nadiaAudio_516 = document.getElementById("NadiaCorporateNarrator__audio");
const nadiaSvg_516 = document.getElementById("NadiaCorporateNarrator__svg");
let nadiaIsPlaying_516 = false;

function NadiaCorporateNarratorTogglePlay_516() {
  nadiaIsPlaying_516 ? nadiaAudio_516.pause() : nadiaAudio_516.play();
}

nadiaAudio_516.onplaying = () => {
  nadiaIsPlaying_516 = true;
  nadiaSvg_516.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nadiaAudio_516.onpause = nadiaAudio_516.onended = () => {
  nadiaIsPlaying_516 = false;
  nadiaSvg_516.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nanaLeoningAudio_517 = document.getElementById(
  "NanaLeoningIlocanoNarrator__audio"
);
const nanaLeoningSvg_517 = document.getElementById(
  "NanaLeoningIlocanoNarrator__svg"
);
let nanaLeoningIsPlaying_517 = false;

function NanaLeoningIlocanoNarratorTogglePlay_517() {
  nanaLeoningIsPlaying_517
    ? nanaLeoningAudio_517.pause()
    : nanaLeoningAudio_517.play();
}

nanaLeoningAudio_517.onplaying = () => {
  nanaLeoningIsPlaying_517 = true;
  nanaLeoningSvg_517.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nanaLeoningAudio_517.onpause = nanaLeoningAudio_517.onended = () => {
  nanaLeoningIsPlaying_517 = false;
  nanaLeoningSvg_517.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const narratorAudio_518 = document.getElementById("NarratorAVoicePro__audio");
const narratorSvg_518 = document.getElementById("NarratorAVoicePro__svg");
let narratorIsPlaying_518 = false;

function NarratorAVoiceProTogglePlay_518() {
  narratorIsPlaying_518 ? narratorAudio_518.pause() : narratorAudio_518.play();
}

narratorAudio_518.onplaying = () => {
  narratorIsPlaying_518 = true;
  narratorSvg_518.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

narratorAudio_518.onpause = narratorAudio_518.onended = () => {
  narratorIsPlaying_518 = false;
  narratorSvg_518.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nassimAudio_519 = document.getElementById(
  "NassimCorporateMultilingual__audio"
);
const nassimSvg_519 = document.getElementById(
  "NassimCorporateMultilingual__svg"
);
let nassimIsPlaying_519 = false;

function NassimCorporateMultilingualTogglePlay_519() {
  nassimIsPlaying_519 ? nassimAudio_519.pause() : nassimAudio_519.play();
}

nassimAudio_519.onplaying = () => {
  nassimIsPlaying_519 = true;
  nassimSvg_519.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nassimAudio_519.onpause = nassimAudio_519.onended = () => {
  nassimIsPlaying_519 = false;
  nassimSvg_519.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const natashaAudio_520 = document.getElementById(
  "NatashaGentleMeditation__audio"
);
const natashaSvg_520 = document.getElementById("NatashaGentleMeditation__svg");
let natashaIsPlaying_520 = false;

function NatashaGentleMeditationTogglePlay_520() {
  natashaIsPlaying_520 ? natashaAudio_520.pause() : natashaAudio_520.play();
}

natashaAudio_520.onplaying = () => {
  natashaIsPlaying_520 = true;
  natashaSvg_520.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

natashaAudio_520.onpause = natashaAudio_520.onended = () => {
  natashaIsPlaying_520 = false;
  natashaSvg_520.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const natashaBalancedAudio_521 = document.getElementById(
  "NatashaBalancedNarrator__audio"
);
const natashaBalancedSvg_521 = document.getElementById(
  "NatashaBalancedNarrator__svg"
);
let natashaBalancedIsPlaying_521 = false;

function NatashaBalancedNarratorTogglePlay_521() {
  natashaBalancedIsPlaying_521
    ? natashaBalancedAudio_521.pause()
    : natashaBalancedAudio_521.play();
}

natashaBalancedAudio_521.onplaying = () => {
  natashaBalancedIsPlaying_521 = true;
  natashaBalancedSvg_521.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

natashaBalancedAudio_521.onpause = natashaBalancedAudio_521.onended = () => {
  natashaBalancedIsPlaying_521 = false;
  natashaBalancedSvg_521.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const natashaCalmAudio_522 = document.getElementById("NatashaCalmGuide__audio");
const natashaCalmSvg_522 = document.getElementById("NatashaCalmGuide__svg");
let natashaCalmIsPlaying_522 = false;

function NatashaCalmGuideTogglePlay_522() {
  natashaCalmIsPlaying_522
    ? natashaCalmAudio_522.pause()
    : natashaCalmAudio_522.play();
}

natashaCalmAudio_522.onplaying = () => {
  natashaCalmIsPlaying_522 = true;
  natashaCalmSvg_522.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

natashaCalmAudio_522.onpause = natashaCalmAudio_522.onended = () => {
  natashaCalmIsPlaying_522 = false;
  natashaCalmSvg_522.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nathanielAudio_523 = document.getElementById(
  "NathanielCustomerCarePro__audio"
);
const nathanielSvg_523 = document.getElementById(
  "NathanielCustomerCarePro__svg"
);
let nathanielIsPlaying_523 = false;

function NathanielCustomerCareProTogglePlay_523() {
  nathanielIsPlaying_523
    ? nathanielAudio_523.pause()
    : nathanielAudio_523.play();
}

nathanielAudio_523.onplaying = () => {
  nathanielIsPlaying_523 = true;
  nathanielSvg_523.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nathanielAudio_523.onpause = nathanielAudio_523.onended = () => {
  nathanielIsPlaying_523 = false;
  nathanielSvg_523.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nathanielGravitasAudio_524 = document.getElementById(
  "NathanielBritishGravitas__audio"
);
const nathanielGravitasSvg_524 = document.getElementById(
  "NathanielBritishGravitas__svg"
);
let nathanielGravitasIsPlaying_524 = false;

function NathanielBritishGravitasTogglePlay_524() {
  nathanielGravitasIsPlaying_524
    ? nathanielGravitasAudio_524.pause()
    : nathanielGravitasAudio_524.play();
}

nathanielGravitasAudio_524.onplaying = () => {
  nathanielGravitasIsPlaying_524 = true;
  nathanielGravitasSvg_524.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nathanielGravitasAudio_524.onpause = nathanielGravitasAudio_524.onended =
  () => {
    nathanielGravitasIsPlaying_524 = false;
    nathanielGravitasSvg_524.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
  };

const nayvaAudio_525 = document.getElementById("NayvaAudiobookNarrator__audio");
const nayvaSvg_525 = document.getElementById("NayvaAudiobookNarrator__svg");
let nayvaIsPlaying_525 = false;

function NayvaAudiobookNarratorTogglePlay_525() {
  nayvaIsPlaying_525 ? nayvaAudio_525.pause() : nayvaAudio_525.play();
}

nayvaAudio_525.onplaying = () => {
  nayvaIsPlaying_525 = true;
  nayvaSvg_525.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nayvaAudio_525.onpause = nayvaAudio_525.onended = () => {
  nayvaIsPlaying_525 = false;
  nayvaSvg_525.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nayvaNarrativeAudio_526 = document.getElementById(
  "NayvaNarrativeVoice__audio"
);
const nayvaNarrativeSvg_526 = document.getElementById(
  "NayvaNarrativeVoice__svg"
);
let nayvaNarrativeIsPlaying_526 = false;

function NayvaNarrativeVoiceTogglePlay_526() {
  nayvaNarrativeIsPlaying_526
    ? nayvaNarrativeAudio_526.pause()
    : nayvaNarrativeAudio_526.play();
}

nayvaNarrativeAudio_526.onplaying = () => {
  nayvaNarrativeIsPlaying_526 = true;
  nayvaNarrativeSvg_526.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nayvaNarrativeAudio_526.onpause = nayvaNarrativeAudio_526.onended = () => {
  nayvaNarrativeIsPlaying_526 = false;
  nayvaNarrativeSvg_526.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nedAudio_527 = document.getElementById("NedFitnessCoach__audio");
const nedSvg_527 = document.getElementById("NedFitnessCoach__svg");
let nedIsPlaying_527 = false;

function NedFitnessCoachTogglePlay_527() {
  nedIsPlaying_527 ? nedAudio_527.pause() : nedAudio_527.play();
}

nedAudio_527.onplaying = () => {
  nedIsPlaying_527 = true;
  nedSvg_527.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nedAudio_527.onpause = nedAudio_527.onended = () => {
  nedIsPlaying_527 = false;
  nedSvg_527.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const neelAudio_528 = document.getElementById("NeelExpressiveNarrator__audio");
const neelSvg_528 = document.getElementById("NeelExpressiveNarrator__svg");
let neelIsPlaying_528 = false;

function NeelExpressiveNarratorTogglePlay_528() {
  neelIsPlaying_528 ? neelAudio_528.pause() : neelAudio_528.play();
}

neelAudio_528.onplaying = () => {
  neelIsPlaying_528 = true;
  neelSvg_528.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

neelAudio_528.onpause = neelAudio_528.onended = () => {
  neelIsPlaying_528 = false;
  neelSvg_528.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nichaliaAudio_529 = document.getElementById(
  "NichaliaSweetNarrator__audio"
);
const nichaliaSvg_529 = document.getElementById("NichaliaSweetNarrator__svg");
let nichaliaIsPlaying_529 = false;

function NichaliaSweetNarratorTogglePlay_529() {
  nichaliaIsPlaying_529 ? nichaliaAudio_529.pause() : nichaliaAudio_529.play();
}

nichaliaAudio_529.onplaying = () => {
  nichaliaIsPlaying_529 = true;
  nichaliaSvg_529.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nichaliaAudio_529.onpause = nichaliaAudio_529.onended = () => {
  nichaliaIsPlaying_529 = false;
  nichaliaSvg_529.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nichaliaWarmAudio_530 = document.getElementById(
  "NichaliaWarmCompanion__audio"
);
const nichaliaWarmSvg_530 = document.getElementById(
  "NichaliaWarmCompanion__svg"
);
let nichaliaWarmIsPlaying_530 = false;

function NichaliaWarmCompanionTogglePlay_530() {
  nichaliaWarmIsPlaying_530
    ? nichaliaWarmAudio_530.pause()
    : nichaliaWarmAudio_530.play();
}

nichaliaWarmAudio_530.onplaying = () => {
  nichaliaWarmIsPlaying_530 = true;
  nichaliaWarmSvg_530.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nichaliaWarmAudio_530.onpause = nichaliaWarmAudio_530.onended = () => {
  nichaliaWarmIsPlaying_530 = false;
  nichaliaWarmSvg_530.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nicolaAudio_531 = document.getElementById("NicolaItalianNarrator__audio");
const nicolaSvg_531 = document.getElementById("NicolaItalianNarrator__svg");
let nicolaIsPlaying_531 = false;

function NicolaItalianNarratorTogglePlay_531() {
  nicolaIsPlaying_531 ? nicolaAudio_531.pause() : nicolaAudio_531.play();
}

nicolaAudio_531.onplaying = () => {
  nicolaIsPlaying_531 = true;
  nicolaSvg_531.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nicolaAudio_531.onpause = nicolaAudio_531.onended = () => {
  nicolaIsPlaying_531 = false;
  nicolaSvg_531.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nicolasAudio_532 = document.getElementById("NicolasClearNarrator__audio");
const nicolasSvg_532 = document.getElementById("NicolasClearNarrator__svg");
let nicolasIsPlaying_532 = false;

function NicolasClearNarratorTogglePlay_532() {
  nicolasIsPlaying_532 ? nicolasAudio_532.pause() : nicolasAudio_532.play();
}

nicolasAudio_532.onplaying = () => {
  nicolasIsPlaying_532 = true;
  nicolasSvg_532.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nicolasAudio_532.onpause = nicolasAudio_532.onended = () => {
  nicolasIsPlaying_532 = false;
  nicolasSvg_532.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nicolasPetitAudio_533 = document.getElementById(
  "NicolasPetitNarrator__audio"
);
const nicolasPetitSvg_533 = document.getElementById(
  "NicolasPetitNarrator__svg"
);
let nicolasPetitIsPlaying_533 = false;

function NicolasPetitNarratorTogglePlay_533() {
  nicolasPetitIsPlaying_533
    ? nicolasPetitAudio_533.pause()
    : nicolasPetitAudio_533.play();
}

nicolasPetitAudio_533.onplaying = () => {
  nicolasPetitIsPlaying_533 = true;
  nicolasPetitSvg_533.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nicolasPetitAudio_533.onpause = nicolasPetitAudio_533.onended = () => {
  nicolasPetitIsPlaying_533 = false;
  nicolasPetitSvg_533.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nikitaAudio_534 = document.getElementById("NikitaYouthfulHindi__audio");
const nikitaSvg_534 = document.getElementById("NikitaYouthfulHindi__svg");
let nikitaIsPlaying_534 = false;

function NikitaYouthfulHindiTogglePlay_534() {
  nikitaIsPlaying_534 ? nikitaAudio_534.pause() : nikitaAudio_534.play();
}

nikitaAudio_534.onplaying = () => {
  nikitaIsPlaying_534 = true;
  nikitaSvg_534.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nikitaAudio_534.onpause = nikitaAudio_534.onended = () => {
  nikitaIsPlaying_534 = false;
  nikitaSvg_534.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nilaAudio_535 = document.getElementById("NilaSmoothTamilNarrator__audio");
const nilaSvg_535 = document.getElementById("NilaSmoothTamilNarrator__svg");
let nilaIsPlaying_535 = false;

function NilaSmoothTamilNarratorTogglePlay_535() {
  nilaIsPlaying_535 ? nilaAudio_535.pause() : nilaAudio_535.play();
}

nilaAudio_535.onplaying = () => {
  nilaIsPlaying_535 = true;
  nilaSvg_535.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nilaAudio_535.onpause = nilaAudio_535.onended = () => {
  nilaIsPlaying_535 = false;
  nilaSvg_535.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const nilaWarmAudio_536 = document.getElementById(
  "NilaWarmExpressiveTamil__audio"
);
const nilaWarmSvg_536 = document.getElementById("NilaWarmExpressiveTamil__svg");
let nilaWarmIsPlaying_536 = false;

function NilaWarmExpressiveTamilTogglePlay_536() {
  nilaWarmIsPlaying_536 ? nilaWarmAudio_536.pause() : nilaWarmAudio_536.play();
}

nilaWarmAudio_536.onplaying = () => {
  nilaWarmIsPlaying_536 = true;
  nilaWarmSvg_536.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

nilaWarmAudio_536.onpause = nilaWarmAudio_536.onended = () => {
  nilaWarmIsPlaying_536 = false;
  nilaWarmSvg_536.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ninoskaAudio_537 = document.getElementById(
  "NinoskaFriendlyLatAmSpanish__audio"
);
const ninoskaSvg_537 = document.getElementById(
  "NinoskaFriendlyLatAmSpanish__svg"
);
let ninoskaIsPlaying_537 = false;

function NinoskaFriendlyLatAmSpanishTogglePlay_537() {
  ninoskaIsPlaying_537 ? ninoskaAudio_537.pause() : ninoskaAudio_537.play();
}

ninoskaAudio_537.onplaying = () => {
  ninoskaIsPlaying_537 = true;
  ninoskaSvg_537.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ninoskaAudio_537.onpause = ninoskaAudio_537.onended = () => {
  ninoskaIsPlaying_537 = false;
  ninoskaSvg_537.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const noelAudio_538 = document.getElementById("NoelLatinNarrator__audio");
const noelSvg_538 = document.getElementById("NoelLatinNarrator__svg");
let noelIsPlaying_538 = false;

function NoelLatinNarratorTogglePlay_538() {
  noelIsPlaying_538 ? noelAudio_538.pause() : noelAudio_538.play();
}

noelAudio_538.onplaying = () => {
  noelIsPlaying_538 = true;
  noelSvg_538.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

noelAudio_538.onpause = noelAudio_538.onended = () => {
  noelIsPlaying_538 = false;
  noelSvg_538.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const norahAudio_539 = document.getElementById("NorahWarmLatinaVoice__audio");
const norahSvg_539 = document.getElementById("NorahWarmLatinaVoice__svg");
let norahIsPlaying_539 = false;

function NorahWarmLatinaVoiceTogglePlay_539() {
  norahIsPlaying_539 ? norahAudio_539.pause() : norahAudio_539.play();
}

norahAudio_539.onplaying = () => {
  norahIsPlaying_539 = true;
  norahSvg_539.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

norahAudio_539.onpause = norahAudio_539.onended = () => {
  norahIsPlaying_539 = false;
  norahSvg_539.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const novaAudio_540 = document.getElementById("NovaSupportiveCounselor__audio");
const novaSvg_540 = document.getElementById("NovaSupportiveCounselor__svg");
let novaIsPlaying_540 = false;

function NovaSupportiveCounselorTogglePlay_540() {
  novaIsPlaying_540 ? novaAudio_540.pause() : novaAudio_540.play();
}

novaAudio_540.onplaying = () => {
  novaIsPlaying_540 = true;
  novaSvg_540.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

novaAudio_540.onpause = novaAudio_540.onended = () => {
  novaIsPlaying_540 = false;
  novaSvg_540.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const oliverAudio_541 = document.getElementById("OliverRefinedBritish__audio");
const oliverSvg_541 = document.getElementById("OliverRefinedBritish__svg");
let oliverIsPlaying_541 = false;

function OliverRefinedBritishTogglePlay_541() {
  oliverIsPlaying_541 ? oliverAudio_541.pause() : oliverAudio_541.play();
}

oliverAudio_541.onplaying = () => {
  oliverIsPlaying_541 = true;
  oliverSvg_541.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

oliverAudio_541.onpause = oliverAudio_541.onended = () => {
  oliverIsPlaying_541 = false;
  oliverSvg_541.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const oliverVoiceAudio_542 = document.getElementById(
  "OliverConversationalGuide__audio"
);
const oliverVoiceSvg_542 = document.getElementById(
  "OliverConversationalGuide__svg"
);
let oliverVoiceIsPlaying_542 = false;

function OliverConversationalGuideTogglePlay_542() {
  oliverVoiceIsPlaying_542
    ? oliverVoiceAudio_542.pause()
    : oliverVoiceAudio_542.play();
}

oliverVoiceAudio_542.onplaying = () => {
  oliverVoiceIsPlaying_542 = true;
  oliverVoiceSvg_542.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

oliverVoiceAudio_542.onpause = oliverVoiceAudio_542.onended = () => {
  oliverVoiceIsPlaying_542 = false;
  oliverVoiceSvg_542.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ondrejAudio_543 = document.getElementById("OndrejCzechNarrator__audio");
const ondrejSvg_543 = document.getElementById("OndrejCzechNarrator__svg");
let ondrejIsPlaying_543 = false;

function OndrejCzechNarratorTogglePlay_543() {
  ondrejIsPlaying_543 ? ondrejAudio_543.pause() : ondrejAudio_543.play();
}

ondrejAudio_543.onplaying = () => {
  ondrejIsPlaying_543 = true;
  ondrejSvg_543.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ondrejAudio_543.onpause = ondrejAudio_543.onended = () => {
  ondrejIsPlaying_543 = false;
  ondrejSvg_543.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const onildoAudio_544 = document.getElementById(
  "OnildoBrazilianStoryteller__audio"
);
const onildoSvg_544 = document.getElementById(
  "OnildoBrazilianStoryteller__svg"
);
let onildoIsPlaying_544 = false;

function OnildoBrazilianStorytellerTogglePlay_544() {
  onildoIsPlaying_544 ? onildoAudio_544.pause() : onildoAudio_544.play();
}

onildoAudio_544.onplaying = () => {
  onildoIsPlaying_544 = true;
  onildoSvg_544.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

onildoAudio_544.onpause = onildoAudio_544.onended = () => {
  onildoIsPlaying_544 = false;
  onildoSvg_544.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
             l11.54 6.347a1.125 1.125 0 0 1 0 1.972
             l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const oracleXAudio_545 = document.getElementById(
  "OracleXPropheticVoice__audio"
);
const oracleXSvg_545 = document.getElementById("OracleXPropheticVoice__svg");
let oracleXIsPlaying_545 = false;

function OracleXPropheticVoiceTogglePlay_545() {
  oracleXIsPlaying_545 ? oracleXAudio_545.pause() : oracleXAudio_545.play();
}

oracleXAudio_545.onplaying = () => {
  oracleXIsPlaying_545 = true;
  oracleXSvg_545.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

oracleXAudio_545.onpause = oracleXAudio_545.onended = () => {
  oracleXIsPlaying_545 = false;
  oracleXSvg_545.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const otaniAudio_546 = document.getElementById("OtaniNarrativePresence__audio");
const otaniSvg_546 = document.getElementById("OtaniNarrativePresence__svg");
let otaniIsPlaying_546 = false;

function OtaniNarrativePresenceTogglePlay_546() {
  otaniIsPlaying_546 ? otaniAudio_546.pause() : otaniAudio_546.play();
}

otaniAudio_546.onplaying = () => {
  otaniIsPlaying_546 = true;
  otaniSvg_546.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

otaniAudio_546.onpause = otaniAudio_546.onended = () => {
  otaniIsPlaying_546 = false;
  otaniSvg_546.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ottoAudio_547 = document.getElementById(
  "OttoExcitedGermanNeighbor__audio"
);
const ottoSvg_547 = document.getElementById("OttoExcitedGermanNeighbor__svg");
let ottoIsPlaying_547 = false;

function OttoExcitedGermanNeighborTogglePlay_547() {
  ottoIsPlaying_547 ? ottoAudio_547.pause() : ottoAudio_547.play();
}

ottoAudio_547.onplaying = () => {
  ottoIsPlaying_547 = true;
  ottoSvg_547.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ottoAudio_547.onpause = ottoAudio_547.onended = () => {
  ottoIsPlaying_547 = false;
  ottoSvg_547.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ottoCharacterAudio_548 = document.getElementById(
  "OttoCheerfulCaricature__audio"
);
const ottoCharacterSvg_548 = document.getElementById(
  "OttoCheerfulCaricature__svg"
);
let ottoCharacterIsPlaying_548 = false;

function OttoCheerfulCaricatureTogglePlay_548() {
  ottoCharacterIsPlaying_548
    ? ottoCharacterAudio_548.pause()
    : ottoCharacterAudio_548.play();
}

ottoCharacterAudio_548.onplaying = () => {
  ottoCharacterIsPlaying_548 = true;
  ottoCharacterSvg_548.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ottoCharacterAudio_548.onpause = ottoCharacterAudio_548.onended = () => {
  ottoCharacterIsPlaying_548 = false;
  ottoCharacterSvg_548.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const oxleyAudio_549 = document.getElementById(
  "OxleySinisterMastermind__audio"
);
const oxleySvg_549 = document.getElementById("OxleySinisterMastermind__svg");
let oxleyIsPlaying_549 = false;

function OxleySinisterMastermindTogglePlay_549() {
  oxleyIsPlaying_549 ? oxleyAudio_549.pause() : oxleyAudio_549.play();
}

oxleyAudio_549.onplaying = () => {
  oxleyIsPlaying_549 = true;
  oxleySvg_549.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

oxleyAudio_549.onpause = oxleyAudio_549.onended = () => {
  oxleyIsPlaying_549 = false;
  oxleySvg_549.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const panduAudio_550 = document.getElementById("PanduInnocentCompanion__audio");
const panduSvg_550 = document.getElementById("PanduInnocentCompanion__svg");
let panduIsPlaying_550 = false;

function PanduInnocentCompanionTogglePlay_550() {
  panduIsPlaying_550 ? panduAudio_550.pause() : panduAudio_550.play();
}

panduAudio_550.onplaying = () => {
  panduIsPlaying_550 = true;
  panduSvg_550.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

panduAudio_550.onpause = panduAudio_550.onended = () => {
  panduIsPlaying_550 = false;
  panduSvg_550.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const parkerAudio_551 = document.getElementById(
  "ParkerProfessionalBroadcaster__audio"
);
const parkerSvg_551 = document.getElementById(
  "ParkerProfessionalBroadcaster__svg"
);
let parkerIsPlaying_551 = false;

function ParkerProfessionalBroadcasterTogglePlay_551() {
  parkerIsPlaying_551 ? parkerAudio_551.pause() : parkerAudio_551.play();
}

parkerAudio_551.onplaying = () => {
  parkerIsPlaying_551 = true;
  parkerSvg_551.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

parkerAudio_551.onpause = parkerAudio_551.onended = () => {
  parkerIsPlaying_551 = false;
  parkerSvg_551.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const patrickAudio_552 = document.getElementById(
  "PatrickIrishStoryteller__audio"
);
const patrickSvg_552 = document.getElementById("PatrickIrishStoryteller__svg");
let patrickIsPlaying_552 = false;

function PatrickIrishStorytellerTogglePlay_552() {
  patrickIsPlaying_552 ? patrickAudio_552.pause() : patrickAudio_552.play();
}

patrickAudio_552.onplaying = () => {
  patrickIsPlaying_552 = true;
  patrickSvg_552.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

patrickAudio_552.onpause = patrickAudio_552.onended = () => {
  patrickIsPlaying_552 = false;
  patrickSvg_552.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const patrickGermanAudio_553 = document.getElementById(
  "PatrickGermanStoryteller__audio"
);
const patrickGermanSvg_553 = document.getElementById(
  "PatrickGermanStoryteller__svg"
);
let patrickGermanIsPlaying_553 = false;

function PatrickGermanStorytellerTogglePlay_553() {
  patrickGermanIsPlaying_553
    ? patrickGermanAudio_553.pause()
    : patrickGermanAudio_553.play();
}

patrickGermanAudio_553.onplaying = () => {
  patrickGermanIsPlaying_553 = true;
  patrickGermanSvg_553.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

patrickGermanAudio_553.onpause = patrickGermanAudio_553.onended = () => {
  patrickGermanIsPlaying_553 = false;
  patrickGermanSvg_553.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const patrickIntlAudio_554 = document.getElementById(
  "PatrickGlobalNarrator__audio"
);
const patrickIntlSvg_554 = document.getElementById(
  "PatrickGlobalNarrator__svg"
);
let patrickIntlIsPlaying_554 = false;

function PatrickGlobalNarratorTogglePlay_554() {
  patrickIntlIsPlaying_554
    ? patrickIntlAudio_554.pause()
    : patrickIntlAudio_554.play();
}

patrickIntlAudio_554.onplaying = () => {
  patrickIntlIsPlaying_554 = true;
  patrickIntlSvg_554.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

patrickIntlAudio_554.onpause = patrickIntlAudio_554.onended = () => {
  patrickIntlIsPlaying_554 = false;
  patrickIntlSvg_554.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const paulineAudio_555 = document.getElementById(
  "PaulineAussieNarrator__audio"
);
const paulineSvg_555 = document.getElementById("PaulineAussieNarrator__svg");
let paulineIsPlaying_555 = false;

function PaulineAussieNarratorTogglePlay_555() {
  paulineIsPlaying_555 ? paulineAudio_555.pause() : paulineAudio_555.play();
}

paulineAudio_555.onplaying = () => {
  paulineIsPlaying_555 = true;
  paulineSvg_555.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

paulineAudio_555.onpause = paulineAudio_555.onended = () => {
  paulineIsPlaying_555 = false;
  paulineSvg_555.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const pawelAudio_556 = document.getElementById("PawelPolishVoice__audio");
const pawelSvg_556 = document.getElementById("PawelPolishVoice__svg");
let pawelIsPlaying_556 = false;

function PawelPolishVoiceTogglePlay_556() {
  pawelIsPlaying_556 ? pawelAudio_556.pause() : pawelAudio_556.play();
}

pawelAudio_556.onplaying = () => {
  pawelIsPlaying_556 = true;
  pawelSvg_556.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

pawelAudio_556.onpause = pawelAudio_556.onended = () => {
  pawelIsPlaying_556 = false;
  pawelSvg_556.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const peterAudio_557 = document.getElementById(
  "PeterFriendlyYoungVoice__audio"
);
const peterSvg_557 = document.getElementById("PeterFriendlyYoungVoice__svg");
let peterIsPlaying_557 = false;

function PeterFriendlyYoungVoiceTogglePlay_557() {
  peterIsPlaying_557 ? peterAudio_557.pause() : peterAudio_557.play();
}

peterAudio_557.onplaying = () => {
  peterIsPlaying_557 = true;
  peterSvg_557.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

peterAudio_557.onpause = peterAudio_557.onended = () => {
  peterIsPlaying_557 = false;
  peterSvg_557.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const peterConfidentAudio_558 = document.getElementById(
  "PeterConfidentNarrator__audio"
);
const peterConfidentSvg_558 = document.getElementById(
  "PeterConfidentNarrator__svg"
);
let peterConfidentIsPlaying_558 = false;

function PeterConfidentNarratorTogglePlay_558() {
  peterConfidentIsPlaying_558
    ? peterConfidentAudio_558.pause()
    : peterConfidentAudio_558.play();
}

peterConfidentAudio_558.onplaying = () => {
  peterConfidentIsPlaying_558 = true;
  peterConfidentSvg_558.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

peterConfidentAudio_558.onpause = peterConfidentAudio_558.onended = () => {
  peterConfidentIsPlaying_558 = false;
  peterConfidentSvg_558.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const peterHartlappAudio_559 = document.getElementById(
  "PeterHartlappProGermanVoice__audio"
);
const peterHartlappSvg_559 = document.getElementById(
  "PeterHartlappProGermanVoice__svg"
);
let peterHartlappIsPlaying_559 = false;

function PeterHartlappProGermanVoiceTogglePlay_559() {
  peterHartlappIsPlaying_559
    ? peterHartlappAudio_559.pause()
    : peterHartlappAudio_559.play();
}

peterHartlappAudio_559.onplaying = () => {
  peterHartlappIsPlaying_559 = true;
  peterHartlappSvg_559.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

peterHartlappAudio_559.onpause = peterHartlappAudio_559.onended = () => {
  peterHartlappIsPlaying_559 = false;
  peterHartlappSvg_559.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const peterOwenAudio_560 = document.getElementById(
  "PeterOwenFactualNarrator__audio"
);
const peterOwenSvg_560 = document.getElementById(
  "PeterOwenFactualNarrator__svg"
);
let peterOwenIsPlaying_560 = false;

function PeterOwenFactualNarratorTogglePlay_560() {
  peterOwenIsPlaying_560
    ? peterOwenAudio_560.pause()
    : peterOwenAudio_560.play();
}

peterOwenAudio_560.onplaying = () => {
  peterOwenIsPlaying_560 = true;
  peterOwenSvg_560.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

peterOwenAudio_560.onpause = peterOwenAudio_560.onended = () => {
  peterOwenIsPlaying_560 = false;
  peterOwenSvg_560.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const peterVoiceAudio_561 = document.getElementById(
  "PeterConversationalPro__audio"
);
const peterVoiceSvg_561 = document.getElementById(
  "PeterConversationalPro__svg"
);
let peterVoiceIsPlaying_561 = false;

function PeterConversationalProTogglePlay_561() {
  peterVoiceIsPlaying_561
    ? peterVoiceAudio_561.pause()
    : peterVoiceAudio_561.play();
}

peterVoiceAudio_561.onplaying = () => {
  peterVoiceIsPlaying_561 = true;
  peterVoiceSvg_561.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

peterVoiceAudio_561.onpause = peterVoiceAudio_561.onended = () => {
  peterVoiceIsPlaying_561 = false;
  peterVoiceSvg_561.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const piperAudio_562 = document.getElementById("PiperYouthfulNarrator__audio");
const piperSvg_562 = document.getElementById("PiperYouthfulNarrator__svg");
let piperIsPlaying_562 = false;

function PiperYouthfulNarratorTogglePlay_562() {
  piperIsPlaying_562 ? piperAudio_562.pause() : piperAudio_562.play();
}

piperAudio_562.onplaying = () => {
  piperIsPlaying_562 = true;
  piperSvg_562.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

piperAudio_562.onpause = piperAudio_562.onended = () => {
  piperIsPlaying_562 = false;
  piperSvg_562.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const pocholoAudio_563 = document.getElementById("PocholoDynamicPromo__audio");
const pocholoSvg_563 = document.getElementById("PocholoDynamicPromo__svg");
let pocholoIsPlaying_563 = false;

function PocholoDynamicPromoTogglePlay_563() {
  pocholoIsPlaying_563 ? pocholoAudio_563.pause() : pocholoAudio_563.play();
}

pocholoAudio_563.onplaying = () => {
  pocholoIsPlaying_563 = true;
  pocholoSvg_563.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

pocholoAudio_563.onpause = pocholoAudio_563.onended = () => {
  pocholoIsPlaying_563 = false;
  pocholoSvg_563.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const pochologyAudio_564 = document.getElementById(
  "PochologyEmpatheticVoice__audio"
);
const pochologySvg_564 = document.getElementById(
  "PochologyEmpatheticVoice__svg"
);
let pochologyIsPlaying_564 = false;

function PochologyEmpatheticVoiceTogglePlay_564() {
  pochologyIsPlaying_564
    ? pochologyAudio_564.pause()
    : pochologyAudio_564.play();
}

pochologyAudio_564.onplaying = () => {
  pochologyIsPlaying_564 = true;
  pochologySvg_564.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

pochologyAudio_564.onpause = pochologyAudio_564.onended = () => {
  pochologyIsPlaying_564 = false;
  pochologySvg_564.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const prakashAudio_565 = document.getElementById("PrakashWarmNarrator__audio");
const prakashSvg_565 = document.getElementById("PrakashWarmNarrator__svg");
let prakashIsPlaying_565 = false;

function PrakashWarmNarratorTogglePlay_565() {
  prakashIsPlaying_565 ? prakashAudio_565.pause() : prakashAudio_565.play();
}

prakashAudio_565.onplaying = () => {
  prakashIsPlaying_565 = true;
  prakashSvg_565.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

prakashAudio_565.onpause = prakashAudio_565.onended = () => {
  prakashIsPlaying_565 = false;
  prakashSvg_565.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const pratimaAudio_566 = document.getElementById(
  "PratimaCasualHindiVoice__audio"
);
const pratimaSvg_566 = document.getElementById("PratimaCasualHindiVoice__svg");
let pratimaIsPlaying_566 = false;

function PratimaCasualHindiVoiceTogglePlay_566() {
  pratimaIsPlaying_566 ? pratimaAudio_566.pause() : pratimaAudio_566.play();
}

pratimaAudio_566.onplaying = () => {
  pratimaIsPlaying_566 = true;
  pratimaSvg_566.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

pratimaAudio_566.onpause = pratimaAudio_566.onended = () => {
  pratimaIsPlaying_566 = false;
  pratimaSvg_566.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const fizzAudio_567 = document.getElementById(
  "PrinzPrickligFizzWhisper__audio"
);
const fizzSvg_567 = document.getElementById("PrinzPrickligFizzWhisper__svg");
let fizzIsPlaying_567 = false;

function PrinzPrickligFizzWhisperTogglePlay_567() {
  fizzIsPlaying_567 ? fizzAudio_567.pause() : fizzAudio_567.play();
}

fizzAudio_567.onplaying = () => {
  fizzIsPlaying_567 = true;
  fizzSvg_567.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

fizzAudio_567.onpause = fizzAudio_567.onended = () => {
  fizzIsPlaying_567 = false;
  fizzSvg_567.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const priyankaAudio_568 = document.getElementById(
  "PriyankaLateNightNarrator__audio"
);
const priyankaSvg_568 = document.getElementById(
  "PriyankaLateNightNarrator__svg"
);
let priyankaIsPlaying_568 = false;

function PriyankaLateNightNarratorTogglePlay_568() {
  priyankaIsPlaying_568 ? priyankaAudio_568.pause() : priyankaAudio_568.play();
}

priyankaAudio_568.onplaying = () => {
  priyankaIsPlaying_568 = true;
  priyankaSvg_568.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

priyankaAudio_568.onpause = priyankaAudio_568.onended = () => {
  priyankaIsPlaying_568 = false;
  priyankaSvg_568.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const narratorAudio_569 = document.getElementById(
  "ProNarratorVoiceMaster__audio"
);
const narratorSvg_569 = document.getElementById("ProNarratorVoiceMaster__svg");
let narratorIsPlaying_569 = false;

function ProNarratorVoiceMasterTogglePlay_569() {
  narratorIsPlaying_569 ? narratorAudio_569.pause() : narratorAudio_569.play();
}

narratorAudio_569.onplaying = () => {
  narratorIsPlaying_569 = true;
  narratorSvg_569.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

narratorAudio_569.onpause = narratorAudio_569.onended = () => {
  narratorIsPlaying_569 = false;
  narratorSvg_569.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const mandrakeAudio_570 = document.getElementById(
  "ProfMandrakeSardonicWit__audio"
);
const mandrakeSvg_570 = document.getElementById("ProfMandrakeSardonicWit__svg");
let mandrakeIsPlaying_570 = false;

function ProfMandrakeSardonicWitTogglePlay_570() {
  mandrakeIsPlaying_570 ? mandrakeAudio_570.pause() : mandrakeAudio_570.play();
}

mandrakeAudio_570.onplaying = () => {
  mandrakeIsPlaying_570 = true;
  mandrakeSvg_570.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

mandrakeAudio_570.onpause = mandrakeAudio_570.onended = () => {
  mandrakeIsPlaying_570 = false;
  mandrakeSvg_570.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const putriAudio_571 = document.getElementById("PutriElegantNarrator__audio");
const putriSvg_571 = document.getElementById("PutriElegantNarrator__svg");
let putriIsPlaying_571 = false;

function PutriElegantNarratorTogglePlay_571() {
  putriIsPlaying_571 ? putriAudio_571.pause() : putriAudio_571.play();
}

putriAudio_571.onplaying = () => {
  putriIsPlaying_571 = true;
  putriSvg_571.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

putriAudio_571.onpause = putriAudio_571.onended = () => {
  putriIsPlaying_571 = false;
  putriSvg_571.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const radioAdAudio_572 = document.getElementById("RadioAdVoicePower__audio");
const radioAdSvg_572 = document.getElementById("RadioAdVoicePower__svg");
let radioAdIsPlaying_572 = false;

function RadioAdVoicePowerTogglePlay_572() {
  radioAdIsPlaying_572 ? radioAdAudio_572.pause() : radioAdAudio_572.play();
}

radioAdAudio_572.onplaying = () => {
  radioAdIsPlaying_572 = true;
  radioAdSvg_572.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

radioAdAudio_572.onpause = radioAdAudio_572.onended = () => {
  radioAdIsPlaying_572 = false;
  radioAdSvg_572.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const rahulAudio_573 = document.getElementById(
  "RahulEnergeticVoiceBoost__audio"
);
const rahulSvg_573 = document.getElementById("RahulEnergeticVoiceBoost__svg");
let rahulIsPlaying_573 = false;

function RahulEnergeticVoiceBoostTogglePlay_573() {
  rahulIsPlaying_573 ? rahulAudio_573.pause() : rahulAudio_573.play();
}

rahulAudio_573.onplaying = () => {
  rahulIsPlaying_573 = true;
  rahulSvg_573.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

rahulAudio_573.onpause = rahulAudio_573.onended = () => {
  rahulIsPlaying_573 = false;
  rahulSvg_573.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const rajeshAudio_574 = document.getElementById(
  "RajeshBritishIndianVoice__audio"
);
const rajeshSvg_574 = document.getElementById("RajeshBritishIndianVoice__svg");
let rajeshIsPlaying_574 = false;

function RajeshBritishIndianVoiceTogglePlay_574() {
  rajeshIsPlaying_574 ? rajeshAudio_574.pause() : rajeshAudio_574.play();
}

rajeshAudio_574.onplaying = () => {
  rajeshIsPlaying_574 = true;
  rajeshSvg_574.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

rajeshAudio_574.onpause = rajeshAudio_574.onended = () => {
  rajeshIsPlaying_574 = false;
  rajeshSvg_574.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const rajuAudio_575 = document.getElementById(
  "RajuCustomerCareCompanion__audio"
);
const rajuSvg_575 = document.getElementById("RajuCustomerCareCompanion__svg");
let rajuIsPlaying_575 = false;

function RajuCustomerCareCompanionTogglePlay_575() {
  rajuIsPlaying_575 ? rajuAudio_575.pause() : rajuAudio_575.play();
}

rajuAudio_575.onplaying = () => {
  rajuIsPlaying_575 = true;
  rajuSvg_575.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

rajuAudio_575.onpause = rajuAudio_575.onended = () => {
  rajuIsPlaying_575 = false;
  rajuSvg_575.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const rajuRelatableAudio_576 = document.getElementById(
  "RajuRelatableCompanion__audio"
);
const rajuRelatableSvg_576 = document.getElementById(
  "RajuRelatableCompanion__svg"
);
let rajuRelatableIsPlaying_576 = false;

function RajuRelatableCompanionTogglePlay_576() {
  rajuRelatableIsPlaying_576
    ? rajuRelatableAudio_576.pause()
    : rajuRelatableAudio_576.play();
}

rajuRelatableAudio_576.onplaying = () => {
  rajuRelatableIsPlaying_576 = true;
  rajuRelatableSvg_576.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

rajuRelatableAudio_576.onpause = rajuRelatableAudio_576.onended = () => {
  rajuRelatableIsPlaying_576 = false;
  rajuRelatableSvg_576.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ramaaAudio_577 = document.getElementById(
  "RamaaEnergeticTamilVoice__audio"
);
const ramaaSvg_577 = document.getElementById("RamaaEnergeticTamilVoice__svg");
let ramaaIsPlaying_577 = false;

function RamaaEnergeticTamilVoiceTogglePlay_577() {
  ramaaIsPlaying_577 ? ramaaAudio_577.pause() : ramaaAudio_577.play();
}

ramaaAudio_577.onplaying = () => {
  ramaaIsPlaying_577 = true;
  ramaaSvg_577.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ramaaAudio_577.onpause = ramaaAudio_577.onended = () => {
  ramaaIsPlaying_577 = false;
  ramaaSvg_577.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ramaaConfidentAudio_578 = document.getElementById(
  "RamaaConfidentTamilHost__audio"
);
const ramaaConfidentSvg_578 = document.getElementById(
  "RamaaConfidentTamilHost__svg"
);
let ramaaConfidentIsPlaying_578 = false;

function RamaaConfidentTamilHostTogglePlay_578() {
  ramaaConfidentIsPlaying_578
    ? ramaaConfidentAudio_578.pause()
    : ramaaConfidentAudio_578.play();
}

ramaaConfidentAudio_578.onplaying = () => {
  ramaaConfidentIsPlaying_578 = true;
  ramaaConfidentSvg_578.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ramaaConfidentAudio_578.onpause = ramaaConfidentAudio_578.onended = () => {
  ramaaConfidentIsPlaying_578 = false;
  ramaaConfidentSvg_578.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ranbirAudio_579 = document.getElementById(
  "RanbirConversationalGuide__audio"
);
const ranbirSvg_579 = document.getElementById("RanbirConversationalGuide__svg");
let ranbirIsPlaying_579 = false;

function RanbirConversationalGuideTogglePlay_579() {
  ranbirIsPlaying_579 ? ranbirAudio_579.pause() : ranbirAudio_579.play();
}

ranbirAudio_579.onplaying = () => {
  ranbirIsPlaying_579 = true;
  ranbirSvg_579.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ranbirAudio_579.onpause = ranbirAudio_579.onended = () => {
  ranbirIsPlaying_579 = false;
  ranbirSvg_579.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ranbirWarmAudio_580 = document.getElementById(
  "RanbirWarmFriendlyVoice__audio"
);
const ranbirWarmSvg_580 = document.getElementById(
  "RanbirWarmFriendlyVoice__svg"
);
let ranbirWarmIsPlaying_580 = false;

function RanbirWarmFriendlyVoiceTogglePlay_580() {
  ranbirWarmIsPlaying_580
    ? ranbirWarmAudio_580.pause()
    : ranbirWarmAudio_580.play();
}

ranbirWarmAudio_580.onplaying = () => {
  ranbirWarmIsPlaying_580 = true;
  ranbirWarmSvg_580.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ranbirWarmAudio_580.onpause = ranbirWarmAudio_580.onended = () => {
  ranbirWarmIsPlaying_580 = false;
  ranbirWarmSvg_580.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const rangaAudio_581 = document.getElementById(
  "RangaAuthoritativeHindiVoice__audio"
);
const rangaSvg_581 = document.getElementById(
  "RangaAuthoritativeHindiVoice__svg"
);
let rangaIsPlaying_581 = false;

function RangaAuthoritativeHindiVoiceTogglePlay_581() {
  rangaIsPlaying_581 ? rangaAudio_581.pause() : rangaAudio_581.play();
}

rangaAudio_581.onplaying = () => {
  rangaIsPlaying_581 = true;
  rangaSvg_581.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

rangaAudio_581.onpause = rangaAudio_581.onended = () => {
  rangaIsPlaying_581 = false;
  rangaSvg_581.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const redGlassesAudio_582 = document.getElementById(
  "RedGlassesFriendlyPro__audio"
);
const redGlassesSvg_582 = document.getElementById("RedGlassesFriendlyPro__svg");
let redGlassesIsPlaying_582 = false;

function RedGlassesFriendlyProTogglePlay_582() {
  redGlassesIsPlaying_582
    ? redGlassesAudio_582.pause()
    : redGlassesAudio_582.play();
}

redGlassesAudio_582.onplaying = () => {
  redGlassesIsPlaying_582 = true;
  redGlassesSvg_582.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

redGlassesAudio_582.onpause = redGlassesAudio_582.onended = () => {
  redGlassesIsPlaying_582 = false;
  redGlassesSvg_582.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const reganAudio_583 = document.getElementById(
  "ReganNeutralPolishVoice__audio"
);
const reganSvg_583 = document.getElementById("ReganNeutralPolishVoice__svg");
let reganIsPlaying_583 = false;

function ReganNeutralPolishVoiceTogglePlay_583() {
  reganIsPlaying_583 ? reganAudio_583.pause() : reganAudio_583.play();
}

reganAudio_583.onplaying = () => {
  reganIsPlaying_583 = true;
  reganSvg_583.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

reganAudio_583.onpause = reganAudio_583.onended = () => {
  reganIsPlaying_583 = false;
  reganSvg_583.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const reginaAudio_584 = document.getElementById(
  "ReginaProfessionalNarrator__audio"
);
const reginaSvg_584 = document.getElementById(
  "ReginaProfessionalNarrator__svg"
);
let reginaIsPlaying_584 = false;

function ReginaProfessionalNarratorTogglePlay_584() {
  reginaIsPlaying_584 ? reginaAudio_584.pause() : reginaAudio_584.play();
}

reginaAudio_584.onplaying = () => {
  reginaIsPlaying_584 = true;
  reginaSvg_584.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

reginaAudio_584.onpause = reginaAudio_584.onended = () => {
  reginaIsPlaying_584 = false;
  reginaSvg_584.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const reginaldAudio_585 = document.getElementById(
  "ReginaldSinisterVoice__audio"
);
const reginaldSvg_585 = document.getElementById("ReginaldSinisterVoice__svg");
let reginaldIsPlaying_585 = false;

function ReginaldSinisterVoiceTogglePlay_585() {
  reginaldIsPlaying_585 ? reginaldAudio_585.pause() : reginaldAudio_585.play();
}

reginaldAudio_585.onplaying = () => {
  reginaldIsPlaying_585 = true;
  reginaldSvg_585.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

reginaldAudio_585.onpause = reginaldAudio_585.onended = () => {
  reginaldIsPlaying_585 = false;
  reginaldSvg_585.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const retroAudio_586 = document.getElementById("RetroRadioManClassic__audio");
const retroSvg_586 = document.getElementById("RetroRadioManClassic__svg");
let retroIsPlaying_586 = false;

function RetroRadioManClassicTogglePlay_586() {
  retroIsPlaying_586 ? retroAudio_586.pause() : retroAudio_586.play();
}

retroAudio_586.onplaying = () => {
  retroIsPlaying_586 = true;
  retroSvg_586.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

retroAudio_586.onpause = retroAudio_586.onended = () => {
  retroIsPlaying_586 = false;
  retroSvg_586.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const revaAudio_587 = document.getElementById("RevaHindiTrustedVoice__audio");
const revaSvg_587 = document.getElementById("RevaHindiTrustedVoice__svg");
let revaIsPlaying_587 = false;

function RevaHindiTrustedVoiceTogglePlay_587() {
  revaIsPlaying_587 ? revaAudio_587.pause() : revaAudio_587.play();
}

revaAudio_587.onplaying = () => {
  revaIsPlaying_587 = true;
  revaSvg_587.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

revaAudio_587.onpause = revaAudio_587.onended = () => {
  revaIsPlaying_587 = false;
  revaSvg_587.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const rickAudio_588 = document.getElementById("RickGrittyNarrator__audio");
const rickSvg_588 = document.getElementById("RickGrittyNarrator__svg");
let rickIsPlaying_588 = false;

function RickGrittyNarratorTogglePlay_588() {
  rickIsPlaying_588 ? rickAudio_588.pause() : rickAudio_588.play();
}

rickAudio_588.onplaying = () => {
  rickIsPlaying_588 = true;
  rickSvg_588.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

rickAudio_588.onpause = rickAudio_588.onended = () => {
  rickIsPlaying_588 = false;
  rickSvg_588.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ritaAudio_589 = document.getElementById("RitaBrazilianSunnyVoice__audio");
const ritaSvg_589 = document.getElementById("RitaBrazilianSunnyVoice__svg");
let ritaIsPlaying_589 = false;

function RitaBrazilianSunnyVoiceTogglePlay_589() {
  ritaIsPlaying_589 ? ritaAudio_589.pause() : ritaAudio_589.play();
}

ritaAudio_589.onplaying = () => {
  ritaIsPlaying_589 = true;
  ritaSvg_589.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ritaAudio_589.onpause = ritaAudio_589.onended = () => {
  ritaIsPlaying_589 = false;
  ritaSvg_589.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const riyaAudio_590 = document.getElementById("RiyaHindiConversational__audio");
const riyaSvg_590 = document.getElementById("RiyaHindiConversational__svg");
let riyaIsPlaying_590 = false;

function RiyaHindiConversationalTogglePlay_590() {
  riyaIsPlaying_590 ? riyaAudio_590.pause() : riyaAudio_590.play();
}

riyaAudio_590.onplaying = () => {
  riyaIsPlaying_590 = true;
  riyaSvg_590.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

riyaAudio_590.onpause = riyaAudio_590.onended = () => {
  riyaIsPlaying_590 = false;
  riyaSvg_590.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const robAudio_591 = document.getElementById("RobRoughVoiceEdge__audio");
const robSvg_591 = document.getElementById("RobRoughVoiceEdge__svg");
let robIsPlaying_591 = false;

function RobRoughVoiceEdgeTogglePlay_591() {
  robIsPlaying_591 ? robAudio_591.pause() : robAudio_591.play();
}

robAudio_591.onplaying = () => {
  robIsPlaying_591 = true;
  robSvg_591.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

robAudio_591.onpause = robAudio_591.onended = () => {
  robIsPlaying_591 = false;
  robSvg_591.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const robertAudio_592 = document.getElementById(
  "RobertBusinessNarrator__audio"
);
const robertSvg_592 = document.getElementById("RobertBusinessNarrator__svg");
let robertIsPlaying_592 = false;

function RobertBusinessNarratorTogglePlay_592() {
  robertIsPlaying_592 ? robertAudio_592.pause() : robertAudio_592.play();
}

robertAudio_592.onplaying = () => {
  robertIsPlaying_592 = true;
  robertSvg_592.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

robertAudio_592.onpause = robertAudio_592.onended = () => {
  robertIsPlaying_592 = false;
  robertSvg_592.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const robertRobAudio_593 = document.getElementById(
  "RobertRobSteadyNarrator__audio"
);
const robertRobSvg_593 = document.getElementById(
  "RobertRobSteadyNarrator__svg"
);
let robertRobIsPlaying_593 = false;

function RobertRobSteadyNarratorTogglePlay_593() {
  robertRobIsPlaying_593
    ? robertRobAudio_593.pause()
    : robertRobAudio_593.play();
}

robertRobAudio_593.onplaying = () => {
  robertRobIsPlaying_593 = true;
  robertRobSvg_593.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

robertRobAudio_593.onpause = robertRobAudio_593.onended = () => {
  robertRobIsPlaying_593 = false;
  robertRobSvg_593.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ronAudio_594 = document.getElementById("RonMabuhayNarrativeHeart__audio");
const ronSvg_594 = document.getElementById("RonMabuhayNarrativeHeart__svg");
let ronIsPlaying_594 = false;

function RonMabuhayNarrativeHeartTogglePlay_594() {
  ronIsPlaying_594 ? ronAudio_594.pause() : ronAudio_594.play();
}

ronAudio_594.onplaying = () => {
  ronIsPlaying_594 = true;
  ronSvg_594.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ronAudio_594.onpause = ronAudio_594.onended = () => {
  ronIsPlaying_594 = false;
  ronSvg_594.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const roohiAudio_595 = document.getElementById("RoohiMeditativeGuide__audio");
const roohiSvg_595 = document.getElementById("RoohiMeditativeGuide__svg");
let roohiIsPlaying_595 = false;

function RoohiMeditativeGuideTogglePlay_595() {
  roohiIsPlaying_595 ? roohiAudio_595.pause() : roohiAudio_595.play();
}

roohiAudio_595.onplaying = () => {
  roohiIsPlaying_595 = true;
  roohiSvg_595.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

roohiAudio_595.onpause = roohiAudio_595.onended = () => {
  roohiIsPlaying_595 = false;
  roohiSvg_595.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const roryAudio_596 = document.getElementById("RoryIrishNarrativeCharm__audio");
const rorySvg_596 = document.getElementById("RoryIrishNarrativeCharm__svg");
let roryIsPlaying_596 = false;

function RoryIrishNarrativeCharmTogglePlay_596() {
  roryIsPlaying_596 ? roryAudio_596.pause() : roryAudio_596.play();
}

roryAudio_596.onplaying = () => {
  roryIsPlaying_596 = true;
  rorySvg_596.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

roryAudio_596.onpause = roryAudio_596.onended = () => {
  roryIsPlaying_596 = false;
  rorySvg_596.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const rudraAudio_597 = document.getElementById(
  "RudraSuspenseHorrorVoice__audio"
);
const rudraSvg_597 = document.getElementById("RudraSuspenseHorrorVoice__svg");
let rudraIsPlaying_597 = false;

function RudraSuspenseHorrorVoiceTogglePlay_597() {
  rudraIsPlaying_597 ? rudraAudio_597.pause() : rudraAudio_597.play();
}

rudraAudio_597.onplaying = () => {
  rudraIsPlaying_597 = true;
  rudraSvg_597.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

rudraAudio_597.onpause = rudraAudio_597.onended = () => {
  rudraIsPlaying_597 = false;
  rudraSvg_597.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ruhaanAudio_598 = document.getElementById(
  "RuhaanHindiNarrationVoice__audio"
);
const ruhaanSvg_598 = document.getElementById("RuhaanHindiNarrationVoice__svg");
let ruhaanIsPlaying_598 = false;

function RuhaanHindiNarrationVoiceTogglePlay_598() {
  ruhaanIsPlaying_598 ? ruhaanAudio_598.pause() : ruhaanAudio_598.play();
}

ruhaanAudio_598.onplaying = () => {
  ruhaanIsPlaying_598 = true;
  ruhaanSvg_598.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ruhaanAudio_598.onpause = ruhaanAudio_598.onended = () => {
  ruhaanIsPlaying_598 = false;
  ruhaanSvg_598.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ruhaanNeutralAudio_599 = document.getElementById(
  "RuhaanNeutralNarrator__audio"
);
const ruhaanNeutralSvg_599 = document.getElementById(
  "RuhaanNeutralNarrator__svg"
);
let ruhaanNeutralIsPlaying_599 = false;

function RuhaanNeutralNarratorTogglePlay_599() {
  ruhaanNeutralIsPlaying_599
    ? ruhaanNeutralAudio_599.pause()
    : ruhaanNeutralAudio_599.play();
}

ruhaanNeutralAudio_599.onplaying = () => {
  ruhaanNeutralIsPlaying_599 = true;
  ruhaanNeutralSvg_599.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ruhaanNeutralAudio_599.onpause = ruhaanNeutralAudio_599.onended = () => {
  ruhaanNeutralIsPlaying_599 = false;
  ruhaanNeutralSvg_599.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const ryanKurkAudio_600 = document.getElementById(
  "RyanKurkDynamicVoice__audio"
);
const ryanKurkSvg_600 = document.getElementById("RyanKurkDynamicVoice__svg");
let ryanKurkIsPlaying_600 = false;

function RyanKurkDynamicVoiceTogglePlay_600() {
  ryanKurkIsPlaying_600 ? ryanKurkAudio_600.pause() : ryanKurkAudio_600.play();
}

ryanKurkAudio_600.onplaying = () => {
  ryanKurkIsPlaying_600 = true;
  ryanKurkSvg_600.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

ryanKurkAudio_600.onpause = ryanKurkAudio_600.onended = () => {
  ryanKurkIsPlaying_600 = false;
  ryanKurkSvg_600.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const saanuAudio_601 = document.getElementById("SaanuSoothingNarrator__audio");
const saanuSvg_601 = document.getElementById("SaanuSoothingNarrator__svg");
let saanuIsPlaying_601 = false;

function SaanuSoothingNarratorTogglePlay_601() {
  saanuIsPlaying_601 ? saanuAudio_601.pause() : saanuAudio_601.play();
}

saanuAudio_601.onplaying = () => {
  saanuIsPlaying_601 = true;
  saanuSvg_601.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

saanuAudio_601.onpause = saanuAudio_601.onended = () => {
  saanuIsPlaying_601 = false;
  saanuSvg_601.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sabineAudio_602 = document.getElementById("SabineLivelyNarrator__audio");
const sabineSvg_602 = document.getElementById("SabineLivelyNarrator__svg");
let sabineIsPlaying_602 = false;

function SabineLivelyNarratorTogglePlay_602() {
  sabineIsPlaying_602 ? sabineAudio_602.pause() : sabineAudio_602.play();
}

sabineAudio_602.onplaying = () => {
  sabineIsPlaying_602 = true;
  sabineSvg_602.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sabineAudio_602.onpause = sabineAudio_602.onended = () => {
  sabineIsPlaying_602 = false;
  sabineSvg_602.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sagarAudio_603 = document.getElementById("SagarNationalNarrator__audio");
const sagarSvg_603 = document.getElementById("SagarNationalNarrator__svg");
let sagarIsPlaying_603 = false;

function SagarNationalNarratorTogglePlay_603() {
  sagarIsPlaying_603 ? sagarAudio_603.pause() : sagarAudio_603.play();
}

sagarAudio_603.onplaying = () => {
  sagarIsPlaying_603 = true;
  sagarSvg_603.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sagarAudio_603.onpause = sagarAudio_603.onended = () => {
  sagarIsPlaying_603 = false;
  sagarSvg_603.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sairaAudio_604 = document.getElementById(
  "SairaCasualDigitalBuddy__audio"
);
const sairaSvg_604 = document.getElementById("SairaCasualDigitalBuddy__svg");
let sairaIsPlaying_604 = false;

function SairaCasualDigitalBuddyTogglePlay_604() {
  sairaIsPlaying_604 ? sairaAudio_604.pause() : sairaAudio_604.play();
}

sairaAudio_604.onplaying = () => {
  sairaIsPlaying_604 = true;
  sairaSvg_604.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sairaAudio_604.onpause = sairaAudio_604.onended = () => {
  sairaIsPlaying_604 = false;
  sairaSvg_604.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const samAudio_605 = document.getElementById("SamSupportAndStory__audio");
const samSvg_605 = document.getElementById("SamSupportAndStory__svg");
let samIsPlaying_605 = false;

function SamSupportAndStoryTogglePlay_605() {
  samIsPlaying_605 ? samAudio_605.pause() : samAudio_605.play();
}

samAudio_605.onplaying = () => {
  samIsPlaying_605 = true;
  samSvg_605.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

samAudio_605.onpause = samAudio_605.onended = () => {
  samIsPlaying_605 = false;
  samSvg_605.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const samV2Audio_606 = document.getElementById("SamCalmNarratorV2__audio");
const samV2Svg_606 = document.getElementById("SamCalmNarratorV2__svg");
let samV2IsPlaying_606 = false;

function SamCalmNarratorV2TogglePlay_606() {
  samV2IsPlaying_606 ? samV2Audio_606.pause() : samV2Audio_606.play();
}

samV2Audio_606.onplaying = () => {
  samV2IsPlaying_606 = true;
  samV2Svg_606.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

samV2Audio_606.onpause = samV2Audio_606.onended = () => {
  samV2IsPlaying_606 = false;
  samV2Svg_606.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const samantaAudio_607 = document.getElementById(
  "SamantaItalianHeartVoice__audio"
);
const samantaSvg_607 = document.getElementById("SamantaItalianHeartVoice__svg");
let samantaIsPlaying_607 = false;

function SamantaItalianHeartVoiceTogglePlay_607() {
  samantaIsPlaying_607 ? samantaAudio_607.pause() : samantaAudio_607.play();
}

samantaAudio_607.onplaying = () => {
  samantaIsPlaying_607 = true;
  samantaSvg_607.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

samantaAudio_607.onpause = samantaAudio_607.onended = () => {
  samantaIsPlaying_607 = false;
  samantaSvg_607.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const samaraAudio_608 = document.getElementById("SamaraXVelvetEdge__audio");
const samaraSvg_608 = document.getElementById("SamaraXVelvetEdge__svg");
let samaraIsPlaying_608 = false;

function SamaraXVelvetEdgeTogglePlay_608() {
  samaraIsPlaying_608 ? samaraAudio_608.pause() : samaraAudio_608.play();
}

samaraAudio_608.onplaying = () => {
  samaraIsPlaying_608 = true;
  samaraSvg_608.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

samaraAudio_608.onpause = samaraAudio_608.onended = () => {
  samaraIsPlaying_608 = false;
  samaraSvg_608.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const samiAudio_609 = document.getElementById("SamiItalianElegance__audio");
const samiSvg_609 = document.getElementById("SamiItalianElegance__svg");
let samiIsPlaying_609 = false;

function SamiItalianEleganceTogglePlay_609() {
  samiIsPlaying_609 ? samiAudio_609.pause() : samiAudio_609.play();
}

samiAudio_609.onplaying = () => {
  samiIsPlaying_609 = true;
  samiSvg_609.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

samiAudio_609.onpause = samiAudio_609.onended = () => {
  samiIsPlaying_609 = false;
  samiSvg_609.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const samiAnchorAudio_610 = document.getElementById(
  "SamiItalianAnchorVoice__audio"
);
const samiAnchorSvg_610 = document.getElementById(
  "SamiItalianAnchorVoice__svg"
);
let samiAnchorIsPlaying_610 = false;

function SamiItalianAnchorVoiceTogglePlay_610() {
  samiAnchorIsPlaying_610
    ? samiAnchorAudio_610.pause()
    : samiAnchorAudio_610.play();
}

samiAnchorAudio_610.onplaying = () => {
  samiAnchorIsPlaying_610 = true;
  samiAnchorSvg_610.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

samiAnchorAudio_610.onpause = samiAnchorAudio_610.onended = () => {
  samiAnchorIsPlaying_610 = false;
  samiAnchorSvg_610.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sanaAudio_611 = document.getElementById("SanaGentleNarrator__audio");
const sanaSvg_611 = document.getElementById("SanaGentleNarrator__svg");
let sanaIsPlaying_611 = false;

function SanaGentleNarratorTogglePlay_611() {
  sanaIsPlaying_611 ? sanaAudio_611.pause() : sanaAudio_611.play();
}

sanaAudio_611.onplaying = () => {
  sanaIsPlaying_611 = true;
  sanaSvg_611.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sanaAudio_611.onpause = sanaAudio_611.onended = () => {
  sanaIsPlaying_611 = false;
  sanaSvg_611.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sandraAudio_612 = document.getElementById("SandraMarketingExpert__audio");
const sandraSvg_612 = document.getElementById("SandraMarketingExpert__svg");
let sandraIsPlaying_612 = false;

function SandraMarketingExpertTogglePlay_612() {
  sandraIsPlaying_612 ? sandraAudio_612.pause() : sandraAudio_612.play();
}

sandraAudio_612.onplaying = () => {
  sandraIsPlaying_612 = true;
  sandraSvg_612.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sandraAudio_612.onpause = sandraAudio_612.onended = () => {
  sandraIsPlaying_612 = false;
  sandraSvg_612.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sannaAudio_613 = document.getElementById(
  "SannaHartfieldSassySwede__audio"
);
const sannaSvg_613 = document.getElementById("SannaHartfieldSassySwede__svg");
let sannaIsPlaying_613 = false;

function SannaHartfieldSassySwedeTogglePlay_613() {
  sannaIsPlaying_613 ? sannaAudio_613.pause() : sannaAudio_613.play();
}

sannaAudio_613.onplaying = () => {
  sannaIsPlaying_613 = true;
  sannaSvg_613.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sannaAudio_613.onpause = sannaAudio_613.onended = () => {
  sannaIsPlaying_613 = false;
  sannaSvg_613.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sannaCasualAudio_614 = document.getElementById(
  "SannaHartfieldSwedishCasual__audio"
);
const sannaCasualSvg_614 = document.getElementById(
  "SannaHartfieldSwedishCasual__svg"
);
let sannaCasualIsPlaying_614 = false;

function SannaHartfieldSwedishCasualTogglePlay_614() {
  sannaCasualIsPlaying_614
    ? sannaCasualAudio_614.pause()
    : sannaCasualAudio_614.play();
}

sannaCasualAudio_614.onplaying = () => {
  sannaCasualIsPlaying_614 = true;
  sannaCasualSvg_614.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sannaCasualAudio_614.onpause = sannaCasualAudio_614.onended = () => {
  sannaCasualIsPlaying_614 = false;
  sannaCasualSvg_614.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sannaNarratorAudio_615 = document.getElementById(
  "SannaHartfieldSwedishNarrator__audio"
);
const sannaNarratorSvg_615 = document.getElementById(
  "SannaHartfieldSwedishNarrator__svg"
);
let sannaNarratorIsPlaying_615 = false;

function SannaHartfieldSwedishNarratorTogglePlay_615() {
  sannaNarratorIsPlaying_615
    ? sannaNarratorAudio_615.pause()
    : sannaNarratorAudio_615.play();
}

sannaNarratorAudio_615.onplaying = () => {
  sannaNarratorIsPlaying_615 = true;
  sannaNarratorSvg_615.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sannaNarratorAudio_615.onpause = sannaNarratorAudio_615.onended = () => {
  sannaNarratorIsPlaying_615 = false;
  sannaNarratorSvg_615.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const santiagoAudio_616 = document.getElementById(
  "SantiagoMendezNarrator__audio"
);
const santiagoSvg_616 = document.getElementById("SantiagoMendezNarrator__svg");
let santiagoIsPlaying_616 = false;

function SantiagoMendezNarratorTogglePlay_616() {
  santiagoIsPlaying_616 ? santiagoAudio_616.pause() : santiagoAudio_616.play();
}

santiagoAudio_616.onplaying = () => {
  santiagoIsPlaying_616 = true;
  santiagoSvg_616.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

santiagoAudio_616.onpause = santiagoAudio_616.onended = () => {
  santiagoIsPlaying_616 = false;
  santiagoSvg_616.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const saraMartinAudio_617 = document.getElementById(
  "SaraMartinEmpathicVoice__audio"
);
const saraMartinSvg_617 = document.getElementById(
  "SaraMartinEmpathicVoice__svg"
);
let saraMartinIsPlaying_617 = false;

function SaraMartinEmpathicVoiceTogglePlay_617() {
  saraMartinIsPlaying_617
    ? saraMartinAudio_617.pause()
    : saraMartinAudio_617.play();
}

saraMartinAudio_617.onplaying = () => {
  saraMartinIsPlaying_617 = true;
  saraMartinSvg_617.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

saraMartinAudio_617.onpause = saraMartinAudio_617.onended = () => {
  saraMartinIsPlaying_617 = false;
  saraMartinSvg_617.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sarahAudio_618 = document.getElementById(
  "SarahClearFriendlyNarrator__audio"
);
const sarahSvg_618 = document.getElementById("SarahClearFriendlyNarrator__svg");
let sarahIsPlaying_618 = false;

function SarahClearFriendlyNarratorTogglePlay_618() {
  sarahIsPlaying_618 ? sarahAudio_618.pause() : sarahAudio_618.play();
}

sarahAudio_618.onplaying = () => {
  sarahIsPlaying_618 = true;
  sarahSvg_618.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sarahAudio_618.onpause = sarahAudio_618.onended = () => {
  sarahIsPlaying_618 = false;
  sarahSvg_618.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sawyerAudio_619 = document.getElementById(
  "SawyerBusinessNarrator__audio"
);
const sawyerSvg_619 = document.getElementById("SawyerBusinessNarrator__svg");
let sawyerIsPlaying_619 = false;

function SawyerBusinessNarratorTogglePlay_619() {
  sawyerIsPlaying_619 ? sawyerAudio_619.pause() : sawyerAudio_619.play();
}

sawyerAudio_619.onplaying = () => {
  sawyerIsPlaying_619 = true;
  sawyerSvg_619.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sawyerAudio_619.onpause = sawyerAudio_619.onended = () => {
  sawyerIsPlaying_619 = false;
  sawyerSvg_619.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const scheilaAudio_620 = document.getElementById("ScheilaLatinNarrator__audio");
const scheilaSvg_620 = document.getElementById("ScheilaLatinNarrator__svg");
let scheilaIsPlaying_620 = false;

function ScheilaLatinNarratorTogglePlay_620() {
  scheilaIsPlaying_620 ? scheilaAudio_620.pause() : scheilaAudio_620.play();
}

scheilaAudio_620.onplaying = () => {
  scheilaIsPlaying_620 = true;
  scheilaSvg_620.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

scheilaAudio_620.onpause = scheilaAudio_620.onended = () => {
  scheilaIsPlaying_620 = false;
  scheilaSvg_620.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const georgeAudio_621 = document.getElementById(
  "ScreamingGeorgeUnleashed__audio"
);
const georgeSvg_621 = document.getElementById("ScreamingGeorgeUnleashed__svg");
let georgeIsPlaying_621 = false;

function ScreamingGeorgeUnleashedTogglePlay_621() {
  georgeIsPlaying_621 ? georgeAudio_621.pause() : georgeAudio_621.play();
}

georgeAudio_621.onplaying = () => {
  georgeIsPlaying_621 = true;
  georgeSvg_621.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

georgeAudio_621.onpause = georgeAudio_621.onended = () => {
  georgeIsPlaying_621 = false;
  georgeSvg_621.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const serafinaAudio_622 = document.getElementById(
  "SerafinaPlayfulEnchantress__audio"
);
const serafinaSvg_622 = document.getElementById(
  "SerafinaPlayfulEnchantress__svg"
);
let serafinaIsPlaying_622 = false;

function SerafinaPlayfulEnchantressTogglePlay_622() {
  serafinaIsPlaying_622 ? serafinaAudio_622.pause() : serafinaAudio_622.play();
}

serafinaAudio_622.onplaying = () => {
  serafinaIsPlaying_622 = true;
  serafinaSvg_622.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

serafinaAudio_622.onpause = serafinaAudio_622.onended = () => {
  serafinaIsPlaying_622 = false;
  serafinaSvg_622.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const shakuntalaAudio_623 = document.getElementById(
  "ShakuntalaExpressiveVoice__audio"
);
const shakuntalaSvg_623 = document.getElementById(
  "ShakuntalaExpressiveVoice__svg"
);
let shakuntalaIsPlaying_623 = false;

function ShakuntalaExpressiveVoiceTogglePlay_623() {
  shakuntalaIsPlaying_623
    ? shakuntalaAudio_623.pause()
    : shakuntalaAudio_623.play();
}

shakuntalaAudio_623.onplaying = () => {
  shakuntalaIsPlaying_623 = true;
  shakuntalaSvg_623.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

shakuntalaAudio_623.onpause = shakuntalaAudio_623.onended = () => {
  shakuntalaIsPlaying_623 = false;
  shakuntalaSvg_623.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const shaunAudio_624 = document.getElementById("ShaunBritishGentleman__audio");
const shaunSvg_624 = document.getElementById("ShaunBritishGentleman__svg");
let shaunIsPlaying_624 = false;

function ShaunBritishGentlemanTogglePlay_624() {
  shaunIsPlaying_624 ? shaunAudio_624.pause() : shaunAudio_624.play();
}

shaunAudio_624.onplaying = () => {
  shaunIsPlaying_624 = true;
  shaunSvg_624.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

shaunAudio_624.onpause = shaunAudio_624.onended = () => {
  shaunIsPlaying_624 = false;
  shaunSvg_624.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const shaunCompanionAudio_625 = document.getElementById(
  "ShaunConversationalCompanion__audio"
);
const shaunCompanionSvg_625 = document.getElementById(
  "ShaunConversationalCompanion__svg"
);
let shaunCompanionIsPlaying_625 = false;

function ShaunConversationalCompanionTogglePlay_625() {
  shaunCompanionIsPlaying_625
    ? shaunCompanionAudio_625.pause()
    : shaunCompanionAudio_625.play();
}

shaunCompanionAudio_625.onplaying = () => {
  shaunCompanionIsPlaying_625 = true;
  shaunCompanionSvg_625.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

shaunCompanionAudio_625.onpause = shaunCompanionAudio_625.onended = () => {
  shaunCompanionIsPlaying_625 = false;
  shaunCompanionSvg_625.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const shayneAudio_626 = document.getElementById("ShayneNarratorRJ__audio");
const shayneSvg_626 = document.getElementById("ShayneNarratorRJ__svg");
let shayneIsPlaying_626 = false;

function ShayneNarratorRJTogglePlay_626() {
  shayneIsPlaying_626 ? shayneAudio_626.pause() : shayneAudio_626.play();
}

shayneAudio_626.onplaying = () => {
  shayneIsPlaying_626 = true;
  shayneSvg_626.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

shayneAudio_626.onpause = shayneAudio_626.onended = () => {
  shayneIsPlaying_626 = false;
  shayneSvg_626.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const shelbyAudio_627 = document.getElementById(
  "ShelbySmartConversationalist__audio"
);
const shelbySvg_627 = document.getElementById(
  "ShelbySmartConversationalist__svg"
);
let shelbyIsPlaying_627 = false;

function ShelbySmartConversationalistTogglePlay_627() {
  shelbyIsPlaying_627 ? shelbyAudio_627.pause() : shelbyAudio_627.play();
}

shelbyAudio_627.onplaying = () => {
  shelbyIsPlaying_627 = true;
  shelbySvg_627.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

shelbyAudio_627.onpause = shelbyAudio_627.onended = () => {
  shelbyIsPlaying_627 = false;
  shelbySvg_627.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const shelleyAudio_628 = document.getElementById(
  "ShelleyBritishAuthority__audio"
);
const shelleySvg_628 = document.getElementById("ShelleyBritishAuthority__svg");
let shelleyIsPlaying_628 = false;

function ShelleyBritishAuthorityTogglePlay_628() {
  shelleyIsPlaying_628 ? shelleyAudio_628.pause() : shelleyAudio_628.play();
}

shelleyAudio_628.onplaying = () => {
  shelleyIsPlaying_628 = true;
  shelleySvg_628.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

shelleyAudio_628.onpause = shelleyAudio_628.onended = () => {
  shelleyIsPlaying_628 = false;
  shelleySvg_628.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const shreyAudio_629 = document.getElementById(
  "ShreyDeepNarrativeForce__audio"
);
const shreySvg_629 = document.getElementById("ShreyDeepNarrativeForce__svg");
let shreyIsPlaying_629 = false;

function ShreyDeepNarrativeForceTogglePlay_629() {
  shreyIsPlaying_629 ? shreyAudio_629.pause() : shreyAudio_629.play();
}

shreyAudio_629.onplaying = () => {
  shreyIsPlaying_629 = true;
  shreySvg_629.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

shreyAudio_629.onpause = shreyAudio_629.onended = () => {
  shreyIsPlaying_629 = false;
  shreySvg_629.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const shreyHindiAudio_630 = document.getElementById(
  "ShreyHindiNarrator__audio"
);
const shreyHindiSvg_630 = document.getElementById("ShreyHindiNarrator__svg");
let shreyHindiIsPlaying_630 = false;

function ShreyHindiNarratorTogglePlay_630() {
  shreyHindiIsPlaying_630
    ? shreyHindiAudio_630.pause()
    : shreyHindiAudio_630.play();
}

shreyHindiAudio_630.onplaying = () => {
  shreyHindiIsPlaying_630 = true;
  shreyHindiSvg_630.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

shreyHindiAudio_630.onpause = shreyHindiAudio_630.onended = () => {
  shreyHindiIsPlaying_630 = false;
  shreyHindiSvg_630.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const skarsgardAudio_631 = document.getElementById(
  "SkarsgardLowResonance__audio"
);
const skarsgardSvg_631 = document.getElementById("SkarsgardLowResonance__svg");
let skarsgardIsPlaying_631 = false;

function SkarsgardLowResonanceTogglePlay_631() {
  skarsgardIsPlaying_631
    ? skarsgardAudio_631.pause()
    : skarsgardAudio_631.play();
}

skarsgardAudio_631.onplaying = () => {
  skarsgardIsPlaying_631 = true;
  skarsgardSvg_631.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

skarsgardAudio_631.onpause = skarsgardAudio_631.onended = () => {
  skarsgardIsPlaying_631 = false;
  skarsgardSvg_631.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sohbetAudio_632 = document.getElementById(
  "SohbetAdamiCompanionVoice__audio"
);
const sohbetSvg_632 = document.getElementById("SohbetAdamiCompanionVoice__svg");
let sohbetIsPlaying_632 = false;

function SohbetAdamiCompanionVoiceTogglePlay_632() {
  sohbetIsPlaying_632 ? sohbetAudio_632.pause() : sohbetAudio_632.play();
}

sohbetAudio_632.onplaying = () => {
  sohbetIsPlaying_632 = true;
  sohbetSvg_632.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sohbetAudio_632.onpause = sohbetAudio_632.onended = () => {
  sohbetIsPlaying_632 = false;
  sohbetSvg_632.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const soothingAudio_633 = document.getElementById(
  "SoothingNarratorWhispertone__audio"
);
const soothingSvg_633 = document.getElementById(
  "SoothingNarratorWhispertone__svg"
);
let soothingIsPlaying_633 = false;

function SoothingNarratorWhispertoneTogglePlay_633() {
  soothingIsPlaying_633 ? soothingAudio_633.pause() : soothingAudio_633.play();
}

soothingAudio_633.onplaying = () => {
  soothingIsPlaying_633 = true;
  soothingSvg_633.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

soothingAudio_633.onpause = soothingAudio_633.onended = () => {
  soothingIsPlaying_633 = false;
  soothingSvg_633.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const sophiaAudio_634 = document.getElementById(
  "SophiaYoungAussieVoice__audio"
);
const sophiaSvg_634 = document.getElementById("SophiaYoungAussieVoice__svg");
let sophiaIsPlaying_634 = false;

function SophiaYoungAussieVoiceTogglePlay_634() {
  sophiaIsPlaying_634 ? sophiaAudio_634.pause() : sophiaAudio_634.play();
}

sophiaAudio_634.onplaying = () => {
  sophiaIsPlaying_634 = true;
  sophiaSvg_634.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

sophiaAudio_634.onpause = sophiaAudio_634.onended = () => {
  sophiaIsPlaying_634 = false;
  sophiaSvg_634.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const stefanAudio_635 = document.getElementById(
  "StefanRankRadioNarrator__audio"
);
const stefanSvg_635 = document.getElementById("StefanRankRadioNarrator__svg");
let stefanIsPlaying_635 = false;

function StefanRankRadioNarratorTogglePlay_635() {
  stefanIsPlaying_635 ? stefanAudio_635.pause() : stefanAudio_635.play();
}

stefanAudio_635.onplaying = () => {
  stefanIsPlaying_635 = true;
  stefanSvg_635.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

stefanAudio_635.onpause = stefanAudio_635.onended = () => {
  stefanIsPlaying_635 = false;
  stefanSvg_635.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const stefanosAudio_636 = document.getElementById(
  "StefanosYouthfulNarrator__audio"
);
const stefanosSvg_636 = document.getElementById(
  "StefanosYouthfulNarrator__svg"
);
let stefanosIsPlaying_636 = false;

function StefanosYouthfulNarratorTogglePlay_636() {
  stefanosIsPlaying_636 ? stefanosAudio_636.pause() : stefanosAudio_636.play();
}

stefanosAudio_636.onplaying = () => {
  stefanosIsPlaying_636 = true;
  stefanosSvg_636.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

stefanosAudio_636.onpause = stefanosAudio_636.onended = () => {
  stefanosIsPlaying_636 = false;
  stefanosSvg_636.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const stevenAudio_637 = document.getElementById(
  "StevenBusinessNarrator__audio"
);
const stevenSvg_637 = document.getElementById("StevenBusinessNarrator__svg");
let stevenIsPlaying_637 = false;

function StevenBusinessNarratorTogglePlay_637() {
  stevenIsPlaying_637 ? stevenAudio_637.pause() : stevenAudio_637.play();
}

stevenAudio_637.onplaying = () => {
  stevenIsPlaying_637 = true;
  stevenSvg_637.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

stevenAudio_637.onpause = stevenAudio_637.onended = () => {
  stevenIsPlaying_637 = false;
  stevenSvg_637.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const stuartAudio_638 = document.getElementById("StuartEnergeticVoice__audio");
const stuartSvg_638 = document.getElementById("StuartEnergeticVoice__svg");
let stuartIsPlaying_638 = false;

function StuartEnergeticVoiceTogglePlay_638() {
  stuartIsPlaying_638 ? stuartAudio_638.pause() : stuartAudio_638.play();
}

stuartAudio_638.onplaying = () => {
  stuartIsPlaying_638 = true;
  stuartSvg_638.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

stuartAudio_638.onpause = stuartAudio_638.onended = () => {
  stuartIsPlaying_638 = false;
  stuartSvg_638.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const suhaanAudio_639 = document.getElementById("SuhaanDelhiVibe__audio");
const suhaanSvg_639 = document.getElementById("SuhaanDelhiVibe__svg");
let suhaanIsPlaying_639 = false;

function SuhaanDelhiVibeTogglePlay_639() {
  suhaanIsPlaying_639 ? suhaanAudio_639.pause() : suhaanAudio_639.play();
}

suhaanAudio_639.onplaying = () => {
  suhaanIsPlaying_639 = true;
  suhaanSvg_639.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

suhaanAudio_639.onpause = suhaanAudio_639.onended = () => {
  suhaanIsPlaying_639 = false;
  suhaanSvg_639.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const susiAudio_640 = document.getElementById("SusiClearUpliftingGuide__audio");
const susiSvg_640 = document.getElementById("SusiClearUpliftingGuide__svg");
let susiIsPlaying_640 = false;

function SusiClearUpliftingGuideTogglePlay_640() {
  susiIsPlaying_640 ? susiAudio_640.pause() : susiAudio_640.play();
}

susiAudio_640.onplaying = () => {
  susiIsPlaying_640 = true;
  susiSvg_640.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

susiAudio_640.onpause = susiAudio_640.onended = () => {
  susiIsPlaying_640 = false;
  susiSvg_640.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const taraAudio_641 = document.getElementById(
  "TaraExpressiveHindiVoice__audio"
);
const taraSvg_641 = document.getElementById("TaraExpressiveHindiVoice__svg");
let taraIsPlaying_641 = false;

function TaraExpressiveHindiVoiceTogglePlay_641() {
  taraIsPlaying_641 ? taraAudio_641.pause() : taraAudio_641.play();
}

taraAudio_641.onplaying = () => {
  taraIsPlaying_641 = true;
  taraSvg_641.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

taraAudio_641.onpause = taraAudio_641.onended = () => {
  taraIsPlaying_641 = false;
  taraSvg_641.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const tariniAudio_642 = document.getElementById(
  "TariniCheerfulHindiNarrator__audio"
);
const tariniSvg_642 = document.getElementById(
  "TariniCheerfulHindiNarrator__svg"
);
let tariniIsPlaying_642 = false;

function TariniCheerfulHindiNarratorTogglePlay_642() {
  tariniIsPlaying_642 ? tariniAudio_642.pause() : tariniAudio_642.play();
}

tariniAudio_642.onplaying = () => {
  tariniIsPlaying_642 = true;
  tariniSvg_642.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

tariniAudio_642.onpause = tariniAudio_642.onended = () => {
  tariniIsPlaying_642 = false;
  tariniSvg_642.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const tarunAudio_643 = document.getElementById("TarunWarmNarrator__audio");
const tarunSvg_643 = document.getElementById("TarunWarmNarrator__svg");
let tarunIsPlaying_643 = false;

function TarunWarmNarratorTogglePlay_643() {
  tarunIsPlaying_643 ? tarunAudio_643.pause() : tarunAudio_643.play();
}

tarunAudio_643.onplaying = () => {
  tarunIsPlaying_643 = true;
  tarunSvg_643.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

tarunAudio_643.onpause = tarunAudio_643.onended = () => {
  tarunIsPlaying_643 = false;
  tarunSvg_643.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const taylanAudio_644 = document.getElementById(
  "TaylanWarmReflectiveVoice__audio"
);
const taylanSvg_644 = document.getElementById("TaylanWarmReflectiveVoice__svg");
let taylanIsPlaying_644 = false;

function TaylanWarmReflectiveVoiceTogglePlay_644() {
  taylanIsPlaying_644 ? taylanAudio_644.pause() : taylanAudio_644.play();
}

taylanAudio_644.onplaying = () => {
  taylanIsPlaying_644 = true;
  taylanSvg_644.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

taylanAudio_644.onpause = taylanAudio_644.onended = () => {
  taylanIsPlaying_644 = false;
  taylanSvg_644.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const taylanpkrAudio_645 = document.getElementById(
  "TaylanPKRThoughtfulHost__audio"
);
const taylanpkrSvg_645 = document.getElementById(
  "TaylanPKRThoughtfulHost__svg"
);
let taylanpkrIsPlaying_645 = false;

function TaylanPKRThoughtfulHostTogglePlay_645() {
  taylanpkrIsPlaying_645
    ? taylanpkrAudio_645.pause()
    : taylanpkrAudio_645.play();
}

taylanpkrAudio_645.onplaying = () => {
  taylanpkrIsPlaying_645 = true;
  taylanpkrSvg_645.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

taylanpkrAudio_645.onpause = taylanpkrAudio_645.onended = () => {
  taylanpkrIsPlaying_645 = false;
  taylanpkrSvg_645.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const pinkyAudio_646 = document.getElementById("PinkyDubbingPrincess__audio");
const pinkySvg_646 = document.getElementById("PinkyDubbingPrincess__svg");
let pinkyIsPlaying_646 = false;

function PinkyDubbingPrincessTogglePlay_646() {
  pinkyIsPlaying_646 ? pinkyAudio_646.pause() : pinkyAudio_646.play();
}

pinkyAudio_646.onplaying = () => {
  pinkyIsPlaying_646 = true;
  pinkySvg_646.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

pinkyAudio_646.onpause = pinkyAudio_646.onended = () => {
  pinkyIsPlaying_646 = false;
  pinkySvg_646.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const voicemasterAudio_647 = document.getElementById(
  "VoicemasterTagalogIcon__audio"
);
const voicemasterSvg_647 = document.getElementById(
  "VoicemasterTagalogIcon__svg"
);
let voicemasterIsPlaying_647 = false;

function VoicemasterTagalogIconTogglePlay_647() {
  voicemasterIsPlaying_647
    ? voicemasterAudio_647.pause()
    : voicemasterAudio_647.play();
}

voicemasterAudio_647.onplaying = () => {
  voicemasterIsPlaying_647 = true;
  voicemasterSvg_647.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

voicemasterAudio_647.onpause = voicemasterAudio_647.onended = () => {
  voicemasterIsPlaying_647 = false;
  voicemasterSvg_647.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const theoAudio_648 = document.getElementById(
  "TheoWarmIntelligentNarrator__audio"
);
const theoSvg_648 = document.getElementById("TheoWarmIntelligentNarrator__svg");
let theoIsPlaying_648 = false;

function TheoWarmIntelligentNarratorTogglePlay_648() {
  theoIsPlaying_648 ? theoAudio_648.pause() : theoAudio_648.play();
}

theoAudio_648.onplaying = () => {
  theoIsPlaying_648 = true;
  theoSvg_648.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

theoAudio_648.onpause = theoAudio_648.onended = () => {
  theoIsPlaying_648 = false;
  theoSvg_648.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const theoDuclairAudio_649 = document.getElementById(
  "TheoDuclairSouthernStoryteller__audio"
);
const theoDuclairSvg_649 = document.getElementById(
  "TheoDuclairSouthernStoryteller__svg"
);
let theoDuclairIsPlaying_649 = false;

function TheoDuclairSouthernStorytellerTogglePlay_649() {
  theoDuclairIsPlaying_649
    ? theoDuclairAudio_649.pause()
    : theoDuclairAudio_649.play();
}

theoDuclairAudio_649.onplaying = () => {
  theoDuclairIsPlaying_649 = true;
  theoDuclairSvg_649.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

theoDuclairAudio_649.onpause = theoDuclairAudio_649.onended = () => {
  theoDuclairIsPlaying_649 = false;
  theoDuclairSvg_649.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const theosAudio_650 = document.getElementById("TheosRefinedNarrator__audio");
const theosSvg_650 = document.getElementById("TheosRefinedNarrator__svg");
let theosIsPlaying_650 = false;

function TheosRefinedNarratorTogglePlay_650() {
  theosIsPlaying_650 ? theosAudio_650.pause() : theosAudio_650.play();
}

theosAudio_650.onplaying = () => {
  theosIsPlaying_650 = true;
  theosSvg_650.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

theosAudio_650.onpause = theosAudio_650.onended = () => {
  theosIsPlaying_650 = false;
  theosSvg_650.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const thomasAudio_651 = document.getElementById(
  "ThomasInformativeVoice__audio"
);
const thomasSvg_651 = document.getElementById("ThomasInformativeVoice__svg");
let thomasIsPlaying_651 = false;

function ThomasInformativeVoiceTogglePlay_651() {
  thomasIsPlaying_651 ? thomasAudio_651.pause() : thomasAudio_651.play();
}

thomasAudio_651.onplaying = () => {
  thomasIsPlaying_651 = true;
  thomasSvg_651.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

thomasAudio_651.onpause = thomasAudio_651.onended = () => {
  thomasIsPlaying_651 = false;
  thomasSvg_651.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const thomasLouisAudio_652 = document.getElementById(
  "ThomasLouisNarrativeExpert__audio"
);
const thomasLouisSvg_652 = document.getElementById(
  "ThomasLouisNarrativeExpert__svg"
);
let thomasLouisIsPlaying_652 = false;

function ThomasLouisNarrativeExpertTogglePlay_652() {
  thomasLouisIsPlaying_652
    ? thomasLouisAudio_652.pause()
    : thomasLouisAudio_652.play();
}

thomasLouisAudio_652.onplaying = () => {
  thomasLouisIsPlaying_652 = true;
  thomasLouisSvg_652.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

thomasLouisAudio_652.onpause = thomasLouisAudio_652.onended = () => {
  thomasLouisIsPlaying_652 = false;
  thomasLouisSvg_652.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const thorthugoAudio_653 = document.getElementById("ThorthugoEpicVoice__audio");
const thorthugoSvg_653 = document.getElementById("ThorthugoEpicVoice__svg");
let thorthugoIsPlaying_653 = false;

function ThorthugoEpicVoiceTogglePlay_653() {
  thorthugoIsPlaying_653
    ? thorthugoAudio_653.pause()
    : thorthugoAudio_653.play();
}

thorthugoAudio_653.onplaying = () => {
  thorthugoIsPlaying_653 = true;
  thorthugoSvg_653.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

thorthugoAudio_653.onpause = thorthugoAudio_653.onended = () => {
  thorthugoIsPlaying_653 = false;
  thorthugoSvg_653.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const tiffanyAudio_654 = document.getElementById(
  "TiffanyKimGritNarrator__audio"
);
const tiffanySvg_654 = document.getElementById("TiffanyKimGritNarrator__svg");
let tiffanyIsPlaying_654 = false;

function TiffanyKimGritNarratorTogglePlay_654() {
  tiffanyIsPlaying_654 ? tiffanyAudio_654.pause() : tiffanyAudio_654.play();
}

tiffanyAudio_654.onplaying = () => {
  tiffanyIsPlaying_654 = true;
  tiffanySvg_654.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

tiffanyAudio_654.onpause = tiffanyAudio_654.onended = () => {
  tiffanyIsPlaying_654 = false;
  tiffanySvg_654.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const timmyAudio_655 = document.getElementById(
  "TimmyPlayfulCharacterVoice__audio"
);
const timmySvg_655 = document.getElementById("TimmyPlayfulCharacterVoice__svg");
let timmyIsPlaying_655 = false;

function TimmyPlayfulCharacterVoiceTogglePlay_655() {
  timmyIsPlaying_655 ? timmyAudio_655.pause() : timmyAudio_655.play();
}

timmyAudio_655.onplaying = () => {
  timmyIsPlaying_655 = true;
  timmySvg_655.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

timmyAudio_655.onpause = timmyAudio_655.onended = () => {
  timmyIsPlaying_655 = false;
  timmySvg_655.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const tiyaMariaAudio_656 = document.getElementById(
  "TiyaMariaHorrorNarrator__audio"
);
const tiyaMariaSvg_656 = document.getElementById(
  "TiyaMariaHorrorNarrator__svg"
);
let tiyaMariaIsPlaying_656 = false;

function TiyaMariaHorrorNarratorTogglePlay_656() {
  tiyaMariaIsPlaying_656
    ? tiyaMariaAudio_656.pause()
    : tiyaMariaAudio_656.play();
}

tiyaMariaAudio_656.onplaying = () => {
  tiyaMariaIsPlaying_656 = true;
  tiyaMariaSvg_656.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

tiyaMariaAudio_656.onpause = tiyaMariaAudio_656.onended = () => {
  tiyaMariaIsPlaying_656 = false;
  tiyaMariaSvg_656.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const tomMagicAudio_657 = document.getElementById("TomMagicianNarrator__audio");
const tomMagicSvg_657 = document.getElementById("TomMagicianNarrator__svg");
let tomMagicIsPlaying_657 = false;

function TomMagicianNarratorTogglePlay_657() {
  tomMagicIsPlaying_657 ? tomMagicAudio_657.pause() : tomMagicAudio_657.play();
}

tomMagicAudio_657.onplaying = () => {
  tomMagicIsPlaying_657 = true;
  tomMagicSvg_657.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

tomMagicAudio_657.onpause = tomMagicAudio_657.onended = () => {
  tomMagicIsPlaying_657 = false;
  tomMagicSvg_657.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const tomaszAudio_658 = document.getElementById("TomaszTheThinkerVoice__audio");
const tomaszSvg_658 = document.getElementById("TomaszTheThinkerVoice__svg");
let tomaszIsPlaying_658 = false;

function TomaszTheThinkerVoiceTogglePlay_658() {
  tomaszIsPlaying_658 ? tomaszAudio_658.pause() : tomaszAudio_658.play();
}

tomaszAudio_658.onplaying = () => {
  tomaszIsPlaying_658 = true;
  tomaszSvg_658.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

tomaszAudio_658.onpause = tomaszAudio_658.onended = () => {
  tomaszIsPlaying_658 = false;
  tomaszSvg_658.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const tomaszZborekAudio_659 = document.getElementById(
  "TomaszZborekCalmMessenger__audio"
);
const tomaszZborekSvg_659 = document.getElementById(
  "TomaszZborekCalmMessenger__svg"
);
let tomaszZborekIsPlaying_659 = false;

function TomaszZborekCalmMessengerTogglePlay_659() {
  tomaszZborekIsPlaying_659
    ? tomaszZborekAudio_659.pause()
    : tomaszZborekAudio_659.play();
}

tomaszZborekAudio_659.onplaying = () => {
  tomaszZborekIsPlaying_659 = true;
  tomaszZborekSvg_659.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

tomaszZborekAudio_659.onpause = tomaszZborekAudio_659.onended = () => {
  tomaszZborekIsPlaying_659 = false;
  tomaszZborekSvg_659.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const tonyAudio_660 = document.getElementById("TonyNorthernNarrator__audio");
const tonySvg_660 = document.getElementById("TonyNorthernNarrator__svg");
let tonyIsPlaying_660 = false;

function TonyNorthernNarratorTogglePlay_660() {
  tonyIsPlaying_660 ? tonyAudio_660.pause() : tonyAudio_660.play();
}

tonyAudio_660.onplaying = () => {
  tonyIsPlaying_660 = true;
  tonySvg_660.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

tonyAudio_660.onpause = tonyAudio_660.onended = () => {
  tonyIsPlaying_660 = false;
  tonySvg_660.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const torstenAudio_661 = document.getElementById("TorstenRaspyCharmer__audio");
const torstenSvg_661 = document.getElementById("TorstenRaspyCharmer__svg");
let torstenIsPlaying_661 = false;

function TorstenRaspyCharmerTogglePlay_661() {
  torstenIsPlaying_661 ? torstenAudio_661.pause() : torstenAudio_661.play();
}

torstenAudio_661.onplaying = () => {
  torstenIsPlaying_661 = true;
  torstenSvg_661.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

torstenAudio_661.onpause = torstenAudio_661.onended = () => {
  torstenIsPlaying_661 = false;
  torstenSvg_661.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
            l11.54 6.347a1.125 1.125 0 0 1 0 1.972
            l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const trangAudio_662 = document.getElementById("TrangGentleNarrator__audio");
const trangSvg_662 = document.getElementById("TrangGentleNarrator__svg");
let trangIsPlaying_662 = false;

function TrangGentleNarratorTogglePlay_662() {
  trangIsPlaying_662 ? trangAudio_662.pause() : trangAudio_662.play();
}

trangAudio_662.onplaying = () => {
  trangIsPlaying_662 = true;
  trangSvg_662.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

trangAudio_662.onpause = trangAudio_662.onended = () => {
  trangIsPlaying_662 = false;
  trangSvg_662.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const trungAudio_663 = document.getElementById(
  "TrungCahaLaidBackNarrator__audio"
);
const trungSvg_663 = document.getElementById("TrungCahaLaidBackNarrator__svg");
let trungIsPlaying_663 = false;

function TrungCahaLaidBackNarratorTogglePlay_663() {
  trungIsPlaying_663 ? trungAudio_663.pause() : trungAudio_663.play();
}

trungAudio_663.onplaying = () => {
  trungIsPlaying_663 = true;
  trungSvg_663.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

trungAudio_663.onpause = trungAudio_663.onended = () => {
  trungIsPlaying_663 = false;
  trungSvg_663.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const tylerAudio_664 = document.getElementById(
  "TylerKurkAuthenticNarrator__audio"
);
const tylerSvg_664 = document.getElementById("TylerKurkAuthenticNarrator__svg");
let tylerIsPlaying_664 = false;

function TylerKurkAuthenticNarratorTogglePlay_664() {
  tylerIsPlaying_664 ? tylerAudio_664.pause() : tylerAudio_664.play();
}

tylerAudio_664.onplaying = () => {
  tylerIsPlaying_664 = true;
  tylerSvg_664.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

tylerAudio_664.onpause = tylerAudio_664.onended = () => {
  tylerIsPlaying_664 = false;
  tylerSvg_664.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const uncleMizanAudio_665 = document.getElementById(
  "UncleMizanFolkloreVoice__audio"
);
const uncleMizanSvg_665 = document.getElementById(
  "UncleMizanFolkloreVoice__svg"
);
let uncleMizanIsPlaying_665 = false;

function UncleMizanFolkloreVoiceTogglePlay_665() {
  uncleMizanIsPlaying_665
    ? uncleMizanAudio_665.pause()
    : uncleMizanAudio_665.play();
}

uncleMizanAudio_665.onplaying = () => {
  uncleMizanIsPlaying_665 = true;
  uncleMizanSvg_665.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

uncleMizanAudio_665.onpause = uncleMizanAudio_665.onended = () => {
  uncleMizanIsPlaying_665 = false;
  uncleMizanSvg_665.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const urduRadioAudio_666 = document.getElementById(
  "UrduClassicRadioVoice__audio"
);
const urduRadioSvg_666 = document.getElementById("UrduClassicRadioVoice__svg");
let urduRadioIsPlaying_666 = false;

function UrduClassicRadioVoiceTogglePlay_666() {
  urduRadioIsPlaying_666
    ? urduRadioAudio_666.pause()
    : urduRadioAudio_666.play();
}

urduRadioAudio_666.onplaying = () => {
  urduRadioIsPlaying_666 = true;
  urduRadioSvg_666.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

urduRadioAudio_666.onpause = urduRadioAudio_666.onended = () => {
  urduRadioIsPlaying_666 = false;
  urduRadioSvg_666.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
           l11.54 6.347a1.125 1.125 0 0 1 0 1.972
           l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const vedaSkyAltAudio_668 = document.getElementById("VedaSkyNaturalAlt__audio");
const vedaSkyAltSvg_668 = document.getElementById("VedaSkyNaturalAlt__svg");
let vedaSkyAltIsPlaying_668 = false;

function VedaSkyNaturalAltTogglePlay_668() {
  vedaSkyAltIsPlaying_668
    ? vedaSkyAltAudio_668.pause()
    : vedaSkyAltAudio_668.play();
}

vedaSkyAltAudio_668.onplaying = () => {
  vedaSkyAltIsPlaying_668 = true;
  vedaSkyAltSvg_668.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

vedaSkyAltAudio_668.onpause = vedaSkyAltAudio_668.onended = () => {
  vedaSkyAltIsPlaying_668 = false;
  vedaSkyAltSvg_668.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const vihanAudio_669 = document.getElementById(
  "VihanFriendlyHindiNarrator__audio"
);
const vihanSvg_669 = document.getElementById("VihanFriendlyHindiNarrator__svg");
let vihanIsPlaying_669 = false;

function VihanFriendlyHindiNarratorTogglePlay_669() {
  vihanIsPlaying_669 ? vihanAudio_669.pause() : vihanAudio_669.play();
}

vihanAudio_669.onplaying = () => {
  vihanIsPlaying_669 = true;
  vihanSvg_669.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

vihanAudio_669.onpause = vihanAudio_669.onended = () => {
  vihanIsPlaying_669 = false;
  vihanSvg_669.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const vijayAudio_670 = document.getElementById("VijayProfoundNarrator__audio");
const vijaySvg_670 = document.getElementById("VijayProfoundNarrator__svg");
let vijayIsPlaying_670 = false;

function VijayProfoundNarratorTogglePlay_670() {
  vijayIsPlaying_670 ? vijayAudio_670.pause() : vijayAudio_670.play();
}

vijayAudio_670.onplaying = () => {
  vijayIsPlaying_670 = true;
  vijaySvg_670.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" 
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

vijayAudio_670.onpause = vijayAudio_670.onended = () => {
  vijayIsPlaying_670 = false;
  vijaySvg_670.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const violettaAudio_671 = document.getElementById(
  "ViolettaElegantNarrator__audio"
);
const violettaSvg_671 = document.getElementById("ViolettaElegantNarrator__svg");
let violettaIsPlaying_671 = false;

function ViolettaElegantNarratorTogglePlay_671() {
  violettaIsPlaying_671 ? violettaAudio_671.pause() : violettaAudio_671.play();
}

violettaAudio_671.onplaying = () => {
  violettaIsPlaying_671 = true;
  violettaSvg_671.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

violettaAudio_671.onpause = violettaAudio_671.onended = () => {
  violettaIsPlaying_671 = false;
  violettaSvg_671.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const viraAudio_672 = document.getElementById("ViraClearVoice__audio");
const viraSvg_672 = document.getElementById("ViraClearVoice__svg");
let viraIsPlaying_672 = false;

function ViraClearVoiceTogglePlay_672() {
  viraIsPlaying_672 ? viraAudio_672.pause() : viraAudio_672.play();
}

viraAudio_672.onplaying = () => {
  viraIsPlaying_672 = true;
  viraSvg_672.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

viraAudio_672.onpause = viraAudio_672.onended = () => {
  viraIsPlaying_672 = false;
  viraSvg_672.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const virajAudio_673 = document.getElementById("VirajGentleNarrator__audio");
const virajSvg_673 = document.getElementById("VirajGentleNarrator__svg");
let virajIsPlaying_673 = false;

function VirajGentleNarratorTogglePlay_673() {
  virajIsPlaying_673 ? virajAudio_673.pause() : virajAudio_673.play();
}

virajAudio_673.onplaying = () => {
  virajIsPlaying_673 = true;
  virajSvg_673.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

virajAudio_673.onpause = virajAudio_673.onended = () => {
  virajIsPlaying_673 = false;
  virajSvg_673.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
               l11.54 6.347a1.125 1.125 0 0 1 0 1.972
               l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const vivieAudio_674 = document.getElementById("VivieUpbeatCompanion__audio");
const vivieSvg_674 = document.getElementById("VivieUpbeatCompanion__svg");
let vivieIsPlaying_674 = false;

function VivieUpbeatCompanionTogglePlay_674() {
  vivieIsPlaying_674 ? vivieAudio_674.pause() : vivieAudio_674.play();
}

vivieAudio_674.onplaying = () => {
  vivieIsPlaying_674 = true;
  vivieSvg_674.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

vivieAudio_674.onpause = vivieAudio_674.onended = () => {
  vivieIsPlaying_674 = false;
  vivieSvg_674.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const minatoreAudio_675 = document.getElementById(
  "MinatoreNarratorVoice__audio"
);
const minatoreSvg_675 = document.getElementById("MinatoreNarratorVoice__svg");
let minatoreIsPlaying_675 = false;

function MinatoreNarratorVoiceTogglePlay_675() {
  minatoreIsPlaying_675 ? minatoreAudio_675.pause() : minatoreAudio_675.play();
}

minatoreAudio_675.onplaying = () => {
  minatoreIsPlaying_675 = true;
  minatoreSvg_675.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

minatoreAudio_675.onpause = minatoreAudio_675.onended = () => {
  minatoreIsPlaying_675 = false;
  minatoreSvg_675.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const oxleyAudio_676 = document.getElementById(
  "WClintOxleyWesternVoice__audio"
);
const oxleySvg_676 = document.getElementById("WClintOxleyWesternVoice__svg");
let oxleyIsPlaying_676 = false;

function WClintOxleyWesternVoiceTogglePlay_676() {
  oxleyIsPlaying_676 ? oxleyAudio_676.pause() : oxleyAudio_676.play();
}

oxleyAudio_676.onplaying = () => {
  oxleyIsPlaying_676 = true;
  oxleySvg_676.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

oxleyAudio_676.onpause = oxleyAudio_676.onended = () => {
  oxleyIsPlaying_676 = false;
  oxleySvg_676.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const darthOxleyAudio_677 = document.getElementById(
  "WDarthOxleyDarkNarrator__audio"
);
const darthOxleySvg_677 = document.getElementById(
  "WDarthOxleyDarkNarrator__svg"
);
let darthOxleyIsPlaying_677 = false;

function WDarthOxleyDarkNarratorTogglePlay_677() {
  darthOxleyIsPlaying_677
    ? darthOxleyAudio_677.pause()
    : darthOxleyAudio_677.play();
}

darthOxleyAudio_677.onplaying = () => {
  darthOxleyIsPlaying_677 = true;
  darthOxleySvg_677.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

darthOxleyAudio_677.onpause = darthOxleyAudio_677.onended = () => {
  darthOxleyIsPlaying_677 = false;
  darthOxleySvg_677.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const wlOxleyAudio_678 = document.getElementById(
  "WLOxleyDramaticNarrator__audio"
);
const wlOxleySvg_678 = document.getElementById("WLOxleyDramaticNarrator__svg");
let wlOxleyIsPlaying_678 = false;

function WLOxleyDramaticNarratorTogglePlay_678() {
  wlOxleyIsPlaying_678 ? wlOxleyAudio_678.pause() : wlOxleyAudio_678.play();
}

wlOxleyAudio_678.onplaying = () => {
  wlOxleyIsPlaying_678 = true;
  wlOxleySvg_678.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

wlOxleyAudio_678.onpause = wlOxleyAudio_678.onended = () => {
  wlOxleyIsPlaying_678 = false;
  wlOxleySvg_678.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
             l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
             l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const oxleyStoryAudio_679 = document.getElementById(
  "WStorytimeOxleyNarrator__audio"
);
const oxleyStorySvg_679 = document.getElementById(
  "WStorytimeOxleyNarrator__svg"
);
let oxleyStoryIsPlaying_679 = false;

function WStorytimeOxleyNarratorTogglePlay_679() {
  oxleyStoryIsPlaying_679
    ? oxleyStoryAudio_679.pause()
    : oxleyStoryAudio_679.play();
}

oxleyStoryAudio_679.onplaying = () => {
  oxleyStoryIsPlaying_679 = true;
  oxleyStorySvg_679.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
           d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

oxleyStoryAudio_679.onpause = oxleyStoryAudio_679.onended = () => {
  oxleyStoryIsPlaying_679 = false;
  oxleyStorySvg_679.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
             l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
             l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const wfStrongAudio_680 = document.getElementById(
  "WFStrongNarrativeVoice__audio"
);
const wfStrongSvg_680 = document.getElementById("WFStrongNarrativeVoice__svg");
let wfStrongIsPlaying_680 = false;

function WFStrongNarrativeVoiceTogglePlay_680() {
  wfStrongIsPlaying_680 ? wfStrongAudio_680.pause() : wfStrongAudio_680.play();
}

wfStrongAudio_680.onplaying = () => {
  wfStrongIsPlaying_680 = true;
  wfStrongSvg_680.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

wfStrongAudio_680.onpause = wfStrongAudio_680.onended = () => {
  wfStrongIsPlaying_680 = false;
  wfStrongSvg_680.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const willAudio_681 = document.getElementById("WillDramaticStoryteller__audio");
const willSvg_681 = document.getElementById("WillDramaticStoryteller__svg");
let willIsPlaying_681 = false;

function WillDramaticStorytellerTogglePlay_681() {
  willIsPlaying_681 ? willAudio_681.pause() : willAudio_681.play();
}

willAudio_681.onplaying = () => {
  willIsPlaying_681 = true;
  willSvg_681.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

willAudio_681.onpause = willAudio_681.onended = () => {
  willIsPlaying_681 = false;
  willSvg_681.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
             l11.54 6.347a1.125 1.125 0 0 1 0 1.972
             l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const willDynamicAudio_682 = document.getElementById(
  "WillDynamicVoiceover__audio"
);
const willDynamicSvg_682 = document.getElementById("WillDynamicVoiceover__svg");
let willDynamicIsPlaying_682 = false;

function WillDynamicVoiceoverTogglePlay_682() {
  willDynamicIsPlaying_682
    ? willDynamicAudio_682.pause()
    : willDynamicAudio_682.play();
}

willDynamicAudio_682.onplaying = () => {
  willDynamicIsPlaying_682 = true;
  willDynamicSvg_682.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

willDynamicAudio_682.onpause = willDynamicAudio_682.onended = () => {
  willDynamicIsPlaying_682 = false;
  willDynamicSvg_682.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986
             l11.54 6.347a1.125 1.125 0 0 1 0 1.972
             l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const willGraveAudio_683 = document.getElementById(
  "WillGraveSuspenseNarrator__audio"
);
const willGraveSvg_683 = document.getElementById(
  "WillGraveSuspenseNarrator__svg"
);
let willGraveIsPlaying_683 = false;

function WillGraveSuspenseNarratorTogglePlay_683() {
  willGraveIsPlaying_683
    ? willGraveAudio_683.pause()
    : willGraveAudio_683.play();
}

willGraveAudio_683.onplaying = () => {
  willGraveIsPlaying_683 = true;
  willGraveSvg_683.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

willGraveAudio_683.onpause = willGraveAudio_683.onended = () => {
  willGraveIsPlaying_683 = false;
  willGraveSvg_683.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
             l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
             l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const willIntenseAudio_684 = document.getElementById(
  "WillIntenseNarrativeVoice__audio"
);
const willIntenseSvg_684 = document.getElementById(
  "WillIntenseNarrativeVoice__svg"
);
let willIntenseIsPlaying_684 = false;

function WillIntenseNarrativeVoiceTogglePlay_684() {
  willIntenseIsPlaying_684
    ? willIntenseAudio_684.pause()
    : willIntenseAudio_684.play();
}

willIntenseAudio_684.onplaying = () => {
  willIntenseIsPlaying_684 = true;
  willIntenseSvg_684.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

willIntenseAudio_684.onpause = willIntenseAudio_684.onended = () => {
  willIntenseIsPlaying_684 = false;
  willIntenseSvg_684.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
             l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
             l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const willSocialAudio_685 = document.getElementById(
  "WillSocialMediaNarrator__audio"
);
const willSocialSvg_685 = document.getElementById(
  "WillSocialMediaNarrator__svg"
);
let willSocialIsPlaying_685 = false;

function WillSocialMediaNarratorTogglePlay_685() {
  willSocialIsPlaying_685
    ? willSocialAudio_685.pause()
    : willSocialAudio_685.play();
}

willSocialAudio_685.onplaying = () => {
  willSocialIsPlaying_685 = true;
  willSocialSvg_685.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

willSocialAudio_685.onpause = willSocialAudio_685.onended = () => {
  willSocialIsPlaying_685 = false;
  willSocialSvg_685.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
             l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
             l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const williamShanksAudio_686 = document.getElementById(
  "WilliamShanksRefinedNarrator__audio"
);
const williamShanksSvg_686 = document.getElementById(
  "WilliamShanksRefinedNarrator__svg"
);
let williamShanksIsPlaying_686 = false;

function WilliamShanksRefinedNarratorTogglePlay_686() {
  williamShanksIsPlaying_686
    ? williamShanksAudio_686.pause()
    : williamShanksAudio_686.play();
}

williamShanksAudio_686.onplaying = () => {
  williamShanksIsPlaying_686 = true;
  williamShanksSvg_686.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

williamShanksAudio_686.onpause = williamShanksAudio_686.onended = () => {
  williamShanksIsPlaying_686 = false;
  williamShanksSvg_686.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
        d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
             l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
             l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const wyattAudio_687 = document.getElementById("WyattRusticSage__audio");
const wyattSvg_687 = document.getElementById("WyattRusticSage__svg");
let wyattIsPlaying_687 = false;

function WyattRusticSageTogglePlay_687() {
  wyattIsPlaying_687 ? wyattAudio_687.pause() : wyattAudio_687.play();
}

wyattAudio_687.onplaying = () => {
  wyattIsPlaying_687 = true;
  wyattSvg_687.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

wyattAudio_687.onpause = wyattAudio_687.onended = () => {
  wyattIsPlaying_687 = false;
  wyattSvg_687.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const yagizAudio_688 = document.getElementById("YagizModernNarrator__audio");
const yagizSvg_688 = document.getElementById("YagizModernNarrator__svg");
let yagizIsPlaying_688 = false;

function YagizModernNarratorTogglePlay_688() {
  yagizIsPlaying_688 ? yagizAudio_688.pause() : yagizAudio_688.play();
}

yagizAudio_688.onplaying = () => {
  yagizIsPlaying_688 = true;
  yagizSvg_688.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

yagizAudio_688.onpause = yagizAudio_688.onended = () => {
  yagizIsPlaying_688 = false;
  yagizSvg_688.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const yashAudio_689 = document.getElementById("YashFriendlyHindiVoice__audio");
const yashSvg_689 = document.getElementById("YashFriendlyHindiVoice__svg");
let yashIsPlaying_689 = false;

function YashFriendlyHindiVoiceTogglePlay_689() {
  yashIsPlaying_689 ? yashAudio_689.pause() : yashAudio_689.play();
}

yashAudio_689.onplaying = () => {
  yashIsPlaying_689 = true;
  yashSvg_689.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

yashAudio_689.onpause = yashAudio_689.onended = () => {
  yashIsPlaying_689 = false;
  yashSvg_689.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const yashGlobalAudio_690 = document.getElementById(
  "YashWarmGlobalVoice__audio"
);
const yashGlobalSvg_690 = document.getElementById("YashWarmGlobalVoice__svg");
let yashGlobalIsPlaying_690 = false;

function YashWarmGlobalVoiceTogglePlay_690() {
  yashGlobalIsPlaying_690
    ? yashGlobalAudio_690.pause()
    : yashGlobalAudio_690.play();
}

yashGlobalAudio_690.onplaying = () => {
  yashGlobalIsPlaying_690 = true;
  yashGlobalSvg_690.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

yashGlobalAudio_690.onpause = yashGlobalAudio_690.onended = () => {
  yashGlobalIsPlaying_690 = false;
  yashGlobalSvg_690.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const yasminAudio_691 = document.getElementById(
  "YasminAlvesVibrantNarrator__audio"
);
const yasminSvg_691 = document.getElementById(
  "YasminAlvesVibrantNarrator__svg"
);
let yasminIsPlaying_691 = false;

function YasminAlvesVibrantNarratorTogglePlay_691() {
  yasminIsPlaying_691 ? yasminAudio_691.pause() : yasminAudio_691.play();
}

yasminAudio_691.onplaying = () => {
  yasminIsPlaying_691 = true;
  yasminSvg_691.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

yasminAudio_691.onpause = yasminAudio_691.onended = () => {
  yasminIsPlaying_691 = false;
  yasminSvg_691.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const zadokAudio_692 = document.getElementById(
  "ZadokCharacterPerformer__audio"
);
const zadokSvg_692 = document.getElementById("ZadokCharacterPerformer__svg");
let zadokIsPlaying_692 = false;

function ZadokCharacterPerformerTogglePlay_692() {
  zadokIsPlaying_692 ? zadokAudio_692.pause() : zadokAudio_692.play();
}

zadokAudio_692.onplaying = () => {
  zadokIsPlaying_692 = true;
  zadokSvg_692.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

zadokAudio_692.onpause = zadokAudio_692.onended = () => {
  zadokIsPlaying_692 = false;
  zadokSvg_692.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const zaferAudio_693 = document.getElementById("ZaferWiseNarrator__audio");
const zaferSvg_693 = document.getElementById("ZaferWiseNarrator__svg");
let zaferIsPlaying_693 = false;

function ZaferWiseNarratorTogglePlay_693() {
  zaferIsPlaying_693 ? zaferAudio_693.pause() : zaferAudio_693.play();
}

zaferAudio_693.onplaying = () => {
  zaferIsPlaying_693 = true;
  zaferSvg_693.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

zaferAudio_693.onpause = zaferAudio_693.onended = () => {
  zaferIsPlaying_693 = false;
  zaferSvg_693.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
         d="M5.25 5.653c0-.856.917-1.398 1.667-.986
              l11.54 6.347a1.125 1.125 0 0 1 0 1.972
              l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const zaraAudio_694 = document.getElementById("ZaraGentleCompanion__audio");
const zaraSvg_694 = document.getElementById("ZaraGentleCompanion__svg");
let zaraIsPlaying_694 = false;

function ZaraGentleCompanionTogglePlay_694() {
  zaraIsPlaying_694 ? zaraAudio_694.pause() : zaraAudio_694.play();
}

zaraAudio_694.onplaying = () => {
  zaraIsPlaying_694 = true;
  zaraSvg_694.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

zaraAudio_694.onpause = zaraAudio_694.onended = () => {
  zaraIsPlaying_694 = false;
  zaraSvg_694.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black" 
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const zephlynAudio_695 = document.getElementById("ZephlynMysticGuide__audio");
const zephlynSvg_695 = document.getElementById("ZephlynMysticGuide__svg");
let zephlynIsPlaying_695 = false;

function ZephlynMysticGuideTogglePlay_695() {
  zephlynIsPlaying_695 ? zephlynAudio_695.pause() : zephlynAudio_695.play();
}

zephlynAudio_695.onplaying = () => {
  zephlynIsPlaying_695 = true;
  zephlynSvg_695.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5"
         stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

zephlynAudio_695.onpause = zephlynAudio_695.onended = () => {
  zephlynIsPlaying_695 = false;
  zephlynSvg_695.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round"
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};

const zeusAudio_696 = document.getElementById("ZeusEpicNarrator__audio");
const zeusSvg_696 = document.getElementById("ZeusEpicNarrator__svg");
let zeusIsPlaying_696 = false;

function ZeusEpicNarratorTogglePlay_696() {
  zeusIsPlaying_696 ? zeusAudio_696.pause() : zeusAudio_696.play();
}

zeusAudio_696.onplaying = () => {
  zeusIsPlaying_696 = true;
  zeusSvg_696.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="white"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M15.75 5.25v13.5m-7.5-13.5v13.5"/>
    </svg>`;
};

zeusAudio_696.onpause = zeusAudio_696.onended = () => {
  zeusIsPlaying_696 = false;
  zeusSvg_696.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="black"
         viewBox="0 0 24 24" stroke-width="1.5" stroke="#fff">
      <path stroke-linecap="round" stroke-linejoin="round" 
            d="M5.25 5.653c0-.856.917-1.398 1.667-.986 
                 l11.54 6.347a1.125 1.125 0 0 1 0 1.972 
                 l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"/>
    </svg>`;
};
