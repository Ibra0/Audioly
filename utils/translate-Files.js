const translatte = require("translatte");
const fs = require("fs");
const catchAsync = require("../utils/catchAsync");

exports.translateSRT = async(inputFile, outputFile, targetLang) =>{
  const content = fs.readFileSync(inputFile, "utf-8");
  const lines = content.split("\n");

  for (let i = 0; i < lines.length; i++) {
    if (
      !lines[i].match(/^\d+$/) &&
      !lines[i].match(/\d{2}:\d{2}:\d{2},\d{3} --> \d{2}:\d{2}:\d{2},\d{3}/)
    ) {
      const res = await translatte(lines[i], { to: targetLang }).catch((err) =>
        console.error(err)
      );
      if (res?.text) lines[i] = res.text;
    }
  }

  return fs.promises.writeFile(outputFile, lines.join("\n")); // ✅ Ensures the function returns a promise
}

exports.translateVTT = async(inputFile, outputFile, targetLang) => {
  const content = fs.readFileSync(inputFile, "utf-8");
  const lines = content.split("\n");

  for (let i = 0; i < lines.length; i++) {
    if (
      !lines[i].startsWith("WEBVTT") &&
      !lines[i].match(/\d{2}:\d{2}:\d{2}\.\d{3} --> \d{2}:\d{2}:\d{2}\.\d{3}/)
    ) {
      const res = await translatte(lines[i], { to: targetLang }).catch((err) =>
        console.error(err)
      );
      if (res?.text) lines[i] = res.text;
    }
  }

  return fs.promises.writeFile(outputFile, lines.join("\n"));
}

exports.translateJSON = async(inputFile, outputFile, targetLang) =>{
  const content = fs.readFileSync(inputFile, "utf-8");
  const jsonData = JSON.parse(content);

  for (const key in jsonData) {
    if (typeof jsonData[key] === "string") {
      const res = await translatte(jsonData[key], { to: targetLang }).catch(
        (err) => console.error(err)
      );
      jsonData[key] = res?.text || jsonData[key];
    }
  }

  return fs.promises.writeFile(outputFile, JSON.stringify(jsonData, null, 2));
}

exports.translateTSV = async(inputFile, outputFile, targetLang) =>{
  const content = fs.readFileSync(inputFile, "utf-8");
  let lines = content.split("\n");

  for (let i = 0; i < lines.length; i++) {
    let columns = lines[i].split("\t");
    for (let j = 0; j < columns.length; j++) {
      const res = await translatte(columns[j].trim(), { to: targetLang }).catch(
        (err) => console.error(err)
      );
      columns[j] = res?.text || columns[j];
    }
    lines[i] = columns.join("\t");
  }

  return fs.promises.writeFile(outputFile, lines.join("\n"));
}

exports.translateTXT = async(inputFile, outputFile, targetLang) => {
  const content = fs.readFileSync(inputFile, "utf-8");
  let lines = content.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const res = await translatte(lines[i], { to: targetLang }).catch((err) =>
      console.error(err)
    );
    if (res?.text) lines[i] = res.text;
  }

  return fs.promises.writeFile(outputFile, lines.join("\n"));
}


