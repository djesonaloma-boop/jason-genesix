import app from "./app.js";
const port=Number(process.env.PORT||3000);
if(process.env.NODE_ENV!=="production") app.listen(port,()=>console.log(`GENESIX API : http://localhost:${port}`));
export default app;
