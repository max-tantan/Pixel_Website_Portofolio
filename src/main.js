import { createApp } from "vue"
import App from "./App.vue"
import router from "./routers/router.js"

import "./assets/styles/base.css"
import "./assets/styles/pixel.css"

createApp(App)
  .use(router)
  .mount("#app")
