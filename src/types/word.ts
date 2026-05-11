export type AiStatus = 'PENDING' | 'DONE' | 'FAILED'

export type Word = {
  id: string           // unique id
  topicId: string      // thuộc topic nào
  word: string         // từ tiếng Anh
  phonetic?: string    // phiên âm, vd: /ˈwɜːrd/
  partOfSpeech?: string // loại từ: noun, verb, adj...
  definition?: string  // định nghĩa tiếng Anh
  // example?: string     // câu ví dụ
  example?: string[] 
  viMeaning?: string   // nghĩa tiếng Việt
  source: string       // nhập tay "user" hay từ AI "ai"
  aiStatus: AiStatus   // AI đã xử lý chưa
  createdAt: Date
  updatedAt: Date
}

export type CreateWordForm = {
  topicId: string      
  word: string         
  phonetic?: string    
  partOfSpeech?: string 
  definition?: string  
  example?: string[]     
  // example?: string     
  viMeaning?: string   
  note?: string   
  source: string       
}

