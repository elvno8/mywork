import { jsonSchema } from 'ai'


export const weatherTool = {
    description:'查询指定城市的天气',
    inputSchema: jsonSchema({
      type:'object',
      properties:{
        city:{type:'string',description:'城市名称，如：“北京”、“上海”等',}
      },
      required:['city'],
      additionalProperties:false,
    }),
    execute: async ({city}: {city: string}) => {
      // 假数据
      const mockWeather : Record<string,string>  = {
        '北京':'晴,25摄氏度,风速10公里/小时,湿度60%',
        '上海':'雨,20摄氏度,风速5公里/小时,湿度80%',
        '广州':'晴,22摄氏度,风速15公里/小时,湿度70%',
        '深圳':'雨,21摄氏度,风速10公里/小时,湿度90%',
      }
      return mockWeather[city] || `未找到该城市的天气信息`
    }
}