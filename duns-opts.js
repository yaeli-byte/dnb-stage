
(function () {
  
  var DUNS_REQUEST_URL = 'https://www.dnb.co.il/';
  var BTN = {"cy": "<a class=\"dnb-btn\" href=\"#\" style=\"display:inline-flex; align-items:center; flex:0 0 auto; box-sizing:border-box; direction:ltr; height:44px; min-height:44px; padding:0 16px 0 8px; gap:8px; border:0; border-radius:12px; text-decoration:none; cursor:pointer; background-color:#80E7FF\"><span class=\"dnb-btn__badge\" style=\"flex:0 0 auto; display:flex; align-items:center; justify-content:center; width:24px; height:28px; border-radius:8px; background-color:#283032\"><img src=\"data:image/svg+xml,%3Csvg%20preserveAspectRatio=%22none%22%20overflow=%22visible%22%20style=%22display:%20block;%22%20width=%228%22%20height=%2212.5%22%20viewBox=%220%200%208%2012.5%22%20fill=%22none%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%20%3Cg%20id=%22Frame%22%3E%20%3Cpath%20id=%22Vector%22%20d=%22M1.56747%206.82952C2.10093%206.82952%202.53338%206.39707%202.53338%205.86361C2.53338%205.33016%202.10093%204.89771%201.56747%204.89771C1.03401%204.89771%200.601562%205.33016%200.601562%205.86361C0.601562%206.39707%201.03401%206.82952%201.56747%206.82952Z%22%20fill=%22%239EEDFA%22/%3E%20%3Cpath%20id=%22Vector_2%22%20d=%22M3.97763%204.54534C4.51108%204.54534%204.94354%204.11289%204.94354%203.57943C4.94354%203.04598%204.51108%202.61353%203.97763%202.61353C3.44417%202.61353%203.01172%203.04598%203.01172%203.57943C3.01172%204.11289%203.44417%204.54534%203.97763%204.54534Z%22%20fill=%22%239EEDFA%22/%3E%20%3Cpath%20id=%22Vector_3%22%20d=%22M6.19247%202.32952C6.72593%202.32952%207.15838%201.89707%207.15838%201.36361C7.15838%200.830157%206.72593%200.397705%206.19247%200.397705C5.65901%200.397705%205.22656%200.830157%205.22656%201.36361C5.22656%201.89707%205.65901%202.32952%206.19247%202.32952Z%22%20fill=%22%239EEDFA%22/%3E%20%3Cpath%20id=%22Vector_4%22%20d=%22M3.97763%209.10223C4.51108%209.10223%204.94354%208.66978%204.94354%208.13632C4.94354%207.60286%204.51108%207.17041%203.97763%207.17041C3.44417%207.17041%203.01172%207.60286%203.01172%208.13632C3.01172%208.66978%203.44417%209.10223%203.97763%209.10223Z%22%20fill=%22%239EEDFA%22/%3E%20%3Cpath%20id=%22Vector_5%22%20d=%22M6.19247%2011.3183C6.72593%2011.3183%207.15838%2010.8858%207.15838%2010.3524C7.15838%209.81893%206.72593%209.38647%206.19247%209.38647C5.65901%209.38647%205.22656%209.81893%205.22656%2010.3524C5.22656%2010.8858%205.65901%2011.3183%206.19247%2011.3183Z%22%20fill=%22%239EEDFA%22/%3E%20%3C/g%3E%20%3C/svg%3E\" alt=\"\" style=\"width:8px; height:12.5px; display:block\"></span><span class=\"dnb-btn__label\" style=\"white-space:nowrap; direction:rtl; unicode-bidi:isolate; font-family:'Heebo',sans-serif; font-weight:500; font-size:14px; line-height:20px; letter-spacing:0; color:#283032\">@L@</span></a>", "dk": "<a class=\"dnb-btn\" href=\"#\" style=\"display:inline-flex; align-items:center; flex:0 0 auto; box-sizing:border-box; direction:ltr; height:44px; min-height:44px; padding:0 16px 0 8px; gap:8px; border:0; border-radius:12px; text-decoration:none; cursor:pointer; background-image:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.12) 100%),linear-gradient(90deg,#1F1F29 0%,#1F1F29 100%); box-shadow:inset 0 0 0 1px #282834\"><span class=\"dnb-btn__badge\" style=\"flex:0 0 auto; display:flex; align-items:center; justify-content:center; width:24px; height:28px; border-radius:8px; background-color:#9EEDFA\"><img src=\"data:image/svg+xml,%3Csvg%20preserveAspectRatio=%22none%22%20overflow=%22visible%22%20style=%22display:%20block;%22%20width=%228%22%20height=%2212.5%22%20viewBox=%220%200%208%2012.5%22%20fill=%22none%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%20%3Cg%20id=%22Frame%22%3E%20%3Cpath%20id=%22Vector%22%20d=%22M1.56747%206.82952C2.10093%206.82952%202.53338%206.39707%202.53338%205.86361C2.53338%205.33016%202.10093%204.89771%201.56747%204.89771C1.03401%204.89771%200.601562%205.33016%200.601562%205.86361C0.601562%206.39707%201.03401%206.82952%201.56747%206.82952Z%22%20fill=%22%2335353E%22/%3E%20%3Cpath%20id=%22Vector_2%22%20d=%22M3.97763%204.54534C4.51108%204.54534%204.94354%204.11289%204.94354%203.57943C4.94354%203.04598%204.51108%202.61353%203.97763%202.61353C3.44417%202.61353%203.01172%203.04598%203.01172%203.57943C3.01172%204.11289%203.44417%204.54534%203.97763%204.54534Z%22%20fill=%22%2335353E%22/%3E%20%3Cpath%20id=%22Vector_3%22%20d=%22M6.19247%202.32952C6.72593%202.32952%207.15838%201.89707%207.15838%201.36361C7.15838%200.830157%206.72593%200.397705%206.19247%200.397705C5.65901%200.397705%205.22656%200.830157%205.22656%201.36361C5.22656%201.89707%205.65901%202.32952%206.19247%202.32952Z%22%20fill=%22%2335353E%22/%3E%20%3Cpath%20id=%22Vector_4%22%20d=%22M3.97763%209.10223C4.51108%209.10223%204.94354%208.66978%204.94354%208.13632C4.94354%207.60286%204.51108%207.17041%203.97763%207.17041C3.44417%207.17041%203.01172%207.60286%203.01172%208.13632C3.01172%208.66978%203.44417%209.10223%203.97763%209.10223Z%22%20fill=%22%2335353E%22/%3E%20%3Cpath%20id=%22Vector_5%22%20d=%22M6.19247%2011.3183C6.72593%2011.3183%207.15838%2010.8858%207.15838%2010.3524C7.15838%209.81893%206.72593%209.38647%206.19247%209.38647C5.65901%209.38647%205.22656%209.81893%205.22656%2010.3524C5.22656%2010.8858%205.65901%2011.3183%206.19247%2011.3183Z%22%20fill=%22%2335353E%22/%3E%20%3C/g%3E%20%3C/svg%3E\" alt=\"\" style=\"width:8px; height:12.5px; display:block\"></span><span class=\"dnb-btn__label\" style=\"white-space:nowrap; direction:rtl; unicode-bidi:isolate; font-family:'Heebo',sans-serif; font-weight:500; font-size:14px; line-height:20px; letter-spacing:0; color:#FFFFFF\">@L@</span></a>"}, IC = {"price": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"3.00\" cy=\"3.00\" r=\"0.92\"/><circle cx=\"5.67\" cy=\"3.00\" r=\"0.92\"/><circle cx=\"8.33\" cy=\"3.00\" r=\"0.92\"/><circle cx=\"11.00\" cy=\"3.00\" r=\"0.92\"/><circle cx=\"13.00\" cy=\"5.00\" r=\"0.92\"/><circle cx=\"15.00\" cy=\"7.00\" r=\"0.92\"/><circle cx=\"17.00\" cy=\"9.00\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"11.00\" r=\"0.92\"/><circle cx=\"21.00\" cy=\"13.00\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"15.00\" r=\"0.92\"/><circle cx=\"17.00\" cy=\"17.00\" r=\"0.92\"/><circle cx=\"15.00\" cy=\"19.00\" r=\"0.92\"/><circle cx=\"13.00\" cy=\"21.00\" r=\"0.92\"/><circle cx=\"11.00\" cy=\"19.00\" r=\"0.92\"/><circle cx=\"9.00\" cy=\"17.00\" r=\"0.92\"/><circle cx=\"7.00\" cy=\"15.00\" r=\"0.92\"/><circle cx=\"5.00\" cy=\"13.00\" r=\"0.92\"/><circle cx=\"3.00\" cy=\"11.00\" r=\"0.92\"/><circle cx=\"3.00\" cy=\"8.33\" r=\"0.92\"/><circle cx=\"3.00\" cy=\"5.67\" r=\"0.92\"/><circle cx=\"7.20\" cy=\"7.20\" r=\"0.92\"/></svg>", "edit": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"4.00\" cy=\"20.00\" r=\"0.92\"/><circle cx=\"6.80\" cy=\"20.00\" r=\"0.92\"/><circle cx=\"9.13\" cy=\"18.87\" r=\"0.92\"/><circle cx=\"11.11\" cy=\"16.89\" r=\"0.92\"/><circle cx=\"13.09\" cy=\"14.91\" r=\"0.92\"/><circle cx=\"15.06\" cy=\"12.94\" r=\"0.92\"/><circle cx=\"17.04\" cy=\"10.96\" r=\"0.92\"/><circle cx=\"18.98\" cy=\"8.98\" r=\"0.92\"/><circle cx=\"17.00\" cy=\"7.00\" r=\"0.92\"/><circle cx=\"15.02\" cy=\"5.02\" r=\"0.92\"/><circle cx=\"13.04\" cy=\"6.96\" r=\"0.92\"/><circle cx=\"11.06\" cy=\"8.94\" r=\"0.92\"/><circle cx=\"9.09\" cy=\"10.91\" r=\"0.92\"/><circle cx=\"7.11\" cy=\"12.89\" r=\"0.92\"/><circle cx=\"5.13\" cy=\"14.87\" r=\"0.92\"/><circle cx=\"4.00\" cy=\"17.20\" r=\"0.92\"/><circle cx=\"15.50\" cy=\"8.50\" r=\"0.92\"/></svg>", "time": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"2.40\" r=\"0.92\"/><circle cx=\"14.97\" cy=\"2.87\" r=\"0.92\"/><circle cx=\"17.64\" cy=\"4.23\" r=\"0.92\"/><circle cx=\"19.77\" cy=\"6.36\" r=\"0.92\"/><circle cx=\"21.13\" cy=\"9.03\" r=\"0.92\"/><circle cx=\"21.60\" cy=\"12\" r=\"0.92\"/><circle cx=\"21.13\" cy=\"14.97\" r=\"0.92\"/><circle cx=\"19.77\" cy=\"17.64\" r=\"0.92\"/><circle cx=\"17.64\" cy=\"19.77\" r=\"0.92\"/><circle cx=\"14.97\" cy=\"21.13\" r=\"0.92\"/><circle cx=\"12\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"9.03\" cy=\"21.13\" r=\"0.92\"/><circle cx=\"6.36\" cy=\"19.77\" r=\"0.92\"/><circle cx=\"4.23\" cy=\"17.64\" r=\"0.92\"/><circle cx=\"2.87\" cy=\"14.97\" r=\"0.92\"/><circle cx=\"2.40\" cy=\"12\" r=\"0.92\"/><circle cx=\"2.87\" cy=\"9.03\" r=\"0.92\"/><circle cx=\"4.23\" cy=\"6.36\" r=\"0.92\"/><circle cx=\"6.36\" cy=\"4.23\" r=\"0.92\"/><circle cx=\"9.03\" cy=\"2.87\" r=\"0.92\"/><circle cx=\"12\" cy=\"12\" r=\"0.92\"/><circle cx=\"14.10\" cy=\"9.90\" r=\"0.92\"/><circle cx=\"16.20\" cy=\"7.80\" r=\"0.92\"/></svg>", "who": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"5.00\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"5.00\" cy=\"18.67\" r=\"0.92\"/><circle cx=\"5.00\" cy=\"15.73\" r=\"0.92\"/><circle cx=\"5.00\" cy=\"12.80\" r=\"0.92\"/><circle cx=\"5.00\" cy=\"9.87\" r=\"0.92\"/><circle cx=\"5.00\" cy=\"6.93\" r=\"0.92\"/><circle cx=\"5.00\" cy=\"4.00\" r=\"0.92\"/><circle cx=\"7.80\" cy=\"4.00\" r=\"0.92\"/><circle cx=\"10.60\" cy=\"4.00\" r=\"0.92\"/><circle cx=\"13.40\" cy=\"4.00\" r=\"0.92\"/><circle cx=\"16.20\" cy=\"4.00\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"4.00\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"6.93\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"9.87\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"12.80\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"15.73\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"18.67\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"2.40\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"7.89\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"10.63\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"13.37\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"16.11\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"21.60\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"9.20\" cy=\"8.60\" r=\"0.92\"/><circle cx=\"14.80\" cy=\"8.60\" r=\"0.92\"/><circle cx=\"9.20\" cy=\"13.00\" r=\"0.92\"/><circle cx=\"14.80\" cy=\"13.00\" r=\"0.92\"/><circle cx=\"10.60\" cy=\"17.60\" r=\"0.92\"/><circle cx=\"13.40\" cy=\"17.60\" r=\"0.92\"/></svg>", "rep": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"16.40\" cy=\"7.60\" r=\"0.92\"/><circle cx=\"15.56\" cy=\"10.19\" r=\"0.92\"/><circle cx=\"13.36\" cy=\"11.78\" r=\"0.92\"/><circle cx=\"10.64\" cy=\"11.78\" r=\"0.92\"/><circle cx=\"8.44\" cy=\"10.19\" r=\"0.92\"/><circle cx=\"7.60\" cy=\"7.60\" r=\"0.92\"/><circle cx=\"8.44\" cy=\"5.01\" r=\"0.92\"/><circle cx=\"10.64\" cy=\"3.42\" r=\"0.92\"/><circle cx=\"13.36\" cy=\"3.42\" r=\"0.92\"/><circle cx=\"15.56\" cy=\"5.01\" r=\"0.92\"/><circle cx=\"3.80\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"4.29\" cy=\"18.80\" r=\"0.92\"/><circle cx=\"5.72\" cy=\"16.33\" r=\"0.92\"/><circle cx=\"7.90\" cy=\"14.50\" r=\"0.92\"/><circle cx=\"10.58\" cy=\"13.52\" r=\"0.92\"/><circle cx=\"13.42\" cy=\"13.52\" r=\"0.92\"/><circle cx=\"16.10\" cy=\"14.50\" r=\"0.92\"/><circle cx=\"18.28\" cy=\"16.33\" r=\"0.92\"/><circle cx=\"19.71\" cy=\"18.80\" r=\"0.92\"/><circle cx=\"20.20\" cy=\"21.60\" r=\"0.92\"/></svg>", "globe": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"2.40\" r=\"0.92\"/><circle cx=\"14.97\" cy=\"2.87\" r=\"0.92\"/><circle cx=\"17.64\" cy=\"4.23\" r=\"0.92\"/><circle cx=\"19.77\" cy=\"6.36\" r=\"0.92\"/><circle cx=\"21.13\" cy=\"9.03\" r=\"0.92\"/><circle cx=\"21.60\" cy=\"12\" r=\"0.92\"/><circle cx=\"21.13\" cy=\"14.97\" r=\"0.92\"/><circle cx=\"19.77\" cy=\"17.64\" r=\"0.92\"/><circle cx=\"17.64\" cy=\"19.77\" r=\"0.92\"/><circle cx=\"14.97\" cy=\"21.13\" r=\"0.92\"/><circle cx=\"12\" cy=\"21.60\" r=\"0.92\"/><circle cx=\"9.03\" cy=\"21.13\" r=\"0.92\"/><circle cx=\"6.36\" cy=\"19.77\" r=\"0.92\"/><circle cx=\"4.23\" cy=\"17.64\" r=\"0.92\"/><circle cx=\"2.87\" cy=\"14.97\" r=\"0.92\"/><circle cx=\"2.40\" cy=\"12\" r=\"0.92\"/><circle cx=\"2.87\" cy=\"9.03\" r=\"0.92\"/><circle cx=\"4.23\" cy=\"6.36\" r=\"0.92\"/><circle cx=\"6.36\" cy=\"4.23\" r=\"0.92\"/><circle cx=\"9.03\" cy=\"2.87\" r=\"0.92\"/><circle cx=\"15.97\" cy=\"5.79\" r=\"0.92\"/><circle cx=\"16.91\" cy=\"8.83\" r=\"0.92\"/><circle cx=\"17.20\" cy=\"12\" r=\"0.92\"/><circle cx=\"16.91\" cy=\"15.17\" r=\"0.92\"/><circle cx=\"15.97\" cy=\"18.21\" r=\"0.92\"/><circle cx=\"8.03\" cy=\"18.21\" r=\"0.92\"/><circle cx=\"7.09\" cy=\"15.17\" r=\"0.92\"/><circle cx=\"6.80\" cy=\"12\" r=\"0.92\"/><circle cx=\"7.09\" cy=\"8.83\" r=\"0.92\"/><circle cx=\"8.03\" cy=\"5.79\" r=\"0.92\"/><circle cx=\"10.27\" cy=\"12\" r=\"0.92\"/><circle cx=\"13.73\" cy=\"12\" r=\"0.92\"/></svg>", "check": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><circle cx=\"5.00\" cy=\"12.50\" r=\"0.92\"/><circle cx=\"7.00\" cy=\"14.50\" r=\"0.92\"/><circle cx=\"9.00\" cy=\"16.50\" r=\"0.92\"/><circle cx=\"11.00\" cy=\"15.50\" r=\"0.92\"/><circle cx=\"13.00\" cy=\"13.50\" r=\"0.92\"/><circle cx=\"15.00\" cy=\"11.50\" r=\"0.92\"/><circle cx=\"17.00\" cy=\"9.50\" r=\"0.92\"/><circle cx=\"19.00\" cy=\"7.50\" r=\"0.92\"/></svg>"};
  var D = '<span dir="ltr" style="unicode-bidi:isolate; white-space:nowrap">D-U-N-S</span>';
  var C = {
    hiw: { eb: 'איך זה עובד', h2: 'שלושה צעדים למספר ' + D + ' משלכם', lead: 'התהליך פשוט, ונציג מטעמנו זמין לכל שאלה בדרך.',
      steps: [['ממלאים טופס בקשה', 'משאירים את פרטי העסק בטופס הקצר באתר ובוחרים מסלול – רגיל או מהיר.'],
              ['אימות פרטי העסק', 'נציג מטעמנו יוצר קשר, מוודא שהפרטים מלאים ומדויקים ומלווה אתכם לאורך כל התהליך.'],
              ['מקבלים את המספר', 'מספר ה-' + D + ' מונפק ומועבר אליכם, מוכן לשימוש מול פלטפורמות, רגולטורים ושותפים בכל העולם.']] },
    tr: { eb: 'מסלולים', h2: 'בחרו את המסלול שמתאים ללוח הזמנים שלכם',
      lead: 'אותו מספר ' + D + ', אותו תהליך אימות. ההבדל היחיד הוא כמה מהר תקבלו אותו.',
      checks: ['ליווי אישי של נציג לאורך התהליך', 'מספר ' + D + ' אחד שמוכר ב-195 מדינות'], time: 'זמן טיפול', days: 'ימי עסקים',
      std: { k: 'standard', name: 'מסלול רגיל', price: 'חינם', n: 28, upto: '', text: 'מתאים לעסקים שמתכננים מראש ואין להם דדליין קרוב.', btn: 'לבקשה במסלול הרגיל' },
      exp: { k: 'express', name: 'מסלול מהיר', badge: 'הכי מהיר', price: '1,300', cur: '₪', n: 5, upto: 'עד', text: 'מתאים כשיש מכרז, רישום לפלטפורמה או דרישה רגולטורית שלא יכולים לחכות.', btn: 'לבקשה במסלול המהיר' },
      cta: 'לבקשת מספר ' + D },
    up: { eb: 'כבר יש לכם מספר ' + D + '?', h2: 'שמרו על פרטי העסק מעודכנים',
      bodyD: 'עברתם משרד? שיניתם שם או תחום פעילות? כשהפרטים המקושרים למספר מעודכנים, כל מי שבודק את העסק שלכם – לקוחות, ספקים ופלטפורמות – רואה תמונה נכונה ואמינה.',
      bodyM: 'עברתם משרד? שיניתם שם או תחום פעילות? כשהפרטים המקושרים למספר מעודכנים, כל מי שבודק את העסק שלכם רואה תמונה נכונה ואמינה.',
      side: 'מה אפשר לעדכן?', chips: ['שם העסק', 'כתובת וסניפים', 'פרטי התקשרות', 'תחום פעילות', 'מבנה משפטי'],
      note: 'ועוד פרטים נוספים. נציג מטעמנו יעבור איתכם על השינויים.', btn: 'לעדכון פרטים' }
  };
  var S = C.tr.std, X = C.tr.exp, M = false;

  function btn(kind, label, attr) {
    var b = BTN[kind].replace('@L@', label).replace('href="#"', 'href="#" ' + (attr || ''));
    if (kind === 'dk') b = b.replace('font-size:12px', 'font-size:13.3px');
    if (M) b = b.replace('height:44px; min-height:44px', 'height:48px; min-height:48px');
    return b;
  }
  function ic(k, sz, cls) { return IC[k].replace(/width="\d+" height="\d+"/, 'width="' + sz + '" height="' + sz + '"').replace('<svg ', '<svg class="' + (cls || 'dso-ic') + '" '); }
  function eb(t) { return '<div class="dso-eb"><i></i><span>' + t + '</span></div>'; }
  function h2(t) { return '<h2 data-h-keep class="dso-h2">' + t + '</h2>'; }
  function num(t, cls) { return '<span class="dso-num ' + (cls || '') + '" dir="ltr">' + t + '</span>'; }
  function badge() { return '<span class="dso-badge"><i></i>' + X.badge + '</span>'; }
  function days(t) { return (t.upto ? '<span class="dso-upto">' + t.upto + '</span>' : '') + num(t.n, 'dso-dn') + '<span class="dso-dl">' + C.tr.days + '</span>'; }
  function price(t) { return t.cur ? num(t.price, 'dso-pr') + '<span class="dso-cur">' + t.cur + '</span>' : '<span class="dso-pr dso-pr--he">' + t.price + '</span>'; }
  function trBtn(t, kind) { return btn(kind, t.btn, 'data-track="' + t.k + '"'); }
  function sec(id, label, cls, inner) { return '<section id="' + id + '" aria-label="' + label + '" class="dso dso--' + (M ? 'm' : 'd') + ' ' + cls + '">' + inner + '</section>'; }

  
  
  var DST = 2;   
  function trackPhone() {
    var ck = ic('check', 24, 'dso-ic dso-ck');
    var rows = [['time', C.tr.time, '<span class="dso-days">' + days(S) + '</span>', '<span class="dso-days">' + days(X) + '</span>'],
      ['who', 'למי זה מתאים', S.text, X.text, 1]];
    var lab = function (r) { return '<span class="dsc-ic">' + ic(r[0], 20, 'dso-ic') + '</span><span' + (r[4] ? ' data-invented' : '') + '>' + r[1] + '</span>'; };
    var sr = function (t) { return '<span class="dsm-sr">' + t.name + ': </span>'; };
    var hd = function (t, x) {
      return '<div class="dsm-hd">' + (x ? '<span class="dsm-eb">' + X.badge + '</span>' : '') + '<div class="dsm-ht"><span class="dsm-nm">' + t.name + '</span>' +
        '<span class="dsm-pr">' + price(t) + '</span></div></div>'; };
    var body = '';
    if (DST === 1) {
      body = [S, X].map(function (t) {
        var x = t === X;
        return '<article class="dsm-card' + (x ? ' dsm-x dsm-teal' : '') + '" aria-label="' + t.name + '">' + hd(t, x) + '<dl class="dsm-rows">' +
          rows.map(function (r) { return '<div class="dsm-r' + (r[5] ? ' dsm-r--ck' : '') + '"><dt>' + lab(r) + '</dt><dd>' + (x ? r[3] : r[2]) + '</dd></div>'; }).join('') +
          '</dl><div class="dsm-go">' + trBtn(t, x ? 'cy' : 'dk') + '</div></article>';
      }).join('');
    } else if (DST === 2) {
      var tab = function (t) { var x = t === X;
        return '<button type="button" class="dsm-tab" role="tab" id="dsm-tab-' + t.k + '" aria-controls="dsm-p-' + t.k + '" aria-selected="' + x + '"' + (x ? '' : ' tabindex="-1"') + '>' + t.name + '</button>'; };
      var pane = function (t) { var x = t === X;
        var at = function (r, c) { return ' style="grid-area:' + r + ' / ' + c + '"'; };   
        var g = '<div class="dsm-c dsm-lb dsm-lb--0" aria-hidden="true"' + at(1, 1) + '></div><div class="dsm-c dsm-v"' + at(1, 2) + '>' + hd(t, x) + '</div>';
        rows.forEach(function (r, i) { g += '<div class="dsm-c dsm-lb"' + at(i + 2, 1) + '>' + lab(r) + '</div><div class="dsm-c dsm-v"' + at(i + 2, 2) + '>' + sr(t) + (x ? r[3] : r[2]) + '</div>'; });
        return '<div class="dsm-pane' + (x ? ' dsm-x' : '') + '" role="tabpanel" id="dsm-p-' + t.k + '" aria-labelledby="dsm-tab-' + t.k + '"' + (x ? '' : ' hidden') + '>' +
          '<div class="dsm-grid"><span class="dsm-frame" aria-hidden="true"></span><span class="dsm-vbg' + (x ? ' dsm-teal' : '') + '" aria-hidden="true"></span>' + g + '</div>' +
          '</div>'; };
      body = '<div class="dsm-tray" role="tablist" aria-label="בחירת מסלול">' + tab(S) + tab(X) + '</div>' + pane(S) + pane(X);
    } else {
      body = '<div class="dsm-pair dsm-legend"><div class="dsm-h">' + hd(S, 0) + '</div><div class="dsm-h dsm-x dsm-teal">' + hd(X, 1) + '</div></div>' +
        rows.map(function (r) {
          return '<div class="dsm-blk" role="group" aria-label="' + r[1].replace(/<[^>]+>/g, '') + '"><div class="dsm-bl">' + lab(r) + '</div>' +
            '<div class="dsm-pair"><div class="dsm-h">' + sr(S) + r[2] + '</div><div class="dsm-h dsm-x dsm-teal">' + sr(X) + r[3] + '</div></div></div>';
        }).join('') + '<div class="dsc-mgo">' + trBtn(X, 'cy') + trBtn(S, 'dk') + '</div>';
    }
    return sec('tracks', 'מסלולים', 'dso-tr', '<div class="dso-head"><div class="dso-eb dso-eb--2"><i></i><span>' + C.tr.eb + '</span><i></i></div>' +
      h2(C.tr.h2) + '<p class="dso-lead">' + C.tr.lead + '</p></div><div class="dsm dsm--' + DST + '" data-dst="' + DST + '">' + body + '</div><div class="dso-tgo">' + btn('dk', C.tr.cta, 'data-track="request"') + '</div>');
  }
  function wirePhone() {
    [].slice.call(document.querySelectorAll('.dsm--2')).forEach(function (w) {
      var tabs = [].slice.call(w.querySelectorAll('.dsm-tab'));
      var pick = function (b, focus) {
        tabs.forEach(function (t) { var on = t === b; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
          var p = document.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = !on; });
        if (focus) b.focus();
      };
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { pick(t); });
        t.addEventListener('keydown', function (e) {   
          var d = e.key === 'ArrowLeft' ? 1 : e.key === 'ArrowRight' ? -1 : 0; if (!d) return;
          e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true);
        });
      });
    });
    if (true) return;   
    if (!document.querySelector('.dsm') || document.querySelector('.dst-switch')) return;
    var b = document.createElement('div'); b.className = 'dst-switch'; b.setAttribute('data-review-chip', '');
    b.innerHTML = '<span>טבלת מסלולים</span>' + ['שני כרטיסים', 'מתג', 'שורה אחר שורה'].map(function (t, i) {
      return '<a href="?dst=' + (i + 1) + '#tracks"' + (DST === i + 1 ? ' class="on" aria-current="true"' : '') + '>' + (i + 1) + ' · ' + t + '</a>'; }).join('');
    document.body.appendChild(b);
  }

  
  function cards() {
    var card = function (t, x) {
      return '<article class="dpc-c ' + (x ? 'dpc-x' : 'dpc-s') + '" aria-label="' + t.name + '">' +
        '<div class="dpc-nm"><span>' + t.name + '</span>' + (x ? '<span class="dpc-tag">' + X.badge + '</span>' : '') + '</div>' +
        '<div class="dpc-pr">' + price(t) + '</div><span class="dpc-hr" aria-hidden="true"></span>' +
        '<div class="dpc-lb">' + C.tr.time + '</div><div class="dpc-tm">' + days(t) + '</div>' +
        '<div class="dpc-lb dpc-lb--2">למי זה מתאים</div><p class="dpc-wh">' + t.text + '</p></article>'; };
    return sec('tracks', 'מסלולים', 'dso-tr', '<div class="dso-head"><div class="dso-eb dso-eb--2"><i></i><span>' + C.tr.eb + '</span><i></i></div>' +
      h2(C.tr.h2) + '<p class="dso-lead">' + C.tr.lead + '</p></div><div class="dpc">' + card(S, 0) + card(X, 1) + '</div>' +
      '<div class="dso-tgo">' + btn('dk', C.tr.cta, 'data-track="request" target="_blank" rel="noopener"').replace('href="#"', 'href="' + DUNS_REQUEST_URL + '"') + '</div>');
  }
  function tracks() {
    return cards();
    var ck = ic('check', 24, 'dso-ic dso-ck');
    var rows = [['price', 'מחיר', '<span class="dsc-pr">' + price(S) + '</span>', '<span class="dsc-pr">' + price(X) + '</span>'],   
      ['time', C.tr.time, '<span class="dso-days">' + days(S) + '</span>', '<span class="dso-days">' + days(X) + '</span>'],
      ['who', 'למי זה מתאים', S.text, X.text, 1]];
    var at = function (r, c) { return ' style="grid-area:' + r + ' / ' + c + '"'; };
    var nR = M ? 1 + rows.length * 2 : 1 + rows.length;   
    var hd = function (t, x, c) {
      return '<div class="dsc-c dsc-hd' + (x ? ' dsc-x' : '') + '" role="columnheader"' + at(1, c) + '>' +
        '<span class="dsc-eb">' + (x ? X.badge : '') + '</span><div class="dsc-ht"><span class="dsc-nm">' + t.name + '</span></div></div>'; };
    var h = '<div class="dsc-row" role="row">' + (M ? '' : '<div class="dsc-c dsc-lb dsc-lb--0" role="presentation"' + at(1, 1) + '></div>') +
      hd(S, 0, M ? 1 : 2) + hd(X, 1, M ? 2 : 3) + '</div>';
    rows.forEach(function (r, i) {
      var lab = '<span class="dsc-ic">' + ic(r[0], 20, 'dso-ic') + '</span><span>' + r[1] + '</span>';
      if (M) {
        var L = 2 + i * 2;
        h += '<div class="dsc-row" role="row"><div class="dsc-c dsc-lb" role="rowheader"' + (r[4] ? ' data-invented' : '') + at(L, 1) + '>' + lab + '</div>' +
          '<div class="dsc-c dsc-x dsc-gap" aria-hidden="true"' + at(L, 2) + '></div>' +
          '<div class="dsc-c dsc-v" role="cell"' + at(L + 1, 1) + '>' + r[2] + '</div><div class="dsc-c dsc-v dsc-x" role="cell"' + at(L + 1, 2) + '>' + r[3] + '</div></div>';
      } else {
        h += '<div class="dsc-row" role="row"><div class="dsc-c dsc-lb" role="rowheader"' + (r[4] ? ' data-invented' : '') + at(i + 2, 1) + '>' + lab + '</div>' +
          '<div class="dsc-c dsc-v" role="cell"' + at(i + 2, 2) + '>' + r[2] + '</div><div class="dsc-c dsc-v dsc-x" role="cell"' + at(i + 2, 3) + '>' + r[3] + '</div></div>';
      }
    });
    var bg = '<span class="dsc-frame" aria-hidden="true"></span>' + (M ? '' : '<span class="dsc-lbg" aria-hidden="true"></span>') + '<span class="dsc-xbg" aria-hidden="true"></span>';
    var tbl = '<div class="dsc" role="table" aria-label="השוואת מסלולים" style="grid-template-rows:repeat(' + nR + ',auto)">' + bg + h + '</div>';
    var go = '<div class="dso-tgo">' + btn('dk', C.tr.cta, 'data-track="request"') + '</div>';
    return sec('tracks', 'מסלולים', 'dso-tr', '<div class="dso-head"><div class="dso-eb dso-eb--2"><i></i><span>' + C.tr.eb + '</span><i></i></div>' +
      h2(C.tr.h2) + '<p class="dso-lead">' + C.tr.lead + '</p></div>' + tbl + go);
  }

  function build() {
    var cards = '<ol class="dso-steps">' + C.hiw.steps.map(function (s, i) {
      return '<li class="dso-step"><span class="dso-sq" aria-hidden="true">' + num('0' + (i + 1), 'dso-sn') + '</span><h3>' + s[0] + '</h3><p>' + s[1] + '</p></li>'; }).join('') + '</ol>';
    var list = '<ul class="dso-list">' + C.up.chips.map(function (c) { return '<li>' + ic('edit', 20) + '<span>' + c + '</span></li>'; }).join('') + '</ul>';
    var upBtn = '<div class="dso-upb">' + btn('dk', C.up.btn, 'data-cta="update-details"') + '</div>';
    return tracks();   
  }

  function run() {
    [].slice.call(document.querySelectorAll('section#how-it-works')).forEach(function (hiw) {
      if (hiw.classList.contains('dso')) return;
      var host = hiw.parentNode, tr = host.querySelector('section#tracks'), up = host.querySelector('section#update-details');
      M = /padding:56px 20px/.test(hiw.getAttribute('style') || '');
      var tmp = document.createElement('div'); tmp.innerHTML = build();
      if (tr) tr.remove(); if (up) up.remove();
      [].slice.call(tmp.children).forEach(function (n) { host.insertBefore(n, hiw); });
      hiw.remove();
    });
    wirePhone();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
