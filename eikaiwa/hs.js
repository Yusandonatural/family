/* =========================================================
   えいかいわコース：高校1年〜高校3年の 30ステップ（えいかいわコースだけで つかう）
   - ../study/js/conversation.js の CONV_STEPS（年少〜中3）の うしろに つなげる。まいにち30ぷん の えいかいわロードは 中3までのまま
   - 形は conversation.js と同じ（g: 11=高1 / 12=高2 / 13=高3）
   - 文法のステップに加えて、ネイティブが ふだん本当に使う 会話の表現（あいづち・聞き返し・注文・旅行・SNS・断り方・面接 など）を多めに入れている
   ========================================================= */
(function () {
  'use strict';
  const HS = [
    // ---------------- 高校1年 ----------------
    {
      id: 'h1_smalltalk', g: 11, icon: '☕', title: 'ざつだんを はじめられる',
      cando: 'How’s it going? / What have you been up to? など、ふだんの会話の始め方と返し方ができる（高1）',
      items: [
        { en: "How's it going?", ja: '調子どう？', e: '👋', b: 'going' },
        { en: 'Not bad. How about you?', ja: 'まあまあだよ。そっちは？', e: '🙂', b: 'bad' },
        { en: 'What have you been up to?', ja: '最近どうしてた？', e: '🤔', b: 'up' },
        { en: "I've been pretty busy lately.", ja: '最近けっこう忙しかったんだ', e: '📚', b: 'busy' },
        { en: 'Long time no see!', ja: 'ひさしぶり！', e: '🤗', b: 'time' },
        { en: 'How was your weekend?', ja: '週末はどうだった？', e: '🏞️', b: 'weekend' },
      ],
      talk: [
        { q: "Hey, how's it going?", qja: 'やあ、調子どう？', a: 'Not bad. How about you?', aja: 'まあまあだよ。そっちは？', e: '🙂' },
        { q: 'How was your weekend?', qja: '週末はどうだった？', a: 'It was great. I went hiking.', aja: 'よかったよ。ハイキングに行ったんだ', e: '🥾' },
        { q: 'What have you been up to?', qja: '最近どうしてた？', a: "I've been studying for exams.", aja: '試験勉強をしていたよ', e: '📝' },
      ],
    },
    {
      id: 'h1_react', g: 11, icon: '😮', title: 'あいづちと リアクションが できる',
      cando: 'Really? / No way! / That makes sense. など、相手の話に自然に反応できる（高1）',
      items: [
        { en: 'Really?', ja: 'ほんとに？', e: '😲' },
        { en: 'No way!', ja: 'うそでしょ！', e: '😱', b: 'way' },
        { en: "That's awesome!", ja: 'すごいね！', e: '🤩', b: 'awesome' },
        { en: 'That makes sense.', ja: 'なるほど、わかる', e: '💡', b: 'sense' },
        { en: 'I know what you mean.', ja: '言いたいこと、わかるよ', e: '🤝', b: 'mean' },
        { en: "I'm sorry to hear that.", ja: 'それは残念だったね', e: '😢', b: 'hear' },
      ],
      talk: [
        { q: 'I won first prize in the speech contest!', qja: 'スピーチコンテストで優勝したよ！', a: "No way! That's awesome!", aja: 'うそ！すごいね！', e: '🏆' },
        { q: 'I caught a cold and missed the trip.', qja: 'かぜをひいて旅行に行けなかったんだ', a: "Oh, I'm sorry to hear that.", aja: 'それは残念だったね', e: '🤧' },
        { q: 'It was too hot, so we stayed inside.', qja: '暑すぎたから家の中にいたんだ', a: 'That makes sense.', aja: 'なるほどね', e: '🥵' },
      ],
    },
    {
      id: 'h1_clarify', g: 11, icon: '🔁', title: 'ききかえして かくにんできる',
      cando: 'Sorry, I didn’t catch that. など、聞き取れないときに聞き返したり、意味を確かめたりできる（高1）',
      items: [
        { en: "Sorry, I didn't catch that.", ja: 'ごめん、聞き取れなかった', e: '👂', b: 'catch' },
        { en: 'Could you speak a little more slowly?', ja: 'もう少しゆっくり話してもらえますか', e: '🐢', b: 'slowly' },
        { en: 'What does that word mean?', ja: 'その単語はどういう意味ですか', e: '📖', b: 'word' },
        { en: 'How do you spell it?', ja: 'どうつづりますか', e: '🔤', b: 'spell' },
        { en: 'Do you mean this one?', ja: 'これのことですか', e: '👉', b: 'mean' },
        { en: 'Let me make sure I understand.', ja: 'ちゃんと理解できているか確認させてください', e: '✅', b: 'sure' },
      ],
      talk: [
        { q: 'The meeting starts at ten fifteen in room B.', qja: '会議はB教室で10時15分に始まります', a: "Sorry, I didn't catch that.", aja: 'ごめんなさい、聞き取れませんでした', e: '👂' },
        { q: 'My name is Siobhan.', qja: 'わたしの名前はシボーンです', a: 'How do you spell it?', aja: 'どうつづるの？', e: '🔤' },
        { q: 'Can you pass me that?', qja: 'それ取ってくれる？', a: 'Do you mean this one?', aja: 'これのこと？', e: '👉' },
      ],
    },
    {
      id: 'h1_relative', g: 11, icon: '🏡', title: 'ばしょ・とき・りゆうを くわしく いえる',
      cando: '関係副詞 where / when / why と how を使って、場所・時・理由をくわしく話せる（高1）',
      items: [
        { en: 'This is the town where I grew up.', ja: 'ここはわたしが育った町です', e: '🏘️', b: 'where' },
        { en: 'I remember the day when we first met.', ja: 'わたしたちが初めて会った日を覚えています', e: '📅', b: 'when' },
        { en: "That's the reason why I was late.", ja: 'それがわたしが遅れた理由です', e: '⏰', b: 'why' },
        { en: 'Tell me how you solved the problem.', ja: 'どうやってその問題を解いたのか教えて', e: '🧩', b: 'how' },
        { en: 'Summer is the season when I feel most alive.', ja: '夏はわたしがいちばん元気になる季節です', e: '☀️', b: 'season' },
        { en: 'Is there a place where we can talk?', ja: '話せる場所はありますか', e: '🪑', b: 'place' },
      ],
      talk: [
        { q: 'Where did you grow up?', qja: 'どこで育ったの？', a: 'Nara is the city where I grew up.', aja: '奈良がわたしの育った町だよ', e: '🦌' },
        { q: 'Why were you late this morning?', qja: '今朝はどうして遅れたの？', a: 'The train stopped. That is why I was late.', aja: '電車が止まったんだ。だから遅れたの', e: '🚃' },
        { q: 'Do you remember your first day of high school?', qja: '高校の初日を覚えてる？', a: 'Yes. It was the day when I met you.', aja: 'うん。あなたに会った日だよ', e: '🌸' },
      ],
    },
    {
      id: 'h1_pastperfect', g: 11, icon: '🚉', title: 'もう〜していた（かこかんりょう）が いえる',
      cando: '過去完了 had + 過去分詞 を使って、過去のある時点までに起きていたことを話せる（高1）',
      items: [
        { en: 'When I got to the station, the train had already left.', ja: '駅に着いたとき、電車はもう出てしまっていた', e: '🚉', b: 'already' },
        { en: 'I had never seen snow before I came here.', ja: 'ここに来るまで雪を見たことがなかった', e: '❄️', b: 'never' },
        { en: 'She had lived in London for ten years.', ja: '彼女はロンドンに10年住んでいた', e: '🇬🇧', b: 'lived' },
        { en: 'I realized that I had left my phone at home.', ja: '家にスマホを置いてきたことに気づいた', e: '📱', b: 'left' },
        { en: 'The movie had started when we arrived.', ja: 'わたしたちが着いたとき映画はもう始まっていた', e: '🎬', b: 'started' },
        { en: 'He said he had finished his homework.', ja: '彼は宿題を終えたと言った', e: '📝', b: 'finished' },
      ],
      talk: [
        { q: 'Did you catch the last bus?', qja: '最終バスに間に合った？', a: 'No. It had already left.', aja: 'ううん。もう出ちゃってた', e: '🚌' },
        { q: 'Was it your first time in Hokkaido?', qja: '北海道は初めてだった？', a: 'Yes. I had never been there before.', aja: 'うん。それまで行ったことがなかった', e: '🗻' },
        { q: 'Why did you go back home?', qja: 'どうして家に戻ったの？', a: 'I had forgotten my lunch.', aja: 'お弁当を忘れてたんだ', e: '🍱' },
      ],
    },
    {
      id: 'h1_invite', g: 11, icon: '📲', title: 'さそう・ことわる が しぜんに できる',
      cando: 'Are you free on Saturday? / Sounds good! / Maybe next time. など、誘ったり、感じよく断ったりできる（高1）',
      items: [
        { en: 'Are you free this Saturday?', ja: '今週の土曜日ひま？', e: '📅', b: 'free' },
        { en: 'Do you want to grab lunch?', ja: 'お昼いっしょに食べない？', e: '🍔', b: 'grab' },
        { en: 'Count me in!', ja: 'わたしも行く！（入れて！）', e: '🙋', b: 'Count' },
        { en: "I'd love to, but I can't.", ja: '行きたいけど、行けないんだ', e: '🙏', b: 'love' },
        { en: 'Maybe next time.', ja: 'また今度ね', e: '🔜', b: 'next' },
        { en: 'Let me check my schedule.', ja: '予定を確認させて', e: '🗓️', b: 'schedule' },
      ],
      talk: [
        { q: 'Do you want to grab lunch?', qja: 'お昼いっしょに食べない？', a: 'Sounds good! Where should we go?', aja: 'いいね！どこに行こうか？', e: '🍜' },
        { q: 'Are you free this Saturday?', qja: '今週の土曜日ひま？', a: 'Let me check my schedule.', aja: '予定を確認させて', e: '🗓️' },
        { q: 'Do you want to come to the movies tonight?', qja: '今夜映画に行かない？', a: "I'd love to, but I can't. Maybe next time.", aja: '行きたいけど無理なんだ。また今度ね', e: '🎬' },
      ],
    },
    {
      id: 'h1_school', g: 11, icon: '🏫', title: 'がっこうせいかつを はなせる',
      cando: '部活・テスト・宿題など、高校生活でよく使う表現で話せる（高1）',
      items: [
        { en: 'I have a big test tomorrow.', ja: '明日大事なテストがあるんだ', e: '📝', b: 'test' },
        { en: "I'm on the basketball team.", ja: 'バスケ部に入っています', e: '🏀', b: 'team' },
        { en: 'I stayed up late studying.', ja: '夜おそくまで勉強していた', e: '🌙', b: 'late' },
        { en: 'Can I borrow your notes?', ja: 'ノート借りてもいい？', e: '📒', b: 'borrow' },
        { en: "What's your favorite subject?", ja: 'いちばん好きな教科は何？', e: '📚', b: 'subject' },
        { en: 'We have a lot of homework today.', ja: '今日は宿題がたくさんある', e: '😩', b: 'homework' },
      ],
      talk: [
        { q: 'You look tired. Are you okay?', qja: 'つかれてるね。だいじょうぶ？', a: 'I stayed up late studying.', aja: '夜おそくまで勉強してたんだ', e: '😪' },
        { q: 'Which club are you in?', qja: '何部に入ってるの？', a: "I'm on the basketball team.", aja: 'バスケ部だよ', e: '🏀' },
        { q: 'I was absent yesterday. Can I borrow your notes?', qja: '昨日休んだんだ。ノート借りていい？', a: 'Sure. Here you go.', aja: 'いいよ。はい、どうぞ', e: '📒' },
      ],
    },
    {
      id: 'h1_feelings', g: 11, icon: '💓', title: 'きもちを こまかく つたえられる',
      cando: 'nervous / relieved / looking forward to など、いろいろな気持ちを細かく言える（高1）',
      items: [
        { en: "I'm a little nervous.", ja: 'ちょっと緊張してる', e: '😬', b: 'nervous' },
        { en: "I'm so relieved.", ja: 'ほんとにほっとした', e: '😮‍💨', b: 'relieved' },
        { en: "I'm really looking forward to it.", ja: 'それがすごく楽しみ', e: '🤩', b: 'forward' },
        { en: "That's so frustrating.", ja: 'ほんとにイライラする', e: '😤', b: 'frustrating' },
        { en: "I'm exhausted.", ja: 'くたくただよ', e: '🥱', b: 'exhausted' },
        { en: "I can't wait!", ja: '待ちきれない！', e: '🎉', b: 'wait' },
      ],
      talk: [
        { q: 'How do you feel about the concert?', qja: 'コンサートはどう？', a: "I'm really looking forward to it.", aja: 'すごく楽しみだよ', e: '🎤' },
        { q: 'You passed the exam!', qja: '試験に合格したよ！', a: "Really? I'm so relieved.", aja: 'ほんと？ほっとした', e: '😮‍💨' },
        { q: 'How was the marathon?', qja: 'マラソンはどうだった？', a: "It was fun, but I'm exhausted.", aja: '楽しかったけど、くたくた', e: '🏃' },
      ],
    },
    {
      id: 'h1_participle', g: 11, icon: '🚶', title: '〜しながら・〜して（ぶんしこうぶん）が いえる',
      cando: '分詞構文（Walking 〜, Having finished 〜, Seen from 〜）を使って、文をつなげて話せる（高1）',
      items: [
        { en: 'Walking along the street, I met an old friend.', ja: '通りを歩いていると、昔の友だちに会った', e: '🚶', b: 'Walking' },
        { en: 'Having finished my homework, I watched TV.', ja: '宿題を終えてから、テレビを見た', e: '📺', b: 'Having' },
        { en: 'Seen from here, the mountain looks beautiful.', ja: 'ここから見ると、その山は美しく見える', e: '🏔️', b: 'Seen' },
        { en: 'Feeling tired, I went to bed early.', ja: 'つかれていたので、早くねた', e: '🛏️', b: 'Feeling' },
        { en: 'She sat on the bench, reading a book.', ja: '彼女は本を読みながらベンチにすわっていた', e: '📖', b: 'reading' },
        { en: 'Not knowing what to say, I kept quiet.', ja: '何と言えばいいかわからず、だまっていた', e: '🤐', b: 'knowing' },
      ],
      talk: [
        { q: 'What happened on your way home?', qja: '帰り道で何があったの？', a: 'Walking home, I saw a rainbow.', aja: '歩いて帰っていたら、にじが見えたよ', e: '🌈' },
        { q: 'What did you do after dinner?', qja: '夕食のあと何をした？', a: 'Having washed the dishes, I read a book.', aja: 'お皿を洗ってから本を読んだ', e: '🍽️' },
        { q: 'Why did you leave the party early?', qja: 'どうしてパーティーを早く出たの？', a: 'Feeling sick, I went home.', aja: '気分が悪かったので帰ったんだ', e: '🤒' },
      ],
    },
    {
      id: 'h1_cafe', g: 11, icon: '🥤', title: 'カフェや おみせで ちゅうもんできる',
      cando: 'Can I get 〜? / For here or to go? など、店員とのリアルなやりとりができる（高1）',
      items: [
        { en: 'Can I get a coffee, please?', ja: 'コーヒーをひとつください', e: '☕', b: 'get' },
        { en: 'For here or to go?', ja: '店内で召し上がりますか、お持ち帰りですか', e: '🛍️', b: 'here' },
        { en: 'To go, please.', ja: '持ち帰りでお願いします', e: '🥡' },
        { en: 'Could we have the check, please?', ja: 'お会計をお願いします', e: '🧾', b: 'check' },
        { en: 'Is this seat taken?', ja: 'この席はあいていますか', e: '💺', b: 'taken' },
        { en: "It's on me.", ja: 'ここはわたしがおごるよ', e: '💳', b: 'me' },
      ],
      talk: [
        { q: 'Hi, what can I get for you?', qja: 'いらっしゃいませ、ご注文は？', a: 'Can I get a coffee, please?', aja: 'コーヒーをひとつください', e: '☕' },
        { q: 'For here or to go?', qja: '店内ですか、お持ち帰りですか？', a: 'To go, please.', aja: '持ち帰りでお願いします', e: '🥡' },
        { q: 'Excuse me, is this seat taken?', qja: 'すみません、この席はあいていますか？', a: "No, it's free. Go ahead.", aja: 'いいえ、あいてますよ。どうぞ', e: '💺' },
      ],
    },

    // ---------------- 高校2年 ----------------
    {
      id: 'h2_travel', g: 12, icon: '✈️', title: 'くうこうと ホテルで こまらない',
      cando: 'チェックイン・入国審査・交通など、海外旅行で実際に使うやりとりができる（高2）',
      items: [
        { en: "I'd like to check in, please.", ja: 'チェックインをお願いします', e: '🏨', b: 'check' },
        { en: "What's the purpose of your visit?", ja: '訪問の目的は何ですか', e: '🛂', b: 'purpose' },
        { en: "I'm here for sightseeing.", ja: '観光で来ました', e: '📸', b: 'sightseeing' },
        { en: 'Where can I catch a taxi?', ja: 'タクシーはどこで乗れますか', e: '🚕', b: 'taxi' },
        { en: "My suitcase didn't come out.", ja: 'スーツケースが出てきませんでした', e: '🧳', b: 'suitcase' },
        { en: "What's the password for the internet?", ja: 'インターネットのパスワードは何ですか', e: '📶', b: 'password' },
      ],
      talk: [
        { q: "What's the purpose of your visit?", qja: '訪問の目的は何ですか？', a: "I'm here for sightseeing.", aja: '観光です', e: '📸' },
        { q: 'How long will you be staying?', qja: 'どのくらい滞在しますか？', a: 'For about a week.', aja: '1週間ほどです', e: '📅' },
        { q: 'Good evening. How can I help you?', qja: 'こんばんは。ご用件は？', a: "I'd like to check in, please.", aja: 'チェックインをお願いします', e: '🏨' },
      ],
    },
    {
      id: 'h2_trouble', g: 12, icon: '🆘', title: 'こまったときに たすけを もとめられる',
      cando: '道に迷った・物をなくした・体調が悪いなど、困ったときに助けを求められる（高2）',
      items: [
        { en: "I think I'm lost.", ja: '道に迷ったみたいです', e: '🗺️', b: 'lost' },
        { en: 'I lost my wallet.', ja: 'さいふをなくしました', e: '👛', b: 'wallet' },
        { en: 'Could you help me, please?', ja: '助けていただけますか', e: '🙏', b: 'help' },
        { en: "I don't feel well.", ja: '気分が悪いです', e: '🤒', b: 'feel' },
        { en: 'Where is the nearest hospital?', ja: 'いちばん近い病院はどこですか', e: '🏥', b: 'nearest' },
        { en: 'Please call an ambulance.', ja: '救急車を呼んでください', e: '🚑', b: 'ambulance' },
      ],
      talk: [
        { q: 'You look worried. What happened?', qja: '心配そうだね。どうしたの？', a: 'I lost my wallet on the train.', aja: '電車でさいふをなくしたんです', e: '👛' },
        { q: 'Are you okay?', qja: 'だいじょうぶですか？', a: "I don't feel well. I have a headache.", aja: '気分が悪いです。頭が痛いです', e: '🤕' },
        { q: 'Can I help you with something?', qja: '何かお手伝いしましょうか？', a: "Yes, please. I think I'm lost.", aja: 'お願いします。道に迷ったみたいで', e: '🗺️' },
      ],
    },
    {
      id: 'h2_regret', g: 12, icon: '🌧️', title: 'もし〜だったら・〜すればよかった が いえる',
      cando: '仮定法過去完了（If I had 〜, I would have 〜）と should have 〜 で、過去への後悔や想像を話せる（高2）',
      items: [
        { en: 'If I had studied harder, I would have passed.', ja: 'もっと勉強していたら、合格していたのに', e: '📚', b: 'studied' },
        { en: 'I wish I had brought an umbrella.', ja: 'かさを持ってくればよかった', e: '☔', b: 'brought' },
        { en: 'I should have left home earlier.', ja: 'もっと早く家を出ればよかった', e: '⏰', b: 'should' },
        { en: "If you hadn't helped me, I couldn't have finished.", ja: 'あなたが手伝ってくれなかったら、終わらなかった', e: '🤝', b: 'helped' },
        { en: 'If I had known, I would have told you.', ja: '知っていたら、教えていたのに', e: '🤫', b: 'known' },
        { en: 'You should have seen it!', ja: 'あなたにも見せたかった！', e: '🎆', b: 'seen' },
      ],
      talk: [
        { q: 'How was the test?', qja: 'テストどうだった？', a: 'Not good. I should have studied more.', aja: 'だめだった。もっと勉強すればよかった', e: '😞' },
        { q: 'Why are you all wet?', qja: 'どうしてびしょぬれなの？', a: 'I wish I had brought an umbrella.', aja: 'かさを持ってくればよかった', e: '☔' },
        { q: 'Did you know about the party?', qja: 'パーティーのこと知ってた？', a: 'No. If I had known, I would have come.', aja: 'ううん。知ってたら行ったのに', e: '🎉' },
      ],
    },
    {
      id: 'h2_guess', g: 12, icon: '🕵️', title: 'たぶん〜だ・〜に ちがいない が いえる',
      cando: 'must / may / might / can’t と must have 〜 を使って、推測を話せる（高2）',
      items: [
        { en: 'He must be tired.', ja: '彼はつかれているにちがいない', e: '😪', b: 'must' },
        { en: 'She may have forgotten about it.', ja: '彼女はそれを忘れたのかもしれない', e: '🤔', b: 'forgotten' },
        { en: "That can't be true.", ja: 'それが本当のはずがない', e: '🙅', b: 'true' },
        { en: 'It might rain this afternoon.', ja: '午後は雨がふるかもしれない', e: '🌦️', b: 'might' },
        { en: 'You must have been surprised.', ja: 'びっくりしたでしょうね', e: '😲', b: 'surprised' },
        { en: 'They must have left already.', ja: '彼らはもう出発したにちがいない', e: '🚗', b: 'left' },
      ],
      talk: [
        { q: 'Ken is not answering his phone.', qja: 'ケンが電話に出ないんだ', a: 'He might be asleep.', aja: 'ねているのかもね', e: '😴' },
        { q: 'I met a famous singer at the station!', qja: '駅で有名な歌手に会ったよ！', a: 'You must have been surprised.', aja: 'びっくりしたでしょう', e: '🎤' },
        { q: 'Mika got one hundred on every test.', qja: 'ミカは全部のテストで100点だったよ', a: "That can't be true!", aja: 'そんなはずない！', e: '💯' },
      ],
    },
    {
      id: 'h2_agree', g: 12, icon: '🤝', title: 'さんせい・はんたいを かんじよく いえる',
      cando: 'I totally agree. / I see your point, but 〜 など、相手を尊重しながら賛成・反対を言える（高2）',
      items: [
        { en: 'I totally agree.', ja: 'まったく同感です', e: '👍', b: 'agree' },
        { en: "That's a good point.", ja: 'いい指摘だね', e: '💡', b: 'point' },
        { en: "I see your point, but I don't agree.", ja: '言いたいことはわかるけど、賛成はできない', e: '🤔', b: 'see' },
        { en: "I'm not so sure about that.", ja: 'それはどうかなあ', e: '🤨', b: 'sure' },
        { en: 'I see it a little differently.', ja: 'わたしは少しちがう見方をしています', e: '🔍', b: 'differently' },
        { en: 'Fair enough.', ja: 'それならしかたないね／もっともだね', e: '⚖️', b: 'enough' },
      ],
      talk: [
        { q: 'I think we should start earlier.', qja: 'もっと早く始めたほうがいいと思う', a: "That's a good point. I totally agree.", aja: 'いい指摘だね。賛成', e: '👍' },
        { q: 'Smartphones should be banned at school.', qja: '学校でスマホは禁止すべきだよ', a: "I see your point, but I don't agree.", aja: '言いたいことはわかるけど、賛成できないな', e: '📱' },
        { q: "I can't come because I have practice.", qja: '練習があるから行けないんだ', a: 'Fair enough. Maybe next time.', aja: 'それならしかたないね。また今度', e: '⚽' },
      ],
    },
    {
      id: 'h2_suggest', g: 12, icon: '💭', title: 'ていあんが できる',
      cando: 'Why don’t we 〜? / How about 〜? / What if we 〜? など、いろいろな形で提案できる（高2）',
      items: [
        { en: "Why don't we take a break?", ja: 'ひと休みしない？', e: '☕', b: 'break' },
        { en: 'How about meeting at six?', ja: '6時に会うのはどう？', e: '🕕', b: 'meeting' },
        { en: "Let's split the bill.", ja: 'わりかんにしよう', e: '🧾', b: 'split' },
        { en: 'Shall I give you a hand?', ja: '手伝おうか？', e: '🤲', b: 'hand' },
        { en: 'What if we try again tomorrow?', ja: '明日もう一回やってみるのはどう？', e: '🔁', b: 'tomorrow' },
        { en: 'Maybe we should ask the teacher.', ja: '先生に聞いたほうがいいかもね', e: '🧑‍🏫', b: 'should' },
      ],
      talk: [
        { q: "I'm so tired of studying.", qja: '勉強にもうつかれたよ', a: "Why don't we take a break?", aja: 'ひと休みしようよ', e: '☕' },
        { q: 'What time should we meet?', qja: '何時に会う？', a: 'How about six at the station?', aja: '駅に6時はどう？', e: '🕕' },
        { q: 'This box is so heavy.', qja: 'この箱すごく重い', a: 'Shall I give you a hand?', aja: '手伝おうか？', e: '📦' },
      ],
    },
    {
      id: 'h2_online', g: 12, icon: '💻', title: 'メッセージと オンラインで やりとりできる',
      cando: 'text / link / on mute など、スマホやオンライン通話でよく使う表現が使える（高2）',
      items: [
        { en: "I'll text you later.", ja: 'あとでメッセージ送るね', e: '💬', b: 'text' },
        { en: 'Did you get my message?', ja: 'わたしのメッセージ届いた？', e: '📩', b: 'message' },
        { en: 'Can you send me the link?', ja: 'リンクを送ってくれる？', e: '🔗', b: 'link' },
        { en: 'My battery is about to die.', ja: 'スマホの電池が切れそう', e: '🔋', b: 'battery' },
        { en: "I think you're on mute.", ja: 'ミュートになってるみたいだよ', e: '🔇', b: 'mute' },
        { en: 'Can you hear me okay?', ja: 'ちゃんと聞こえてる？', e: '🎧', b: 'hear' },
      ],
      talk: [
        { q: 'Did you get my message?', qja: 'メッセージ届いた？', a: "Sorry, I didn't see it. I'll check now.", aja: 'ごめん、見てなかった。今見るね', e: '📩' },
        { q: 'Hello? Can you hear me okay?', qja: 'もしもし？ちゃんと聞こえる？', a: 'Yes, I can hear you clearly.', aja: 'うん、はっきり聞こえるよ', e: '🎧' },
        { q: "Let's talk about it later.", qja: 'そのことはあとで話そう', a: "Okay. I'll text you tonight.", aja: 'わかった。今夜メッセージするね', e: '💬' },
      ],
    },
    {
      id: 'h2_sorry', g: 12, icon: '🙇', title: 'あやまる・おれいを いう・こたえる',
      cando: 'My bad. / No worries. / I really appreciate it. など、くだけた場面とていねいな場面で謝る・お礼を言う・返すができる（高2）',
      items: [
        { en: 'My bad.', ja: 'ごめん、わたしのせいだ', e: '🙈', b: 'bad' },
        { en: "I'm so sorry for being late.", ja: '遅れて本当にごめんなさい', e: '⏰', b: 'late' },
        { en: 'No worries.', ja: '気にしないで', e: '😌', b: 'worries' },
        { en: 'Thanks a lot for your help.', ja: '手伝ってくれて本当にありがとう', e: '🙏', b: 'help' },
        { en: 'I really appreciate it.', ja: '本当に感謝しています', e: '💐', b: 'appreciate' },
        { en: "Don't mention it.", ja: 'どういたしまして（気にしないで）', e: '👋', b: 'mention' },
      ],
      talk: [
        { q: "I'm so sorry for being late.", qja: '遅れて本当にごめんね', a: "No worries. We just started.", aja: '気にしないで。今始めたところ', e: '😌' },
        { q: 'I fixed your bike for you.', qja: '自転車を直しておいたよ', a: 'Thank you so much. I really appreciate it.', aja: '本当にありがとう。感謝してる', e: '🚲' },
        { q: 'Thanks a lot for your help.', qja: '手伝ってくれてありがとう', a: "Don't mention it.", aja: 'どういたしまして', e: '👋' },
      ],
    },
    {
      id: 'h2_emphasis', g: 12, icon: '❗', title: 'つよく いいたいことを きょうちょうできる',
      cando: '強調構文 It is 〜 that / who と not only 〜 but also などで、大事なところを強調できる（高2）',
      items: [
        { en: 'It was Ken who broke the window.', ja: '窓を割ったのはケンだった', e: '🪟', b: 'who' },
        { en: 'It was in Kyoto that I met her.', ja: '彼女に会ったのは京都でだった', e: '⛩️', b: 'that' },
        { en: 'He is not only kind but also funny.', ja: '彼はやさしいだけでなく、おもしろい', e: '😄', b: 'only' },
        { en: 'What I need now is some sleep.', ja: '今わたしに必要なのは睡眠です', e: '😴', b: 'need' },
        { en: 'I do want to see you again.', ja: 'またぜひ会いたいです', e: '🤗', b: 'do' },
        { en: 'The more you practice, the better you get.', ja: '練習すればするほど上手になる', e: '📈', b: 'better' },
      ],
      talk: [
        { q: 'Who called you last night?', qja: '昨日の夜だれが電話してきたの？', a: 'It was my grandmother who called me.', aja: '電話してきたのはおばあちゃんだよ', e: '👵' },
        { q: 'What do you want most now?', qja: '今いちばんほしいものは？', a: 'What I want most is a long vacation.', aja: 'いちばんほしいのは長い休みだよ', e: '🏖️' },
        { q: 'How can I get better at English?', qja: 'どうすれば英語がうまくなる？', a: 'The more you speak, the better you get.', aja: '話せば話すほど上手になるよ', e: '🗣️' },
      ],
    },
    {
      id: 'h2_reported', g: 12, icon: '🗨️', title: 'ひとが いったことを つたえられる',
      cando: '話法（said that 〜 / asked me where 〜 / told me not to 〜）で、人の言ったことを伝えられる（高2）',
      items: [
        { en: 'She said that she was busy.', ja: '彼女は忙しいと言っていた', e: '💼', b: 'said' },
        { en: 'He asked me where I lived.', ja: '彼はわたしにどこに住んでいるかたずねた', e: '🏠', b: 'asked' },
        { en: 'My mom told me not to worry.', ja: '母は心配しないでと言った', e: '👩', b: 'worry' },
        { en: 'They said they would come later.', ja: '彼らはあとで来ると言っていた', e: '🚶', b: 'would' },
        { en: 'The teacher asked if we were ready.', ja: '先生はわたしたちに準備ができたかたずねた', e: '🧑‍🏫', b: 'if' },
        { en: 'He told me that he had a cold.', ja: '彼はかぜをひいていると言った', e: '🤧', b: 'told' },
      ],
      talk: [
        { q: 'Is Yui coming today?', qja: 'ユイは今日来る？', a: 'She said that she was busy.', aja: '忙しいって言ってたよ', e: '💼' },
        { q: 'What did the doctor say?', qja: '医者は何て言ってた？', a: 'He told me to rest for a few days.', aja: '何日か休むように言われた', e: '🛌' },
        { q: 'What did the new student ask you?', qja: '転校生は何を聞いてきたの？', a: 'He asked me where the library was.', aja: '図書館がどこか聞かれたよ', e: '📚' },
      ],
    },

    // ---------------- 高校3年 ----------------
    {
      id: 'h3_explain', g: 13, icon: '🧑‍🏫', title: 'わかりやすく せつめいできる',
      cando: 'In other words / For example / The point is 〜 などで、相手にわかりやすく説明できる（高3）',
      items: [
        { en: 'Let me explain how it works.', ja: 'どういう仕組みか説明させてください', e: '⚙️', b: 'explain' },
        { en: 'In other words, it saves time.', ja: '言いかえると、時間の節約になるということです', e: '⏱️', b: 'words' },
        { en: 'For example, you can use it on the train.', ja: 'たとえば、電車の中で使えます', e: '🚃', b: 'example' },
        { en: 'The point is that we need more time.', ja: '要するに、もっと時間が必要だということです', e: '📌', b: 'point' },
        { en: "To put it simply, it's like a map.", ja: 'かんたんに言うと、地図のようなものです', e: '🗺️', b: 'simply' },
        { en: 'Does that make sense?', ja: 'わかりますか', e: '❓', b: 'sense' },
      ],
      talk: [
        { q: "I don't understand this app.", qja: 'このアプリがわからない', a: 'Let me explain how it works.', aja: 'どういう仕組みか説明するね', e: '📱' },
        { q: 'So what is the problem?', qja: 'で、何が問題なの？', a: 'The point is that we need more time.', aja: '要するに、もっと時間が必要なんだ', e: '📌' },
        { q: 'Can you give me an example?', qja: '例を挙げてくれる？', a: 'For example, you can use it on the train.', aja: 'たとえば、電車の中で使えるよ', e: '🚃' },
      ],
    },
    {
      id: 'h3_discuss', g: 13, icon: '🗣️', title: 'はなしあいに さんかできる',
      cando: 'On the other hand / There are pros and cons / Can I jump in? など、話し合いで発言できる（高3）',
      items: [
        { en: 'What do you think about this issue?', ja: 'この問題についてどう思いますか', e: '🤔', b: 'issue' },
        { en: 'On the other hand, it costs a lot.', ja: '一方で、お金がたくさんかかります', e: '💸', b: 'hand' },
        { en: 'There are pros and cons.', ja: '良い点と悪い点があります', e: '⚖️', b: 'pros' },
        { en: "I'd like to add something.", ja: 'ひとつ付け加えたいです', e: '➕', b: 'add' },
        { en: 'Can I jump in here?', ja: 'ちょっといいですか（話に入ってもいいですか）', e: '✋', b: 'jump' },
        { en: "Let's get back to the topic.", ja: '話をもとにもどしましょう', e: '↩️', b: 'topic' },
      ],
      talk: [
        { q: 'What do you think about online classes?', qja: 'オンライン授業についてどう思う？', a: 'There are pros and cons.', aja: '良い点と悪い点があるね', e: '💻' },
        { q: 'They are convenient, right?', qja: '便利でしょう？', a: "Yes, but on the other hand, it's hard to focus.", aja: 'うん、でも一方で集中しにくいよ', e: '😵' },
        { q: 'Does anyone have anything to add?', qja: 'ほかに付け加えたい人はいますか？', a: "Yes. I'd like to add something.", aja: 'はい。ひとつ付け加えたいです', e: '✋' },
      ],
    },
    {
      id: 'h3_present', g: 13, icon: '📊', title: 'みんなの まえで はっぴょうできる',
      cando: 'Today I’m going to talk about 〜 / As you can see 〜 / To sum up 〜 など、発表の流れどおりに話せる（高3）',
      items: [
        { en: "Today I'm going to talk about food waste.", ja: '今日は食品ロスについてお話しします', e: '🍱', b: 'talk' },
        { en: 'Please look at this graph.', ja: 'このグラフを見てください', e: '📈', b: 'graph' },
        { en: 'As you can see, the number is increasing.', ja: 'ごらんのとおり、数は増えています', e: '⬆️', b: 'increasing' },
        { en: 'To sum up, we should act now.', ja: 'まとめると、わたしたちは今行動すべきです', e: '📝', b: 'sum' },
        { en: 'Thank you for your attention.', ja: 'ご清聴ありがとうございました', e: '🙇', b: 'attention' },
        { en: 'Does anyone have any questions?', ja: '何か質問はありますか', e: '🙋', b: 'questions' },
      ],
      talk: [
        { q: 'What is your presentation about?', qja: '発表のテーマは何？', a: "I'm going to talk about food waste.", aja: '食品ロスについて話すよ', e: '🍱' },
        { q: 'What does this graph show?', qja: 'このグラフは何を表していますか？', a: 'As you can see, the number is increasing.', aja: 'ごらんのとおり、数が増えています', e: '📈' },
        { q: 'So what is your conclusion?', qja: 'それで、結論は？', a: 'To sum up, we should act now.', aja: 'まとめると、今行動すべきです', e: '📝' },
      ],
    },
    {
      id: 'h3_although', g: 13, icon: '🌦️', title: '〜だけれど・たとえ〜でも が いえる',
      cando: 'although / even if / no matter what / whatever などを使って、譲歩や対比を話せる（高3）',
      items: [
        { en: 'Although it was raining, we went out.', ja: '雨がふっていたけれど、わたしたちは出かけた', e: '🌧️', b: 'Although' },
        { en: "Even if it's hard, I'll keep trying.", ja: 'たとえ大変でも、がんばり続けます', e: '💪', b: 'Even' },
        { en: "No matter what happens, I'll be there.", ja: '何があっても、そこに行きます', e: '🤞', b: 'matter' },
        { en: "Some people like it, while others don't.", ja: '好きな人もいれば、そうでない人もいる', e: '👥', b: 'while' },
        { en: "Whatever you choose, I'll support you.", ja: '何を選んでも、応援するよ', e: '📣', b: 'Whatever' },
        { en: 'However hard it is, never give up.', ja: 'どんなに大変でも、あきらめないで', e: '🔥', b: 'However' },
      ],
      talk: [
        { q: 'Did you go to the festival in the rain?', qja: '雨の中、お祭りに行ったの？', a: 'Yes. Although it was raining, it was fun.', aja: 'うん。雨だったけど楽しかった', e: '🏮' },
        { q: 'What if you fail the exam?', qja: '試験に落ちたらどうする？', a: "Even if I fail, I'll try again.", aja: 'たとえ落ちても、またがんばるよ', e: '📚' },
        { q: "I'm not sure which university to choose.", qja: 'どの大学を選べばいいかわからない', a: "Whatever you choose, I'll support you.", aja: '何を選んでも応援するよ', e: '📣' },
      ],
    },
    {
      id: 'h3_interview', g: 13, icon: '🎓', title: 'めんせつで じぶんの ことを はなせる',
      cando: '志望理由・長所・経験など、進学や留学の面接でよく聞かれることに答えられる（高3）',
      items: [
        { en: 'Why do you want to study at this university?', ja: 'なぜこの大学で学びたいのですか', e: '🏛️', b: 'university' },
        { en: "I'm interested in international relations.", ja: '国際関係に興味があります', e: '🌐', b: 'interested' },
        { en: 'My strength is that I never give up.', ja: 'わたしの長所はあきらめないことです', e: '💪', b: 'strength' },
        { en: 'I want to make use of my experience.', ja: '自分の経験を生かしたいです', e: '🧭', b: 'experience' },
        { en: "I'd like to contribute to society.", ja: '社会に貢献したいです', e: '🤝', b: 'contribute' },
        { en: 'I was the captain of the tennis team.', ja: 'テニス部のキャプテンでした', e: '🎾', b: 'captain' },
      ],
      talk: [
        { q: 'Why do you want to study at this university?', qja: 'なぜこの大学で学びたいのですか？', a: "I'm interested in international relations.", aja: '国際関係に興味があるからです', e: '🌐' },
        { q: 'What is your strength?', qja: 'あなたの長所は何ですか？', a: 'My strength is that I never give up.', aja: 'あきらめないことです', e: '💪' },
        { q: 'What did you do in high school?', qja: '高校では何をしましたか？', a: 'I was the captain of the tennis team.', aja: 'テニス部のキャプテンでした', e: '🎾' },
      ],
    },
    {
      id: 'h3_work', g: 13, icon: '🧑‍💼', title: 'アルバイトや しごとで やりとりできる',
      cando: 'I’m running late. / Let me get back to you. など、アルバイトや仕事の場面で使うやりとりができる（高3）',
      items: [
        { en: 'I work part-time at a convenience store.', ja: 'コンビニでアルバイトをしています', e: '🏪', b: 'part-time' },
        { en: 'Could I take Saturday off?', ja: '土曜日を休んでもいいですか', e: '📅', b: 'off' },
        { en: "I'm running a little late.", ja: '少し遅れています', e: '🏃', b: 'running' },
        { en: "I'll be there in five minutes.", ja: '5分で着きます', e: '⏱️', b: 'minutes' },
        { en: 'Let me get back to you.', ja: 'あとでお返事します', e: '📞', b: 'back' },
        { en: 'Could you give me a hand?', ja: 'ちょっと手伝ってもらえますか', e: '🤲', b: 'hand' },
      ],
      talk: [
        { q: 'Where are you? The shift starts now.', qja: 'どこ？シフトが今始まるよ', a: "Sorry, I'm running a little late.", aja: 'すみません、少し遅れています', e: '🏃' },
        { q: 'Can you work this Saturday?', qja: '今週の土曜日、入れる？', a: 'Let me check and get back to you.', aja: '確認してあとでお返事します', e: '📞' },
        { q: 'Do you have a part-time job?', qja: 'アルバイトしてる？', a: 'Yes. I work at a convenience store.', aja: 'うん。コンビニで働いてるよ', e: '🏪' },
      ],
    },
    {
      id: 'h3_society', g: 13, icon: '🌏', title: 'しゃかいの もんだいを はなせる',
      cando: '環境・高齢化・情報など、社会の問題について自分の考えを話せる（高3）',
      items: [
        { en: 'Climate change is a serious problem.', ja: '気候変動は深刻な問題です', e: '🌡️', b: 'serious' },
        { en: 'Japan is facing an aging society.', ja: '日本は高齢化社会に直面しています', e: '👴', b: 'aging' },
        { en: 'Social media can spread false information.', ja: 'SNSはまちがった情報を広めることがあります', e: '📲', b: 'false' },
        { en: 'Everyone should have access to education.', ja: 'だれもが教育を受けられるべきです', e: '🏫', b: 'access' },
        { en: 'We need to find a solution together.', ja: 'いっしょに解決策を見つける必要があります', e: '🧩', b: 'solution' },
        { en: 'Each of us can make a difference.', ja: 'わたしたち一人ひとりが変化を起こせます', e: '🌱', b: 'difference' },
      ],
      talk: [
        { q: 'What problem worries you the most?', qja: 'いちばん心配な問題は何？', a: 'Climate change is a serious problem.', aja: '気候変動は深刻な問題だと思う', e: '🌡️' },
        { q: 'Is social media good or bad?', qja: 'SNSは良いもの、悪いもの？', a: 'It is useful, but it can spread false information.', aja: '便利だけど、まちがった情報も広まるよ', e: '📲' },
        { q: 'Can one person really change anything?', qja: '一人で本当に何か変えられる？', a: 'Yes. Each of us can make a difference.', aja: 'うん。一人ひとりが変化を起こせるよ', e: '🌱' },
      ],
    },
    {
      id: 'h3_idiom', g: 13, icon: '🍰', title: 'かいわで よくつかう イディオムが わかる',
      cando: 'a piece of cake / break a leg / it’s up to you など、ネイティブが会話でよく使う決まり文句がわかる・使える（高3）',
      items: [
        { en: "It's a piece of cake.", ja: 'そんなのかんたんだよ', e: '🍰', b: 'cake' },
        { en: 'Break a leg!', ja: 'がんばってね！（本番前に）', e: '🎭', b: 'leg' },
        { en: "I'm on my way.", ja: '今向かってるところ', e: '🚶', b: 'way' },
        { en: 'Take it easy.', ja: '無理しないでね／じゃあね', e: '😌', b: 'easy' },
        { en: "It's up to you.", ja: 'あなたが決めていいよ', e: '🫵', b: 'up' },
        { en: 'Better late than never.', ja: 'おそくてもやらないよりはまし', e: '⌛', b: 'never' },
      ],
      talk: [
        { q: 'Was the test difficult?', qja: 'テストは難しかった？', a: "No, it was a piece of cake.", aja: 'ううん、かんたんだったよ', e: '🍰' },
        { q: 'My piano recital is tomorrow.', qja: '明日ピアノの発表会なんだ', a: 'Break a leg!', aja: 'がんばってね！', e: '🎹' },
        { q: 'Should we eat pizza or sushi?', qja: 'ピザにする？おすし？', a: "It's up to you.", aja: 'あなたが決めていいよ', e: '🍕' },
      ],
    },
    {
      id: 'h3_polite', g: 13, icon: '✉️', title: 'ていねいな おねがいと メールが かける',
      cando: 'I was wondering if 〜 / Would you mind 〜? / I look forward to 〜 など、目上の人へのていねいな依頼やメールの表現が使える（高3）',
      items: [
        { en: 'I was wondering if you could help me.', ja: '手伝っていただけないかと思いまして', e: '🙏', b: 'wondering' },
        { en: 'Would you mind opening the window?', ja: '窓を開けていただけますか', e: '🪟', b: 'mind' },
        { en: "I'm afraid I can't make it.", ja: 'あいにくうかがえそうにありません', e: '🙇', b: 'afraid' },
        { en: 'Please let me know if you have any questions.', ja: 'ご質問があればお知らせください', e: '📧', b: 'know' },
        { en: 'I look forward to hearing from you.', ja: 'お返事をお待ちしています', e: '📬', b: 'hearing' },
        { en: 'Thank you for your time.', ja: 'お時間をいただきありがとうございます', e: '⏳', b: 'time' },
      ],
      talk: [
        { q: 'Would you mind opening the window?', qja: '窓を開けていただけますか？', a: 'Not at all.', aja: 'もちろん、いいですよ', e: '🪟' },
        { q: 'Can you come to the meeting on Friday?', qja: '金曜日の会議に来られますか？', a: "I'm afraid I can't make it.", aja: 'あいにく行けそうにありません', e: '🙇' },
        { q: 'What can I do for you?', qja: '何かご用ですか？', a: 'I was wondering if you could check my essay.', aja: '作文を見ていただけないかと思いまして', e: '📝' },
      ],
    },
    {
      id: 'h3_debate', g: 13, icon: '🏁', title: 'りゆうを あげて いけんを まとめて はなせる',
      cando: '主張・理由・反対意見への答え・まとめの順で、自分の意見を1分ほど英語で話せる（高3・ゴール）',
      items: [
        { en: 'I strongly believe that uniforms are necessary.', ja: '制服は必要だと強く思います', e: '👔', b: 'believe' },
        { en: 'One reason is that they save money.', ja: '理由のひとつは、お金の節約になることです', e: '💰', b: 'reason' },
        { en: 'Some people say they limit our freedom.', ja: '自由を制限すると言う人もいます', e: '🗽', b: 'freedom' },
        { en: 'However, I think the benefits are bigger.', ja: 'しかし、利点のほうが大きいと思います', e: '⚖️', b: 'benefits' },
        { en: 'For these reasons, I support uniforms.', ja: 'これらの理由から、わたしは制服に賛成です', e: '✅', b: 'support' },
        { en: "That's all from me.", ja: 'わたしからは以上です', e: '🎤', b: 'all' },
      ],
      talk: [
        { q: 'Do you think school uniforms are necessary?', qja: '制服は必要だと思う？', a: 'Yes. I strongly believe they are necessary.', aja: 'はい。必要だと強く思います', e: '👔' },
        { q: 'Why do you think so?', qja: 'なぜそう思うの？', a: 'One reason is that they save money.', aja: '理由のひとつはお金の節約になることです', e: '💰' },
        { q: 'But some people say they limit freedom.', qja: 'でも自由を制限すると言う人もいるよ', a: 'That may be true, but the benefits are bigger.', aja: 'そうかもしれないけど、利点のほうが大きいです', e: '⚖️' },
      ],
    },
  ];

  const steps = window.CONV_STEPS || (window.CONV_STEPS = []);
  if (!steps.some((s) => s.id === HS[0].id)) steps.push(...HS);
  // 学年ごとの スタート：高1→ステップ46、高2→56、高3→66（0から数えるので 45・55・65）
  const start = window.CONV_START || (window.CONV_START = [0, 0, 0, 0, 0, 1, 3, 5, 7, 15, 25, 35]);
  const base = steps.length - HS.length;
  [11, 12, 13].forEach((g, i) => { start[12 + i] = base + HS.findIndex((s) => s.g === g); });
})();
