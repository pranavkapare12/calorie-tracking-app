import { loging , logout , signup , sendMail , isEmailExist , verifyOtp} from "../controler/auth.controler.js"
import { loginSchema , signUp_Schema} from "../validation/auth.schema.js"
import validate from "../middleware/validate.middleware.js"
import Routes from "express"

const app_route = Routes()

app_route.post('/login', validate(loginSchema) , loging)
app_route.post('/signup', validate(signUp_Schema), signup)
app_route.post('/logout',logout)
app_route.post('/sendmail',sendMail)
app_route.post('/mailExist',isEmailExist);
app_route.post('/verifyOtp',verifyOtp)
export default app_route