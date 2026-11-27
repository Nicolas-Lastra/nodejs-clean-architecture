import pino from 'pino'
import 'dotenv/config'

const defaultPath = './logs/app.log'
const path = process.env.LOG_PATH ?? defaultPath

export const logger = pino({
  level: 'info',
  transport: {
    target: 'pino/file',
    options: {
      destination: path,
      mkdir: true
    }
  }
})
