const http = require('http')

const server = http.createServer((req, res) => {
  if (req.url === '/login') {
    //获取前端传递的用户名和密码
    //取数据库中检验账号密码
    //返回登录成功
  } else if (req.url === '/home') {
    //检验当前的请求权限是否合法
    //去数据中取数据
    //返回数据给前端
  } else if (req.url === '/userInfo') {
    //
  }
})