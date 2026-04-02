import axios from "axios";

const url =
  "https://camo.githubusercontent.com/ba7dd1f3114b3203f28642120ab14edb140750822582481d79f7f96c6f7420dc/68747470733a2f2f6b6f6d617265762e636f6d2f67687076632f3f757365726e616d653d6e697368616e74636f646572313038266c6162656c3d50726f66696c65253230566965777326636f6c6f723d366633616666267374796c653d666c61742d737175617265";

async function rate() {
  try {
    for (let i = 0; i < 10000; i++) {
      let data_res = await axios.get(url);
      const data = await data_res.data;
      // console.log("Data", data);

      // Extract only the text from the line <text x="94.7" y="14">...</text>
      // Extract the profile views number appearing after <text ...> and not necessarily bound to a fixed x/y coordinate
      // Find both <text>Profile Views</text> line and the next <text>NUMBER</text> after it
      const matches = String(data).match(
        /<text[^>]*>\s*Profile Views\s*<\/text>(?:\s*<text[^>]*>[^<]*<\/text>)*\s*<text[^>]*>([\d,]+)<\/text>/im,
      );
      if (matches && typeof matches[1] === "string") {
        console.log(`profile views: ${matches[1]}`);
      } else {
        throw new Error(
          "Could not extract profile views from the response. Data received: " +
            String(data),
        );
      }
    }
  } catch (error: any) {
    console.log("Error : ", error);

    if (error.code === "ECONNRESET" || error.status === 504) {
      // If you want to just wait 5 seconds before continuing (but NOT call rate() inside setTimeout), you need to use an async delay.
      // In top-level await or inside an async function you can do:
      await new Promise((resolve) => setTimeout(resolve, 60000));
      rate();
    }
  }
}

rate();
