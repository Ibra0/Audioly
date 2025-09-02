window.addEventListener("load", async () => {
  await fetch("/deletefilevoiceisolator", { method: "DELETE" })
    .then((response) => {
      if (response.ok) {
        console.log("File deleted successfully.");
      } else {
        console.error("File deletion failed.");
      }
    })
    .catch((error) => console.error("Request error:", error));
});
