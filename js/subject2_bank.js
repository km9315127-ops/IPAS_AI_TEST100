const QUESTION_BANK = [
  {
    question: '第1題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 0,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 20
  },
  {
    question: '第2題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 1,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 21
  },
  {
    question: '第3題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 2,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 22
  },
  {
    question: '第4題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 3,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 23
  },
  {
    question: '第5題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 24
  },
  {
    question: '第6題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 1,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 25
  },
  {
    question: '第7題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 2,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 26
  },
  {
    question: '第8題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 27
  },
  {
    question: '第9題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 28
  },
  {
    question: '第10題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 1,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 29
  },
  {
    question: '第11題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 2,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 30
  },
  {
    question: '第12題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 3,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 31
  },
  {
    question: '第13題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 0,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 32
  },
  {
    question: '第14題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 1,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 33
  },
  {
    question: '第15題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 34
  },
  {
    question: '第16題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 3,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 35
  },
  {
    question: '第17題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 0,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 36
  },
  {
    question: '第18題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 37
  },
  {
    question: '第19題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 38
  },
  {
    question: '第20題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 3,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 39
  },
  {
    question: '第21題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 0,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 40
  },
  {
    question: '第22題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 1,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 41
  },
  {
    question: '第23題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 2,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 42
  },
  {
    question: '第24題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 3,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 43
  },
  {
    question: '第25題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 44
  },
  {
    question: '第26題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 1,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 45
  },
  {
    question: '第27題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 2,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 46
  },
  {
    question: '第28題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 47
  },
  {
    question: '第29題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 48
  },
  {
    question: '第30題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 1,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 49
  },
  {
    question: '第31題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 2,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 20
  },
  {
    question: '第32題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 3,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 21
  },
  {
    question: '第33題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 0,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 22
  },
  {
    question: '第34題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 1,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 23
  },
  {
    question: '第35題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 24
  },
  {
    question: '第36題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 3,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 25
  },
  {
    question: '第37題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 0,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 26
  },
  {
    question: '第38題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 27
  },
  {
    question: '第39題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 28
  },
  {
    question: '第40題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 3,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 29
  },
  {
    question: '第41題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 0,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 30
  },
  {
    question: '第42題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 1,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 31
  },
  {
    question: '第43題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 2,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 32
  },
  {
    question: '第44題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 3,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 33
  },
  {
    question: '第45題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 34
  },
  {
    question: '第46題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 1,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 35
  },
  {
    question: '第47題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 2,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 36
  },
  {
    question: '第48題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 37
  },
  {
    question: '第49題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 38
  },
  {
    question: '第50題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 1,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 39
  },
  {
    question: '第51題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 2,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 40
  },
  {
    question: '第52題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 3,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 41
  },
  {
    question: '第53題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 0,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 42
  },
  {
    question: '第54題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 1,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 43
  },
  {
    question: '第55題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 44
  },
  {
    question: '第56題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 3,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 45
  },
  {
    question: '第57題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 0,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 46
  },
  {
    question: '第58題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 47
  },
  {
    question: '第59題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 48
  },
  {
    question: '第60題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 3,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 49
  },
  {
    question: '第61題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 0,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 20
  },
  {
    question: '第62題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 1,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 21
  },
  {
    question: '第63題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 2,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 22
  },
  {
    question: '第64題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 3,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 23
  },
  {
    question: '第65題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 24
  },
  {
    question: '第66題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 1,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 25
  },
  {
    question: '第67題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 2,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 26
  },
  {
    question: '第68題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 27
  },
  {
    question: '第69題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 28
  },
  {
    question: '第70題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 1,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 29
  },
  {
    question: '第71題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 2,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 30
  },
  {
    question: '第72題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 3,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 31
  },
  {
    question: '第73題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 0,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 32
  },
  {
    question: '第74題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 1,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 33
  },
  {
    question: '第75題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 34
  },
  {
    question: '第76題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 3,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 35
  },
  {
    question: '第77題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 0,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 36
  },
  {
    question: '第78題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 37
  },
  {
    question: '第79題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 38
  },
  {
    question: '第80題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 3,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 39
  },
  {
    question: '第81題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 0,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 40
  },
  {
    question: '第82題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 1,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 41
  },
  {
    question: '第83題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 2,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 42
  },
  {
    question: '第84題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 3,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 43
  },
  {
    question: '第85題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 44
  },
  {
    question: '第86題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 1,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 45
  },
  {
    question: '第87題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 2,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 46
  },
  {
    question: '第88題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 47
  },
  {
    question: '第89題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 0,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 48
  },
  {
    question: '第90題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 1,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 49
  },
  {
    question: '第91題：生成式AI的主要功能為何？',
    options: ['生成內容', '分類資料', '計算數值', '資料整理'],
    answer: 2,
    explanation: '解析：生成式 AI 的核心能力是生成文字、圖片、程式碼等新內容。',
    page: 20
  },
  {
    question: '第92題：Prompt工程的目的為？',
    options: ['提升輸出品質', '增加資料', '減少模型', '隨機生成'],
    answer: 3,
    explanation: '解析：Prompt 工程透過更清楚的指令設計，提高輸出品質與穩定度。',
    page: 21
  },
  {
    question: '第93題：LLM模型特性為何？',
    options: ['語言理解', '生成文本', '推理能力', '以上皆是'],
    answer: 0,
    explanation: '解析：大型語言模型具有語言理解、生成與一定程度推理能力。',
    page: 22
  },
  {
    question: '第94題：生成式AI應用場景包含？',
    options: ['寫作', '影像生成', '客服', '以上皆是'],
    answer: 1,
    explanation: '解析：生成式 AI 可應用於寫作、影像生成、客服等多種情境。',
    page: 23
  },
  {
    question: '第95題：AI生成內容風險為？',
    options: ['錯誤資訊', '偏誤', '隱私', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 可能產生錯誤資訊、偏誤與隱私風險。',
    page: 24
  },
  {
    question: '第96題：多模態AI指的是？',
    options: ['文字+影像', '只有文字', '只有聲音', '只有影片'],
    answer: 3,
    explanation: '解析：多模態 AI 是指能同時處理文字、影像、聲音等不同資料型態。',
    page: 25
  },
  {
    question: '第97題：AI模型訓練來源為？',
    options: ['大量資料', '少量資料', '人工設定', '無資料'],
    answer: 0,
    explanation: '解析：生成式 AI 模型通常需要大量資料進行訓練。',
    page: 26
  },
  {
    question: '第98題：AI應用規劃重點為？',
    options: ['成本效益', '技術能力', '風險管理', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 導入規劃須同時考量成本效益、技術能力與風險管理。',
    page: 27
  },
  {
    question: '第99題：生成式AI限制為？',
    options: ['幻覺問題', '資料不足', '誤導', '以上皆是'],
    answer: 2,
    explanation: '解析：生成式 AI 常見限制包含幻覺、誤導與內容不穩定。',
    page: 28
  },
  {
    question: '第100題：AI導入企業考量為？',
    options: ['ROI', '安全性', '可擴展性', '以上皆是'],
    answer: 3,
    explanation: '解析：企業導入 AI 時，常同時關注投資報酬率、安全性與可擴展性。',
    page: 29
  },
];
