import { type ToolDefinition } from './tool-registry.ts'
import { readFileSync, writeFileSync, readdirSync, statSync} from 'node:fs'
import { resolve, join } from 'node:path'

export const readFileTool : ToolDefinition = {
  name: 'read_file',
  description: '读取指定路径的文件内容',
  parameters: {
      type: 'object',
      properties: {
        path:{type:'string',description: '文件路径'},
      },
      required: ['path'],
      additionalProperties: false,   // read_file({path: "./test.txt"})
  },
  isCoucurrecySafe: true, 
  isReadOnly: true,
  maxResultChars: 500,  //生产环境50000+
  execute: async ({ path }: { path: string }) => {
    return readFileSync(resolve(path),'utf-8')
  },
}

export const writeFileTool : ToolDefinition = {
  name: 'write_file',
  description: '写入内容到指定的文件中',
  parameters: {
      type: 'object',
      properties: {
        path:{type:'string',description: '文件路径'},
        content:{type:'string',description: '要写入的内容'},
      },
      required: ['path','content'],  //必须要的字段
      additionalProperties: false,   // write_file({path: "./test.txt",content:"hello world"})
  },
  isCoucurrecySafe: false,    //写入文件时不能并行
  isReadOnly: false,
  execute: async ({ path,content }: { path: string,content: string }) => {
    writeFileSync(resolve(path),content,'utf-8')
    return `已写入${content.length}个字符到${path}`
  },
}

export const listDirectoryTool : ToolDefinition = {
  name: 'list_directory',
  description: '列出指定目录下的所有文件和子目录',
  parameters: {
      type: 'object',
      properties: {
        path:{type:'string',description: '目录路径,默认为当前目录'},
      },
      required: [],  //必须要的字段
      additionalProperties: false,   // list_directory({path: "./test"})
  },
  isCoucurrecySafe: true,
  isReadOnly: true, 
  execute: async ({ path = '.' }: { path?: string }) => {
    const resolved = resolve(path)
    return readdirSync(resolved).map(name => {
        const stat = statSync(join(resolved,name))   //获取文件或目录的统计信息
        return `${stat.isDirectory() ? '[DIR]' : '[FILE]' } ${name}`
    }).join('\n')  //数组转换为字符串，每个元素占一行
  },
}

export const allTools : ToolDefinition[] = [
    readFileTool,
    writeFileTool,
    listDirectoryTool
]