const QUESTION_BANK = [
  {
    question: '第1題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 0,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 10
  },
  {
    question: '第2題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 1,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 11
  },
  {
    question: '第3題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 2,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 12
  },
  {
    question: '第4題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 3,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 13
  },
  {
    question: '第5題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 0,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 14
  },
  {
    question: '第6題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 1,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 15
  },
  {
    question: '第7題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 2,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 16
  },
  {
    question: '第8題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 3,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 17
  },
  {
    question: '第9題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 0,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 18
  },
  {
    question: '第10題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 19
  },
  {
    question: '第11題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 2,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 20
  },
  {
    question: '第12題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 3,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 21
  },
  {
    question: '第13題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 0,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 22
  },
  {
    question: '第14題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 1,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 23
  },
  {
    question: '第15題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 2,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 24
  },
  {
    question: '第16題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 3,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 25
  },
  {
    question: '第17題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 0,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 26
  },
  {
    question: '第18題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 1,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 27
  },
  {
    question: '第19題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 2,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 28
  },
  {
    question: '第20題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 29
  },
  {
    question: '第21題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 0,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 30
  },
  {
    question: '第22題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 1,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 31
  },
  {
    question: '第23題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 2,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 32
  },
  {
    question: '第24題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 3,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 33
  },
  {
    question: '第25題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 0,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 34
  },
  {
    question: '第26題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 1,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 35
  },
  {
    question: '第27題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 2,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 36
  },
  {
    question: '第28題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 3,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 37
  },
  {
    question: '第29題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 0,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 38
  },
  {
    question: '第30題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 39
  },
  {
    question: '第31題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 2,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 10
  },
  {
    question: '第32題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 3,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 11
  },
  {
    question: '第33題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 0,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 12
  },
  {
    question: '第34題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 1,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 13
  },
  {
    question: '第35題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 2,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 14
  },
  {
    question: '第36題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 3,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 15
  },
  {
    question: '第37題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 0,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 16
  },
  {
    question: '第38題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 1,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 17
  },
  {
    question: '第39題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 2,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 18
  },
  {
    question: '第40題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 19
  },
  {
    question: '第41題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 0,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 20
  },
  {
    question: '第42題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 1,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 21
  },
  {
    question: '第43題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 2,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 22
  },
  {
    question: '第44題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 3,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 23
  },
  {
    question: '第45題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 0,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 24
  },
  {
    question: '第46題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 1,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 25
  },
  {
    question: '第47題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 2,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 26
  },
  {
    question: '第48題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 3,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 27
  },
  {
    question: '第49題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 0,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 28
  },
  {
    question: '第50題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 29
  },
  {
    question: '第51題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 2,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 30
  },
  {
    question: '第52題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 3,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 31
  },
  {
    question: '第53題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 0,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 32
  },
  {
    question: '第54題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 1,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 33
  },
  {
    question: '第55題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 2,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 34
  },
  {
    question: '第56題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 3,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 35
  },
  {
    question: '第57題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 0,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 36
  },
  {
    question: '第58題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 1,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 37
  },
  {
    question: '第59題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 2,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 38
  },
  {
    question: '第60題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 39
  },
  {
    question: '第61題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 0,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 10
  },
  {
    question: '第62題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 1,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 11
  },
  {
    question: '第63題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 2,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 12
  },
  {
    question: '第64題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 3,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 13
  },
  {
    question: '第65題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 0,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 14
  },
  {
    question: '第66題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 1,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 15
  },
  {
    question: '第67題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 2,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 16
  },
  {
    question: '第68題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 3,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 17
  },
  {
    question: '第69題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 0,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 18
  },
  {
    question: '第70題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 19
  },
  {
    question: '第71題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 2,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 20
  },
  {
    question: '第72題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 3,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 21
  },
  {
    question: '第73題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 0,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 22
  },
  {
    question: '第74題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 1,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 23
  },
  {
    question: '第75題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 2,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 24
  },
  {
    question: '第76題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 3,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 25
  },
  {
    question: '第77題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 0,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 26
  },
  {
    question: '第78題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 1,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 27
  },
  {
    question: '第79題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 2,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 28
  },
  {
    question: '第80題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 29
  },
  {
    question: '第81題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 0,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 30
  },
  {
    question: '第82題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 1,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 31
  },
  {
    question: '第83題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 2,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 32
  },
  {
    question: '第84題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 3,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 33
  },
  {
    question: '第85題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 0,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 34
  },
  {
    question: '第86題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 1,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 35
  },
  {
    question: '第87題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 2,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 36
  },
  {
    question: '第88題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 3,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 37
  },
  {
    question: '第89題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 0,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 38
  },
  {
    question: '第90題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 1,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 39
  },
  {
    question: '第91題：下列何者屬於人工智慧應用？',
    options: ['影像辨識', '網頁設計', '資料輸入', '文字排版'],
    answer: 2,
    explanation: '解析：影像辨識、語音辨識、推薦系統等都屬於人工智慧的典型應用。',
    page: 10
  },
  {
    question: '第92題：機器學習主要目的為何？',
    options: ['提升預測能力', '增加人工', '降低資料', '消除模型'],
    answer: 3,
    explanation: '解析：機器學習的核心在於從資料中學出規律，用來預測或分類。',
    page: 11
  },
  {
    question: '第93題：AI訓練資料最重要的是什麼？',
    options: ['資料品質', '資料量', '資料格式', '以上皆是'],
    answer: 0,
    explanation: '解析：資料品質、資料量與資料格式都會直接影響模型訓練效果。',
    page: 12
  },
  {
    question: '第94題：下列何者為監督式學習？',
    options: ['分類模型', '隨機輸出', '亂數生成', '無訓練'],
    answer: 1,
    explanation: '解析：監督式學習使用有標註資料進行訓練，常見任務為分類與回歸。',
    page: 13
  },
  {
    question: '第95題：AI模型評估指標包含？',
    options: ['準確率', '召回率', 'F1-score', '以上皆是'],
    answer: 2,
    explanation: '解析：模型評估常見指標包含準確率、召回率與 F1-score。',
    page: 14
  },
  {
    question: '第96題：深度學習主要架構為？',
    options: ['神經網路', '資料庫', 'CPU', '記憶體'],
    answer: 3,
    explanation: '解析：深度學習通常以多層神經網路作為主要模型架構。',
    page: 15
  },
  {
    question: '第97題：AI常見應用領域為？',
    options: ['醫療', '金融', '製造', '以上皆是'],
    answer: 0,
    explanation: '解析：人工智慧已廣泛應用於醫療、金融、製造等領域。',
    page: 16
  },
  {
    question: '第98題：資料前處理的目的為何？',
    options: ['提升品質', '減少雜訊', '統一格式', '以上皆是'],
    answer: 1,
    explanation: '解析：資料前處理是為了清理雜訊、補值、標準化與提升資料品質。',
    page: 17
  },
  {
    question: '第99題：AI系統風險包含？',
    options: ['偏誤', '隱私', '安全', '以上皆是'],
    answer: 2,
    explanation: '解析：AI 系統常見風險包含偏誤、隱私與資訊安全議題。',
    page: 18
  },
  {
    question: '第100題：AI治理的重要性為何？',
    options: ['確保公平', '避免風險', '提升可信度', '以上皆是'],
    answer: 3,
    explanation: '解析：AI 治理強調公平、透明、可信任與風險控管。',
    page: 19
  },
];
