const { spawn } = require("node:child_process");


async function denoise(model,inputFile, outputFile) {
  return new Promise((resolve, reject) => {
    const modelcall = spawn("python", [
      model,
      inputFile,
      outputFile,
    ]);

    modelcall.stdout.on("data", (data) => {
      console.log("EGTTSModelCall data: " + data);
    });
    modelcall.stderr.on("data", (data) => {
      console.error(`Python stderr: ${data}`);
    });

    modelcall.on("close", (code) => {
      if (code === 0) {
        resolve("Process completed successfully!");
      } else {
        reject(new Error(`Process exited with code ${code}`));
      }
    });

    modelcall.on("error", (err) => {
      reject(new Error(`Failed to start Python process: ${err.message}`));
    });
  });
}

module.exports = denoise;