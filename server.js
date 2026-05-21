const corsAnywhere = require("cors-anywhere");

const host = "0.0.0.0";
const port = process.env.PORT || 8080;

corsAnywhere
  .createServer({
    originWhitelist: [
      "https://viewer.tortoisecommunity.org",
      "http://viewer.localhost.co:3000",
    ],

    requireHeader: ["origin", "x-requested-with"],
    removeHeaders: ["cookie", "cookie2"],
  })
  .listen(port, host, function () {
    console.log("Running CORS Anywhere on " + host + ":" + port);
  });
