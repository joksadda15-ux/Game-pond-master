// FILE PATH: /i18n.js  (put directly in the main page of repo: pond master (game repo), no folder)
// Languages. To add a new language: copy the "en" block, change the words, add it to LANGS.
(function (w) {
  'use strict';
  var LANGS = [['en', 'English', 'EN'], ['bn', 'বাংলা', 'BN'], ['hi', 'हिन्दी', 'HI'], ['ru', 'Русский', 'RU']];
  var L = {};
  L.en = {
    pr_all: 'View All', pr_less: 'Show less',
    pr_channels: 'Our Channels', ch_support: 'Support Channel', ch_payout: 'Payout Channel', ch_promo: 'Promo Redeem Channel', ch_official: 'Official Channel',
    profile: 'Profile', pr_title: 'My Profile', pr_sub: 'Your balance & more', pr_vip: 'VIP Member', pr_member: 'Member', pr_today: 'Joined : today', pr_ago: 'Joined : {n} days ago',
    pr_verified: 'Account Verified', pr_review: 'Under review', pr_last: 'last {n}', pr_nohist: 'No deposits or withdrawals yet', pr_promo: 'Promo',
    pr_ref: 'Referral Center', pr_settings: 'Settings', pr_support: 'Support', pr_about: 'About Pond Master',
    pr_aboutx: 'Pond Master: feed your fish, earn $POND and withdraw it to your TON wallet. Invite friends and complete tasks for extra rewards.',
    pond: 'Pond', fish: 'Fish', tasks: 'Tasks', friends: 'Friends', wallet: 'Wallet',
    coins: 'COINS', inpond: 'FISH IN POND', collect: 'Collect', feed: 'Feed', perh: 'coins/h',
    gold: 'GOLD', hungry: 'hungry', feedshop: 'Feed', maxed: 'MAX', own2: 'Owned {a}/{b}', boughtd: 'Bought today {a}/{b}', noads: 'no ads',
    adinfo: 'Ad {a}/{b} for next feed · today {c}/{d}', watch: 'Watch ad', adfail: 'Ad was not completed',
    feedt: 'Feed your fish', eating: 'Eating…', nextin: 'Hungry in', ready: 'Ready to eat', getfeed: 'Get feed',
    wdtitle: 'Withdraw $POND', wdsub: 'Minimum {a} $POND · {b} $POND = 1 TON', wdaddr: 'Your TON wallet address', wdamt: 'Amount of $POND', wdbtn: 'Withdraw',
    wdmin: 'Minimum is {n} $POND', wd_pending: 'Pending', wd_paid: 'Paid', wd_rejected: 'Rejected', m_nopond: 'Not enough $POND',
    fd_normal: 'Normal Feed', fd_silver: 'Silver Feed', fd_platinum: 'Platinum Feed', fd_diamond: 'Diamond Feed', fd_crystal: 'Crystal Feed', fd_legend: 'Legend Feed',
    l_Fish_reward: 'Fish reward', l_Withdraw: 'Withdraw',
    m_locked: 'Your account is under review. Withdrawals and earning are paused. Contact support.', m_wdpaused: 'Withdrawals are paused for a short time.', m_deppaused: 'Deposits are paused for a short time.',
    wd_paying: 'Paying…', wd_unclear: 'Checking', deph: 'Deposit history', lockedb: '🔒 Your account is under review. Withdrawals and earning are paused. Contact support.',
    l_Admin_gift: 'Gift from admin', l_Withdraw_refund: 'Withdraw refund', l_Deposit: 'Deposit',

    empty: 'Pond is empty – buy a fish!',
    shop: 'Shop', shopsub: 'Buy fish and feed with gold', feedshopt: 'Feed Shop', feedshopsub: 'Buy feed to keep your fish healthy', pondn: 'Pond {a}/{b}', each: '{n} coins/h each',
    owned: 'Owned {a} · In pond {b}', buy: 'Buy', addp: '+ Pond', remp: '− Pond',
    dtitle: 'Daily Tasks', dsub: 'Complete tasks and earn rewards', promo: 'Promo code', promosub: 'Have a code? Enter it here',
    code: 'Enter your code', claim: 'Claim', dlogin: 'Daily Login', claimed: 'Claimed today · come back tomorrow', claimnow: 'Claim your reward',
    day: 'Day {n}', t_news: 'Check in on our news channel', t_feed: 'Feed your fish 3 times', t_three: 'Keep 3 fish in the pond',
    t_inv1: 'Invite 1 friend', t_inv3: 'Invite 3 friends', rew: '+{n} coins', go: 'Go', done: 'Done',
    ftitle: 'Invite Friends', fsub: 'Invite friends and earn rewards', link: 'Your referral link', copy: 'Copy link',
    cpf: 'coins per friend', free: 'free Clownfish', share: 'Share on Telegram', refs: 'Your referrals', earned: 'Coins earned',
    copied: 'Link copied', sharetext: 'Come fish with me 🐠',
    wtitle: 'Your Wallet', wsub: 'Your balance & history', bal: 'Available balance', rate: '{a} coins/h from {b} fish',
    owned2: 'Fish owned', inpond2: 'Fish in pond', fr: 'Friends', hist: 'History',
    dep: 'Deposit', depsub: 'Top up coins with TON', depaddr: 'Send TON to this address', depmemo: 'Comment (required!)',
    depwarn: 'Without this exact comment we cannot match your payment.', deprate: '1 TON = {n} coins', depcheck: "I've paid – check",
    depsoon: 'Deposit is not available yet', copied2: 'Copied', close: 'Close', sound: 'Sound',
    lang: 'Language', sndon: 'Sound on', sndoff: 'Sound off', loading: 'Loading…',
    opentg: 'Open in Telegram', opentgmsg: 'This game works inside Telegram.', openbtn: 'Open Pond Master',
    conn: 'Connection problem', retry: 'Try again', reopen: 'Please reopen',
    f_clown: 'Clownfish', f_tang: 'Blue Tang', f_turtle: 'Sea Turtle', f_koi: 'Red Koi', f_puffer: 'Pufferfish', f_angel: 'Angelfish',
    l_Welcome_gift: 'Welcome gift', l_Pond_income: 'Pond income', l_Task_reward: 'Task reward', l_Friend_joined: 'Friend joined',
    l_Daily_login: 'Daily login', l_Promo_code: 'Promo code', l_Purchase: 'Purchase', l_Deposit: 'Deposit',
    m_nocoins: 'Not enough coins', m_nothing: 'Nothing to collect yet', m_nopay: 'No new payment found yet'
  };
  L.bn = {
    pr_all: 'সব দেখুন', pr_less: 'কম দেখুন',
    pr_channels: 'আমাদের চ্যানেল', ch_support: 'সাপোর্ট চ্যানেল', ch_payout: 'পেআউট চ্যানেল', ch_promo: 'প্রোমো রিডিম চ্যানেল', ch_official: 'অফিসিয়াল চ্যানেল',
    profile: 'প্রোফাইল', pr_title: 'আমার প্রোফাইল', pr_sub: 'আপনার ব্যালেন্স ও আরও', pr_vip: 'ভিআইপি সদস্য', pr_member: 'সদস্য', pr_today: 'যোগ দিয়েছেন: আজ', pr_ago: 'যোগ দিয়েছেন: {n} দিন আগে',
    pr_verified: 'অ্যাকাউন্ট ভেরিফাইড', pr_review: 'রিভিউতে আছে', pr_last: 'শেষ {n}টি', pr_nohist: 'এখনো কোনো ডিপোজিট বা উইথড্র নেই', pr_promo: 'প্রোমো',
    pr_ref: 'রেফারেল সেন্টার', pr_settings: 'সেটিংস', pr_support: 'সাপোর্ট', pr_about: 'পন্ড মাস্টার সম্পর্কে',
    pr_aboutx: 'পন্ড মাস্টার: মাছকে খাওয়ান, $POND আয় করুন এবং আপনার TON ওয়ালেটে উইথড্র করুন। বন্ধুদের ইনভাইট করুন ও টাস্ক করে বাড়তি পুরস্কার পান।',
    pond: 'পুকুর', fish: 'মাছ', tasks: 'টাস্ক', friends: 'বন্ধু', wallet: 'ওয়ালেট',
    coins: 'কয়েন', inpond: 'পুকুরে মাছ', collect: 'সংগ্রহ', feed: 'খাওয়ান', perh: 'কয়েন/ঘণ্টা',
    gold: 'গোল্ড', hungry: 'ক্ষুধার্ত', feedshop: 'খাবার', maxed: 'সর্বোচ্চ', own2: 'আছে {a}/{b}', boughtd: 'আজ কেনা {a}/{b}', noads: 'বিজ্ঞাপন নেই',
    adinfo: 'পরের খাবারের জন্য বিজ্ঞাপন {a}/{b} · আজ {c}/{d}', watch: 'বিজ্ঞাপন দেখুন', adfail: 'বিজ্ঞাপন শেষ হয়নি',
    feedt: 'মাছকে খাওয়ান', eating: 'খাচ্ছে…', nextin: 'ক্ষুধা লাগবে', ready: 'খেতে প্রস্তুত', getfeed: 'খাবার নিন',
    wdtitle: '$POND উইথড্র', wdsub: 'সর্বনিম্ন {a} $POND · {b} $POND = ১ TON', wdaddr: 'আপনার TON ওয়ালেট ঠিকানা', wdamt: '$POND পরিমাণ', wdbtn: 'উইথড্র',
    wdmin: 'সর্বনিম্ন {n} $POND', wd_pending: 'অপেক্ষমাণ', wd_paid: 'পরিশোধিত', wd_rejected: 'বাতিল', m_nopond: 'যথেষ্ট $POND নেই',
    fd_normal: 'নরমাল ফিড', fd_silver: 'সিলভার ফিড', fd_platinum: 'প্লাটিনাম ফিড', fd_diamond: 'ডায়মন্ড ফিড', fd_crystal: 'ক্রিস্টাল ফিড', fd_legend: 'লেজেন্ড ফিড',
    l_Fish_reward: 'মাছের আয়', l_Withdraw: 'উইথড্র',
    m_locked: 'আপনার অ্যাকাউন্ট রিভিউতে আছে। উইথড্র ও আয় বন্ধ আছে। সাপোর্টে যোগাযোগ করুন।', m_wdpaused: 'কিছুক্ষণের জন্য উইথড্র বন্ধ আছে।', m_deppaused: 'কিছুক্ষণের জন্য ডিপোজিট বন্ধ আছে।',
    wd_paying: 'পাঠানো হচ্ছে…', wd_unclear: 'যাচাই চলছে', deph: 'ডিপোজিট ইতিহাস', lockedb: '🔒 আপনার অ্যাকাউন্ট রিভিউতে আছে। উইথড্র ও আয় বন্ধ আছে। সাপোর্টে যোগাযোগ করুন।',
    l_Admin_gift: 'অ্যাডমিনের উপহার', l_Withdraw_refund: 'উইথড্র ফেরত', l_Deposit: 'ডিপোজিট',

    empty: 'পুকুর খালি – একটি মাছ কিনুন!',
    shop: 'মাছের দোকান', shopsub: 'মাছ কিনে পুকুর ভরুন', feedshopt: 'ফিড শপ', feedshopsub: 'মাছকে সুস্থ রাখতে খাবার কিনুন', pondn: 'পুকুর {a}/{b}', each: 'প্রতিটি {n} কয়েন/ঘণ্টা',
    owned: 'আছে {a} · পুকুরে {b}', buy: 'কিনুন', addp: '+ পুকুর', remp: '− পুকুর',
    dtitle: 'দৈনিক টাস্ক', dsub: 'টাস্ক শেষ করে পুরস্কার নিন', promo: 'প্রোমো কোড', promosub: 'কোড আছে? এখানে দিন',
    code: 'কোড লিখুন', claim: 'নিন', dlogin: 'দৈনিক লগইন', claimed: 'আজ নেওয়া হয়েছে · কাল আবার আসুন', claimnow: 'আপনার পুরস্কার নিন',
    day: 'দিন {n}', t_news: 'আমাদের নিউজ চ্যানেলে যান', t_feed: 'মাছকে ৩ বার খাওয়ান', t_three: 'পুকুরে ৩টি মাছ রাখুন',
    t_inv1: '১ জন বন্ধুকে ইনভাইট করুন', t_inv3: '৩ জন বন্ধুকে ইনভাইট করুন', rew: '+{n} কয়েন', go: 'যান', done: 'শেষ',
    ftitle: 'বন্ধুদের ইনভাইট', fsub: 'বন্ধুদের ডেকে পুরস্কার জিতুন', link: 'আপনার রেফারেল লিংক', copy: 'লিংক কপি',
    cpf: 'কয়েন প্রতি বন্ধু', free: 'ফ্রি ক্লাউনফিশ', share: 'টেলিগ্রামে শেয়ার', refs: 'আপনার রেফারেল', earned: 'আয় করা কয়েন',
    copied: 'লিংক কপি হয়েছে', sharetext: 'আমার সাথে মাছ ধরতে এসো 🐠',
    wtitle: 'আপনার ওয়ালেট', wsub: 'ব্যালেন্স ও হিস্টরি', bal: 'বর্তমান ব্যালেন্স', rate: '{b}টি মাছ থেকে {a} কয়েন/ঘণ্টা',
    owned2: 'মোট মাছ', inpond2: 'পুকুরে মাছ', fr: 'বন্ধু', hist: 'হিস্টরি',
    dep: 'ডিপোজিট', depsub: 'TON দিয়ে কয়েন কিনুন', depaddr: 'এই ঠিকানায় TON পাঠান', depmemo: 'কমেন্ট (অবশ্যই দিন!)',
    depwarn: 'এই কমেন্ট ছাড়া আপনার পেমেন্ট শনাক্ত করা যাবে না।', deprate: '১ TON = {n} কয়েন', depcheck: 'পেমেন্ট করেছি – চেক করুন',
    depsoon: 'ডিপোজিট এখনো চালু হয়নি', copied2: 'কপি হয়েছে', close: 'বন্ধ', sound: 'সাউন্ড',
    lang: 'ভাষা', sndon: 'সাউন্ড চালু', sndoff: 'সাউন্ড বন্ধ', loading: 'লোড হচ্ছে…',
    opentg: 'টেলিগ্রামে খুলুন', opentgmsg: 'এই গেম টেলিগ্রামের ভেতরে চলে।', openbtn: 'Pond Master খুলুন',
    conn: 'কানেকশনে সমস্যা', retry: 'আবার চেষ্টা', reopen: 'আবার খুলুন',
    f_clown: 'ক্লাউনফিশ', f_tang: 'ব্লু ট্যাং', f_turtle: 'সামুদ্রিক কচ্ছপ', f_koi: 'লাল কই', f_puffer: 'পাফারফিশ', f_angel: 'অ্যাঞ্জেলফিশ',
    l_Welcome_gift: 'স্বাগত উপহার', l_Pond_income: 'পুকুরের আয়', l_Task_reward: 'টাস্ক পুরস্কার', l_Friend_joined: 'বন্ধু যোগ দিয়েছে',
    l_Daily_login: 'দৈনিক লগইন', l_Promo_code: 'প্রোমো কোড', l_Purchase: 'কেনা', l_Deposit: 'ডিপোজিট',
    m_nocoins: 'যথেষ্ট কয়েন নেই', m_nothing: 'সংগ্রহ করার মতো কিছু নেই', m_nopay: 'নতুন পেমেন্ট পাওয়া যায়নি'
  };
  L.hi = {
    pr_all: 'सभी देखें', pr_less: 'कम देखें',
    pr_channels: 'हमारे चैनल', ch_support: 'सपोर्ट चैनल', ch_payout: 'पेआउट चैनल', ch_promo: 'प्रोमो रिडीम चैनल', ch_official: 'ऑफ़िशियल चैनल',
    profile: 'प्रोफ़ाइल', pr_title: 'मेरी प्रोफ़ाइल', pr_sub: 'आपका बैलेंस और बहुत कुछ', pr_vip: 'VIP सदस्य', pr_member: 'सदस्य', pr_today: 'जुड़े: आज', pr_ago: 'जुड़े: {n} दिन पहले',
    pr_verified: 'अकाउंट वेरिफाइड', pr_review: 'समीक्षा में', pr_last: 'पिछले {n}', pr_nohist: 'अभी कोई डिपॉज़िट या विदड्रॉ नहीं', pr_promo: 'प्रोमो',
    pr_ref: 'रेफ़रल सेंटर', pr_settings: 'सेटिंग्स', pr_support: 'सपोर्ट', pr_about: 'Pond Master के बारे में',
    pr_aboutx: 'Pond Master: मछलियों को खिलाएँ, $POND कमाएँ और अपने TON वॉलेट में निकालें। दोस्तों को बुलाएँ और टास्क पूरे करके अतिरिक्त इनाम पाएँ।',
    pond: 'तालाब', fish: 'मछली', tasks: 'टास्क', friends: 'दोस्त', wallet: 'वॉलेट',
    coins: 'कॉइन', inpond: 'तालाब में मछली', collect: 'इकट्ठा करें', feed: 'खिलाएँ', perh: 'कॉइन/घंटा',
    empty: 'तालाब खाली है – मछली खरीदें!',
    shop: 'मछली की दुकान', shopsub: 'मछली खरीदें, तालाब भरें', feedshopt: 'फ़ीड शॉप', feedshopsub: 'मछलियों को स्वस्थ रखने के लिए चारा खरीदें', pondn: 'तालाब {a}/{b}', each: 'हर एक {n} कॉइन/घंटा',
    owned: 'पास में {a} · तालाब में {b}', buy: 'खरीदें', addp: '+ तालाब', remp: '− तालाब',
    dtitle: 'रोज़ के टास्क', dsub: 'टास्क पूरे करें, इनाम पाएँ', promo: 'प्रोमो कोड', promosub: 'कोड है? यहाँ डालें',
    code: 'कोड डालें', claim: 'पाएँ', dlogin: 'रोज़ का लॉगिन', claimed: 'आज मिल गया · कल फिर आएँ', claimnow: 'अपना इनाम लें',
    day: 'दिन {n}', t_news: 'हमारे न्यूज़ चैनल पर जाएँ', t_feed: 'मछलियों को 3 बार खिलाएँ', t_three: 'तालाब में 3 मछलियाँ रखें',
    t_inv1: '1 दोस्त को बुलाएँ', t_inv3: '3 दोस्तों को बुलाएँ', rew: '+{n} कॉइन', go: 'जाएँ', done: 'हो गया',
    ftitle: 'दोस्तों को बुलाएँ', fsub: 'दोस्त बुलाएँ और इनाम पाएँ', link: 'आपका रेफ़रल लिंक', copy: 'लिंक कॉपी',
    cpf: 'कॉइन प्रति दोस्त', free: 'मुफ़्त क्लाउनफ़िश', share: 'टेलीग्राम पर शेयर', refs: 'आपके रेफ़रल', earned: 'कमाए कॉइन',
    copied: 'लिंक कॉपी हो गया', sharetext: 'मेरे साथ मछली पकड़ने आओ 🐠',
    wtitle: 'आपका वॉलेट', wsub: 'बैलेंस और इतिहास', bal: 'उपलब्ध बैलेंस', rate: '{b} मछलियों से {a} कॉइन/घंटा',
    owned2: 'कुल मछलियाँ', inpond2: 'तालाब में मछलियाँ', fr: 'दोस्त', hist: 'इतिहास',
    dep: 'डिपॉज़िट', depsub: 'TON से कॉइन खरीदें', depaddr: 'इस पते पर TON भेजें', depmemo: 'कमेंट (ज़रूरी!)',
    depwarn: 'इस कमेंट के बिना आपका पेमेंट पहचाना नहीं जा सकता।', deprate: '1 TON = {n} कॉइन', depcheck: 'पेमेंट कर दिया – जाँचें',
    depsoon: 'डिपॉज़िट अभी उपलब्ध नहीं है', copied2: 'कॉपी हो गया', close: 'बंद',
    lang: 'भाषा', sndon: 'साउंड चालू', sndoff: 'साउंड बंद', loading: 'लोड हो रहा है…',
    opentg: 'टेलीग्राम में खोलें', opentgmsg: 'यह गेम टेलीग्राम के अंदर चलता है।', openbtn: 'Pond Master खोलें',
    conn: 'कनेक्शन की समस्या', retry: 'फिर कोशिश करें', reopen: 'फिर से खोलें',
    f_clown: 'क्लाउनफ़िश', f_tang: 'ब्लू टैंग', f_turtle: 'समुद्री कछुआ', f_koi: 'लाल कोई', f_puffer: 'पफ़रफ़िश', f_angel: 'एंजेलफ़िश',
    l_Welcome_gift: 'स्वागत उपहार', l_Pond_income: 'तालाब की कमाई', l_Task_reward: 'टास्क इनाम', l_Friend_joined: 'दोस्त जुड़ा',
    l_Daily_login: 'रोज़ का लॉगिन', l_Promo_code: 'प्रोमो कोड', l_Purchase: 'खरीद', l_Deposit: 'डिपॉज़िट',
    m_nocoins: 'कॉइन कम हैं', m_nothing: 'अभी इकट्ठा करने को कुछ नहीं', m_nopay: 'नया पेमेंट नहीं मिला'
  };
  L.ru = {
    pr_all: 'Все', pr_less: 'Свернуть',
    pr_channels: 'Наши каналы', ch_support: 'Канал поддержки', ch_payout: 'Канал выплат', ch_promo: 'Канал промокодов', ch_official: 'Официальный канал',
    profile: 'Профиль', pr_title: 'Мой профиль', pr_sub: 'Ваш баланс и не только', pr_vip: 'VIP-участник', pr_member: 'Участник', pr_today: 'Регистрация: сегодня', pr_ago: 'Регистрация: {n} дн. назад',
    pr_verified: 'Аккаунт подтверждён', pr_review: 'На проверке', pr_last: 'последние {n}', pr_nohist: 'Пока нет пополнений и выводов', pr_promo: 'Промо',
    pr_ref: 'Реферальный центр', pr_settings: 'Настройки', pr_support: 'Поддержка', pr_about: 'О Pond Master',
    pr_aboutx: 'Pond Master: кормите рыб, зарабатывайте $POND и выводите на кошелёк TON. Приглашайте друзей и выполняйте задания за дополнительные награды.',
    pond: 'Пруд', fish: 'Рыбы', tasks: 'Задания', friends: 'Друзья', wallet: 'Кошелёк',
    coins: 'МОНЕТЫ', inpond: 'РЫБ В ПРУДУ', collect: 'Собрать', feed: 'Кормить', perh: 'монет/ч',
    empty: 'Пруд пуст – купите рыбу!',
    shop: 'Магазин рыб', shopsub: 'Покупайте рыб и наполняйте пруд', feedshopt: 'Магазин корма', feedshopsub: 'Покупайте корм, чтобы рыбки были здоровы', pondn: 'Пруд {a}/{b}', each: '{n} монет/ч каждая',
    owned: 'Есть {a} · В пруду {b}', buy: 'Купить', addp: '+ Пруд', remp: '− Пруд',
    dtitle: 'Ежедневные задания', dsub: 'Выполняйте задания и получайте награды', promo: 'Промокод', promosub: 'Есть код? Введите здесь',
    code: 'Введите код', claim: 'Забрать', dlogin: 'Ежедневный вход', claimed: 'Получено · возвращайтесь завтра', claimnow: 'Заберите награду',
    day: 'День {n}', t_news: 'Загляните в наш новостной канал', t_feed: 'Покормите рыб 3 раза', t_three: 'Держите 3 рыбы в пруду',
    t_inv1: 'Пригласите 1 друга', t_inv3: 'Пригласите 3 друзей', rew: '+{n} монет', go: 'Перейти', done: 'Готово',
    ftitle: 'Пригласить друзей', fsub: 'Приглашайте друзей и получайте награды', link: 'Ваша реферальная ссылка', copy: 'Копировать',
    cpf: 'монет за друга', free: 'рыба-клоун бесплатно', share: 'Поделиться в Telegram', refs: 'Ваши рефералы', earned: 'Заработано монет',
    copied: 'Ссылка скопирована', sharetext: 'Лови рыбу вместе со мной 🐠',
    wtitle: 'Ваш кошелёк', wsub: 'Баланс и история', bal: 'Доступный баланс', rate: '{a} монет/ч от {b} рыб',
    owned2: 'Всего рыб', inpond2: 'Рыб в пруду', fr: 'Друзья', hist: 'История',
    dep: 'Пополнить', depsub: 'Купите монеты за TON', depaddr: 'Отправьте TON на этот адрес', depmemo: 'Комментарий (обязательно!)',
    depwarn: 'Без этого комментария мы не сможем определить ваш платёж.', deprate: '1 TON = {n} монет', depcheck: 'Я оплатил – проверить',
    depsoon: 'Пополнение пока недоступно', copied2: 'Скопировано', close: 'Закрыть',
    lang: 'Язык', sndon: 'Звук включён', sndoff: 'Звук выключен', loading: 'Загрузка…',
    opentg: 'Откройте в Telegram', opentgmsg: 'Эта игра работает внутри Telegram.', openbtn: 'Открыть Pond Master',
    conn: 'Проблема с соединением', retry: 'Повторить', reopen: 'Откройте заново',
    f_clown: 'Рыба-клоун', f_tang: 'Голубой хирург', f_turtle: 'Морская черепаха', f_koi: 'Красный кои', f_puffer: 'Рыба-шар', f_angel: 'Скалярия',
    l_Welcome_gift: 'Приветственный подарок', l_Pond_income: 'Доход пруда', l_Task_reward: 'Награда за задание', l_Friend_joined: 'Друг присоединился',
    l_Daily_login: 'Ежедневный вход', l_Promo_code: 'Промокод', l_Purchase: 'Покупка', l_Deposit: 'Пополнение',
    m_nocoins: 'Не хватает монет', m_nothing: 'Пока нечего собирать', m_nopay: 'Новых платежей не найдено'
  };

  // ---- Tasks page texts (added by the Tasks update). Only fills keys that are missing; missing words fall back to English. ----
  var TKX = {
    en: {
      c_daily: 'Daily', c_excl: 'Exclusive', c_part: 'Partner', c_earn: 'Earn', addtask: 'Add Task', addsoon: 'Add Task is coming soon',
      tk_wait: 'Wait {n}s', tk_load: 'Loading tasks…', tk_none: 'No tasks here yet. Check back soon!', tk_join: 'Join', tk_check: 'Check', tk_mine: 'Yours',
      part_t: 'Sponsor tasks', part_sub: 'Finish sponsor tasks and earn {a}–{b} coins each', part_used: '{u}/{l} today', part_open: 'Open', part_start: 'Show tasks',
      part_ru: 'Sponsor tasks work best with the Russian language.', part_ruBtn: 'Switch Telegram to Russian',
      part_none: 'No sponsor tasks right now', part_limit: 'Daily sponsor limit reached', part_unavail: 'Not available right now', part_early: 'Open the tasks first, then tap Check', part_notdone: 'Not finished yet',
      earn_sub: 'Visit sites, watch videos and earn coins', earn_ads: 'Watch ads', earn_ads2: 'Get free feed',
      rcom: 'You also get {p}% of the coins your friends buy',
      tktitle: 'Tasks', mk: 'Create Task', mksub: 'Get users for your channel or link',
      cr_title: 'Create Task', cr_sub: 'Get real users for your channel or link', cr_back: 'Back', cr_name: 'Task name', cr_type: 'Task type', cr_link: 'Link', cr_chan: 'Channel',
      cr_url: 'https://...', cr_chinp: '@mychannel', cr_bot: 'Add the bot as ADMIN of your channel first, then verify.', cr_botok: 'Bot verified ✓', cr_verify: 'Verify bot',
      cr_pack: 'Choose a package', cr_users: '{n} users', cr_ton: '{n} TON', cr_each: 'Every user who finishes gets {n} coins', cr_go: 'Create task',
      cr_pay: 'Amount to pay', cr_addr: 'Send to this address', cr_memo: 'Comment (required!)', cr_warn: 'Send the exact amount with the exact comment, or we cannot find your payment.',
      cr_wallet: 'Open wallet', cr_paid: "I've paid – check", cr_cancel: 'Cancel order', cr_my: 'My tasks', cr_prog: '{a} / {b} done', cr_ended: 'ended',
      cr_none: 'You have no tasks yet', cr_fill: 'Please fill in every field', cr_notyet: 'Payment not found yet. Try again in a minute.', cr_ok: 'Task created! 🎉'
    },
    bn: {
      c_daily: 'দৈনিক', c_excl: 'এক্সক্লুসিভ', c_part: 'পার্টনার', c_earn: 'আয়', addtask: 'টাস্ক যোগ', addsoon: 'টাস্ক যোগ করা শীঘ্রই আসছে',
      tk_wait: 'অপেক্ষা {n}s', tk_load: 'টাস্ক লোড হচ্ছে…', tk_none: 'এখনো কোনো টাস্ক নেই', tk_join: 'জয়েন', tk_check: 'চেক', tk_mine: 'আপনার',
      part_t: 'স্পনসর টাস্ক', part_sub: 'স্পনসর টাস্ক শেষ করে প্রতিটিতে {a}–{b} কয়েন নিন', part_used: 'আজ {u}/{l}', part_open: 'খুলুন', part_start: 'টাস্ক দেখান',
      part_ru: 'স্পনসর টাস্ক রুশ ভাষায় ভালো কাজ করে।', part_ruBtn: 'টেলিগ্রাম রুশ করুন',
      part_none: 'এখন কোনো স্পনসর টাস্ক নেই', part_limit: 'আজকের স্পনসর সীমা শেষ', part_unavail: 'এখন পাওয়া যাচ্ছে না', part_early: 'আগে টাস্ক খুলুন, তারপর চেক চাপুন', part_notdone: 'এখনো শেষ হয়নি',
      earn_sub: 'সাইট দেখুন, ভিডিও দেখুন ও কয়েন আয় করুন', earn_ads: 'বিজ্ঞাপন দেখুন', earn_ads2: 'ফ্রি খাবার নিন'
    },
    hi: {
      c_daily: 'रोज़', c_excl: 'एक्सक्लूसिव', c_part: 'पार्टनर', c_earn: 'कमाई', addtask: 'टास्क जोड़ें', addsoon: 'टास्क जोड़ना जल्द आ रहा है',
      tk_wait: 'रुकें {n}s', tk_load: 'टास्क लोड हो रहे हैं…', tk_none: 'अभी कोई टास्क नहीं', tk_join: 'जुड़ें', tk_check: 'जाँचें', tk_mine: 'आपका',
      part_t: 'स्पॉन्सर टास्क', part_sub: 'स्पॉन्सर टास्क पूरे करें, हर एक पर {a}–{b} कॉइन पाएँ', part_used: 'आज {u}/{l}', part_open: 'खोलें', part_start: 'टास्क दिखाएँ',
      part_none: 'अभी कोई स्पॉन्सर टास्क नहीं', part_limit: 'आज की स्पॉन्सर सीमा पूरी', part_unavail: 'अभी उपलब्ध नहीं', part_early: 'पहले टास्क खोलें, फिर जाँचें दबाएँ', part_notdone: 'अभी पूरा नहीं हुआ',
      earn_sub: 'साइट देखें, वीडियो देखें और कॉइन कमाएँ', earn_ads: 'विज्ञापन देखें', earn_ads2: 'मुफ़्त खाना पाएँ'
    },
    ru: {
      c_daily: 'Ежедневные', c_excl: 'Эксклюзив', c_part: 'Партнёры', c_earn: 'Заработок', addtask: 'Добавить', addsoon: 'Добавление заданий скоро появится',
      tk_wait: 'Ждите {n}с', tk_load: 'Загрузка заданий…', tk_none: 'Заданий пока нет', tk_join: 'Вступить', tk_check: 'Проверить', tk_mine: 'Ваше',
      part_t: 'Задания спонсоров', part_sub: 'Выполняйте задания спонсоров: {a}–{b} монет за каждое', part_used: 'Сегодня {u}/{l}', part_open: 'Открыть', part_start: 'Показать задания',
      part_none: 'Сейчас нет заданий спонсоров', part_limit: 'Дневной лимит достигнут', part_unavail: 'Сейчас недоступно', part_early: 'Сначала откройте задания, потом нажмите «Проверить»', part_notdone: 'Ещё не выполнено',
      earn_sub: 'Заходите на сайты, смотрите видео и получайте монеты', earn_ads: 'Смотреть рекламу', earn_ads2: 'Бесплатный корм'
    }
  };
  // ---- Referral page texts (Refer Friends update) ----
  var RFX = {
    en: { rf_copy: 'Copy', rf_link: 'Your Referral Link', rf_earn: 'Your Referral Earning', rf_total: 'Total Friends', rf_list: 'Your Referrals', rf_last: 'last 10', rf_none: 'No friends yet. Share your link and earn!', rf_join: 'Joined • {d}', rf_coins: 'coins', rf_com: 'You also get {p}% of the gold your friends buy', d_now: 'just now', d_min: '{n} min ago', d_hour: '{n} hours ago', d_day: '{n} days ago' },
    bn: { rf_copy: 'কপি', rf_link: 'আপনার রেফারেল লিংক', rf_earn: 'আপনার রেফারেল আয়', rf_total: 'মোট বন্ধু', rf_list: 'আপনার রেফারেল', rf_last: 'শেষ ১০', rf_none: 'এখনো কোনো বন্ধু নেই। লিংক শেয়ার করে আয় করুন!', rf_join: 'যোগ দিয়েছে • {d}', rf_coins: 'কয়েন', rf_com: 'বন্ধুরা যত গোল্ড কিনবে তার {p}% আপনিও পাবেন', d_now: 'এইমাত্র', d_min: '{n} মিনিট আগে', d_hour: '{n} ঘণ্টা আগে', d_day: '{n} দিন আগে' },
    hi: { rf_copy: 'कॉपी', rf_link: 'आपका रेफ़रल लिंक', rf_earn: 'आपकी रेफ़रल कमाई', rf_total: 'कुल दोस्त', rf_list: 'आपके रेफ़रल', rf_last: 'आख़िरी 10', rf_none: 'अभी कोई दोस्त नहीं। लिंक शेयर करें और कमाएँ!', rf_join: 'जुड़ा • {d}', rf_coins: 'कॉइन', rf_com: 'दोस्त जितना गोल्ड ख़रीदें, उसका {p}% आपको भी मिलेगा', d_now: 'अभी', d_min: '{n} मिनट पहले', d_hour: '{n} घंटे पहले', d_day: '{n} दिन पहले' },
    ru: { rf_copy: 'Копир.', rf_link: 'Ваша реферальная ссылка', rf_earn: 'Доход от рефералов', rf_total: 'Всего друзей', rf_list: 'Ваши рефералы', rf_last: 'последние 10', rf_none: 'Друзей пока нет. Поделитесь ссылкой!', rf_join: 'Вступил • {d}', rf_coins: 'монет', rf_com: 'Вы также получаете {p}% от золота, которое покупают друзья', d_now: 'только что', d_min: '{n} мин назад', d_hour: '{n} ч назад', d_day: '{n} дн назад' }
  };
  Object.keys(RFX).forEach(function (c) { Object.keys(RFX[c]).forEach(function (k) { if (!(k in L[c])) L[c][k] = RFX[c][k]; }); });
  L.en.rew = '+{n} Coins';
  Object.keys(TKX).forEach(function (c) { Object.keys(TKX[c]).forEach(function (k) { if (!(k in L[c])) L[c][k] = TKX[c][k]; }); });

  var lang = 'en';
  function detect() {
    var saved = '';
    try { saved = localStorage.getItem('pm_lang') || ''; } catch (e) { /* storage blocked */ }
    if (L[saved]) return saved;
    var tg = w.Telegram && w.Telegram.WebApp, u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
    var c = String((u && u.language_code) || navigator.language || 'en').slice(0, 2).toLowerCase();
    return L[c] ? c : 'en';
  }
  function t(k, v) {
    var s = (L[lang] && L[lang][k]) || L.en[k] || k;
    if (v) for (var x in v) s = s.split('{' + x + '}').join(v[x]);
    return s;
  }
  // server messages / history labels arrive in English: translate the ones we know
  function msg(m) {
    var s = String(m || '');
    if (s === 'Not enough coins') return t('m_nocoins');
    if (s === 'Nothing to collect yet') return t('m_nothing');
    if (s === 'No new payment found yet') return t('m_nopay');
    if (s === 'Not enough POND') return t('m_nopond');
    if (s === 'Your account is under review. Contact support.') return t('m_locked');
    if (s === 'Withdrawals are paused for a short time.') return t('m_wdpaused');
    if (s === 'Deposits are paused for a short time') return t('m_deppaused');
    return s;
  }
  function label(l) {
    var s = String(l || ''), i = s.indexOf(' · '), head = i < 0 ? s : s.slice(0, i), tail = i < 0 ? '' : s.slice(i);
    var k = 'l_' + head.replace(/ /g, '_');
    if (!L.en[k]) return s;
    if (head === 'Purchase') {
      var m = /^ · (.+?)( ×\d+)?$/.exec(tail);
      if (m) { var f = Object.keys(w.PM_FISH_NAMES || {}).find(function (id) { return w.PM_FISH_NAMES[id] === m[1]; }); return t(k) + ' · ' + (f ? t('f_' + f) : m[1]) + (m[2] || ''); }
    }
    return t(k) + tail;
  }
  w.I18N = {
    LANGS: LANGS, t: t, msg: msg, label: label,
    get: function () { return lang; },
    set: function (c) { if (!L[c]) return; lang = c; try { localStorage.setItem('pm_lang', c); } catch (e) { /* ignore */ } try { document.documentElement.lang = c; } catch (e) { /* ignore */ } },
    init: function () { lang = detect(); try { document.documentElement.lang = lang; } catch (e) { /* ignore */ } }
  };
  w.I18N.init();
})(window);
