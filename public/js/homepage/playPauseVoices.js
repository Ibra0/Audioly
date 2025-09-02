const speakersAudioFile_1 = document.getElementById("speaker--1__audio");
let speakerPlayButtonSvg_1 = document.getElementById("speaker--1__svg");
var speakerIsPlaying_1 = false;
function speakerTogglePlay_1() {
  speakerIsPlaying_1 ? speakersAudioFile_1.pause() : speakersAudioFile_1.play();
}

speakersAudioFile_1.onplaying = function () {
  speakerIsPlaying_1 = true;
  speakerPlayButtonSvg_1.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
  </svg>
`;
};
speakersAudioFile_1.onpause = function () {
  speakerIsPlaying_1 = false;
  speakerPlayButtonSvg_1.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
speakersAudioFile_1.onended = function () {
  speakerIsPlaying_1 = false;
  speakerPlayButtonSvg_1.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const speakersAudioFile_2 = document.getElementById("speaker--2__audio");
let speakerPlayButtonSvg_2 = document.getElementById("speaker--2__svg");
var speakerIsPlaying_2 = false;
function speakerTogglePlay_2() {
  speakerIsPlaying_2 ? speakersAudioFile_2.pause() : speakersAudioFile_2.play();
}

speakersAudioFile_2.onplaying = function () {
  speakerIsPlaying_2 = true;
  speakerPlayButtonSvg_2.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
</svg>
`;
};
speakersAudioFile_2.onpause = function () {
  speakerIsPlaying_2 = false;
  speakerPlayButtonSvg_2.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
speakersAudioFile_2.onended = function () {
  speakerIsPlaying_2 = false;
  speakerPlayButtonSvg_2.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const speakersAudioFile_3 = document.getElementById("speaker--3__audio");
let speakerPlayButtonSvg_3 = document.getElementById("speaker--3__svg");
var speakerIsPlaying_3 = false;
function speakerTogglePlay_3() {
  speakerIsPlaying_3 ? speakersAudioFile_3.pause() : speakersAudioFile_3.play();
}

speakersAudioFile_3.onplaying = function () {
  speakerIsPlaying_3 = true;
  speakerPlayButtonSvg_3.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
</svg>
`;
};
speakersAudioFile_3.onpause = function () {
  speakerIsPlaying_3 = false;
  speakerPlayButtonSvg_3.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
speakersAudioFile_3.onended = function () {
  speakerIsPlaying_3 = false;
  speakerPlayButtonSvg_3.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const speakersAudioFile_4 = document.getElementById("speaker--4__audio");
let speakerPlayButtonSvg_4 = document.getElementById("speaker--4__svg");
var speakerIsPlaying_4 = false;
function speakerTogglePlay_4() {
  speakerIsPlaying_4 ? speakersAudioFile_4.pause() : speakersAudioFile_4.play();
}

speakersAudioFile_4.onplaying = function () {
  speakerIsPlaying_4 = true;
  speakerPlayButtonSvg_4.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
</svg>
`;
};
speakersAudioFile_4.onpause = function () {
  speakerIsPlaying_4 = false;
  speakerPlayButtonSvg_4.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
speakersAudioFile_4.onended = function () {
  speakerIsPlaying_4 = false;
  speakerPlayButtonSvg_4.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const speakersAudioFile_5 = document.getElementById("speaker--5__audio");
let speakerPlayButtonSvg_5 = document.getElementById("speaker--5__svg");
var speakerIsPlaying_5 = false;
function speakerTogglePlay_5() {
  speakerIsPlaying_5 ? speakersAudioFile_5.pause() : speakersAudioFile_5.play();
}

speakersAudioFile_5.onplaying = function () {
  speakerIsPlaying_5 = true;
  speakerPlayButtonSvg_5.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
</svg>
`;
};
speakersAudioFile_5.onpause = function () {
  speakerIsPlaying_5 = false;
  speakerPlayButtonSvg_5.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
speakersAudioFile_5.onended = function () {
  speakerIsPlaying_5 = false;
  speakerPlayButtonSvg_5.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const speakersAudioFile_6 = document.getElementById("speaker--6__audio");
let speakerPlayButtonSvg_6 = document.getElementById("speaker--6__svg");
var speakerIsPlaying_6 = false;
function speakerTogglePlay_6() {
  speakerIsPlaying_6 ? speakersAudioFile_6.pause() : speakersAudioFile_6.play();
}

speakersAudioFile_6.onplaying = function () {
  speakerIsPlaying_6 = true;
  speakerPlayButtonSvg_6.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
</svg>
`;
};
speakersAudioFile_6.onpause = function () {
  speakerIsPlaying_6 = false;
  speakerPlayButtonSvg_6.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
speakersAudioFile_6.onended = function () {
  speakerIsPlaying_6 = false;
  speakerPlayButtonSvg_6.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const speakersAudioFile_7 = document.getElementById("speaker--7__audio");
let speakerPlayButtonSvg_7 = document.getElementById("speaker--7__svg");
var speakerIsPlaying_7 = false;
function speakerTogglePlay_7() {
  speakerIsPlaying_7 ? speakersAudioFile_7.pause() : speakersAudioFile_7.play();
}

speakersAudioFile_7.onplaying = function () {
  speakerIsPlaying_7 = true;
  speakerPlayButtonSvg_7.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
</svg>
`;
};
speakersAudioFile_7.onpause = function () {
  speakerIsPlaying_7 = false;
  speakerPlayButtonSvg_7.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
speakersAudioFile_7.onended = function () {
  speakerIsPlaying_7 = false;
  speakerPlayButtonSvg_7.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};


const speakersAudioFile_8 = document.getElementById("speaker--8__audio");
let speakerPlayButtonSvg_8 = document.getElementById("speaker--8__svg");
var speakerIsPlaying_8 = false;
function speakerTogglePlay_8() {
  speakerIsPlaying_8 ? speakersAudioFile_8.pause() : speakersAudioFile_8.play();
}

speakersAudioFile_8.onplaying = function () {
  speakerIsPlaying_8 = true;
  speakerPlayButtonSvg_8.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
</svg>
`;
};
speakersAudioFile_8.onpause = function () {
  speakerIsPlaying_8 = false;
  speakerPlayButtonSvg_8.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
speakersAudioFile_8.onended = function () {
  speakerIsPlaying_8 = false;
  speakerPlayButtonSvg_8.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};

const speakersAudioFile_9 = document.getElementById("speaker--9__audio");
let speakerPlayButtonSvg_9 = document.getElementById("speaker--9__svg");
var speakerIsPlaying_9 = false;
function speakerTogglePlay_9() {
  speakerIsPlaying_9 ? speakersAudioFile_9.pause() : speakersAudioFile_9.play();
}

speakersAudioFile_9.onplaying = function () {
  speakerIsPlaying_9 = true;
  speakerPlayButtonSvg_9.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
  <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
</svg>
`;
};
speakersAudioFile_9.onpause = function () {
  speakerIsPlaying_9 = false;
  speakerPlayButtonSvg_9.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
            
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
speakersAudioFile_9.onended = function () {
  speakerIsPlaying_9 = false;
  speakerPlayButtonSvg_9.innerHTML = `        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="white"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#fff"
           
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
            />
          </svg>`;
};
