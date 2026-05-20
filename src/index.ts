import app from "./app";
import config from "./config/config";

const main =async()=>{
    app.listen(config.port,()=>{
        console.log(`server is runing ${config.port}`);
    })
}

main()