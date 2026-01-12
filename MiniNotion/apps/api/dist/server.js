import express from "express";
import cors from "cors";
const port = 3000;
const app = express();
app.use(cors());
app.use(express.json());
app.listen(port, () => {
    console.log(`Local server is running at http://localhost:${port}`);
});
//# sourceMappingURL=server.js.map