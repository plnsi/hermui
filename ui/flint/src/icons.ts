// HermUI Flint's icon changes over ui/base/src/icons.ts.
import * as BASE from '../../base/src/icons.ts'

// Send is an up arrow on its accent circle, not the base's return arrow.
export const CHAT = BASE.CHAT.map((entry) =>
  entry[0] === '.portal-composer-send' ? (['.portal-composer-send', 'arrow-up', '2', 'arrow-up'] as typeof entry) : entry,
)

// New chat is a + on a circle at the top of the chats panel, not a pencil row.
CHAT.push(['.portal-new-session', 'message', '2', 'plus'])
