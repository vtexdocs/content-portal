import en from '../messages/en.json'
import pt from '../messages/pt.json'
import es from '../messages/es.json'
import de from '../messages/de.json'
import ro from '../messages/ro.json'

interface Messages {
  [key: string]: {
    [key: string]: string
  }
}

const messages: Messages = {
  en,
  pt,
  es,
  de,
  ro,
}

export const getMessages = (): Messages => {
  return messages
}
