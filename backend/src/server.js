const { app } = require("./app");
const { env } = require("./config/env");

const PORT = env.PORT || 5008;

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://127.0.0.1:${PORT}`);
});
