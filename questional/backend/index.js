import Application from 'koa';
import Koa from 'koa';
const app = new Koa();
import cors from '@koa/cors';
app.use(cors());


import homeRouter from './routes/home.js';
app.use(homeRouter.routes());


import questionRouter from './routes/question.js';
app.use(questionRouter.routes());



////app.use((ctx) => {
//  ctx.body = 'hello world';
//})

app.listen(3000, () => {
  console.log('server is running at port 3000');
});


