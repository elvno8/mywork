import { type ToolDefinition } from './tool-registry.ts'
import { execSync } from 'child_process'

export const bashTool : ToolDefinition = {
  name: 'bash',
  description: '执行shell命令并返回输出。适合运行脚本、检查环境、执行构建等操作。',
  parameters: {
    type: 'object',
    properties: {
      command: {
        type: 'string',
        description: '要执行的shell命令',
      },
      
    },
    required: ['command'],
    additionalProperties: false,
   },
  isCoucurrecySafe: false,
  isReadOnly: false,
  maxResultChars: 4000,
  execute: async ({ command }: { command: string }) => {
    try {
      execSync('echo test',{stdio: 'ignore'})  

    } catch (error) {
      return `[bash 不可用] 当前Sandbox 不支持执行 shell 命令。本地终端运行 pnpm start 可使`
    }

    try {
        const output = execSync(command,{
          encoding:'utf-8',
          timeout: 10000,   //10秒超时
          maxBuffer: 1024 * 1024,   //1MB缓冲区
          
        })
        return output || ('命令执行成功,无输出')
    } catch (error: any) {
      return `命令执行失败：(exit ${error.status || 1}) :\n${error.stderr || error.message}`;
    }
  },
}
