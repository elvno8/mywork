const Koa = require('koa')
const app = new Koa()
const userRouter = require('./routes/user.js')

app.use(userRouter.routes())
const homeRouter = require('./routes/home.js')
app.use(homeRouter.routes())

//const Router = require('@koa/router')
//const router = new Router();

//router.get('/login',(ctx) => {
//    ctx.body = '登陆成功'
//})

//app.use(router.routes())

//function main(ctx) {     //中间件
    

//    ctx.body = 'hello koa'
//}

//app.use(main)

app.listen(3000, () => {
    console.log('server is running at part 3000')
})
