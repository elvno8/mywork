# 开发一个智能体

## 初始化
1. pnpm add ai @ai-sdk/openai dotenv
 - ai:是一个 vercel 的AI SDK,没有它那就用fetch发请求，有了它就不需要自己处理SSE流式解析、错误重试、请求格式等基本工作
 - @ai-sdk/openai:是openAI兼容协议适配器
 - dotenv:是环境变量解析工具

2. 配置 tsconfig.json
