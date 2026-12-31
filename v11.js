// hk: D = desire hook (kết quả cụ thể + nhân vật gần gũi, giấu cách làm), C = kiểu cũ. Mỗi khung giờ có số D và C bằng nhau.
const R=(k,hk,ngay,gio,che_do,theme,repo,vietTat,title,caption,tags,scenes)=>({k,hk,kenh:'repocrush',tuyen:'RC',che_do,ngay:'2027-01-0'+ngay,gio,theme,music:'upbeat',repos:[repo],title,caption:caption+`\n\nRepo: ${repo}\n${scenes.at(-1)[1]}`,hashtags:tags.split(' ').map(t=>'#'+t),
 scenes:scenes.map(([headline,text,x,mat])=>({headline,text,mat,...(String(x)[0]==='$'?{viz:{type:'terminal',title:'',items:[{label:x.slice(1)},{label:'The line, the reason, the fix'}]}}:x==='repo'?{viz:{type:'repo',title:vietTat,items:[{label:repo}]}}:Array.isArray(x)?{viz:{type:'list',title:headline,items:x.map(label=>({label}))}}:x!=null&&x!==''?{image:x}:{})}))});
const V=(k,hk,ngay,gio,giong,theme,music,title,caption,tags,scenes)=>({k,hk,kenh:'cochu',tuyen:'CC',che_do:'public',doc:theme==='ve-sen'?'tinhtam':'cochu',ngay:'2027-01-0'+ngay,gio,giong,theme,music,title,caption,hashtags:tags.split(' ').map(t=>'#'+t),
 scenes:scenes.map(([headline,text,t])=>({headline,text,viz:t?{type:'ve',title:'',items:[{label:t}]}:null}))});
const pc=k=>`Ý theo Kinh Pháp Cú, kệ ${k}. Phần suy ngẫm là của kênh, không thay lời giảng của quý thầy.`;
window.__V=[
// ===== REPO CRUSH
R('yogurt','D',4,'10:00','private','so-toi-gian','FrigadeHQ/yogurt','AI meeting notes that stay on your computer',"Never Take Meeting Notes Again: Free and On Your Own PC",
`Walk out of every meeting with the notes already written 📝

Yogurt records the call, writes the transcript and the summary, and names who said what. It runs on Mac, Windows and Linux, with no account and no bot joining your call. The audio stays on your computer.

Good to know: you need at least 8 GB of memory, and the AI models download once. Always tell people you are recording.`,'productivity meetings opensource github',[
['Never take meeting notes again',"You could walk out of your next meeting with the notes already written.",'','bat-ngo'],
['On your own computer',"And nothing gets uploaded. It's free, and it runs on your own computer.",'','thich'],
['Meet Yogurt',"It's called Yogurt. An open-source app for Mac, Windows and Linux.",'repo','cuoi'],
['What you get',"You get a live transcript, a summary, and who said what. And no bot joins your call.",['A live transcript','A summary at the end','Who said what'],'thich'],
['Good to know',"You need eight gigabytes of memory. And always tell people you're recording.",'','nghi'],
['Your next meeting?',"Which meeting would you try it on first?",'','ranh']]),
R('pocketnt','C',4,'17:00','public','repo-neon','everettjf/PocketNT','Windows programs on Android',"PocketNT: Windows Programs Running on an Android Phone",
`That is the Windows Start menu. On an Android phone 🤯

PocketNT runs Windows programs on Android without a virtual machine. LibreOffice, VLC, Notepad++ and Firefox are on its list of programs that work.

Good to know: it is a young project, many programs will not start yet, and it has only been tested on two Pixel phones.`,'android windows opensource github',[
['Windows. On a phone.',"This is Windows, with a Start menu, running on an Android phone.",'start','bat-ngo'],
['Meet PocketNT',"It's called PocketNT. Open source, and there's no virtual machine.",'repo','thich'],
['Real programs',"LibreOffice, VLC, Notepad plus plus, even Firefox, are on the list that works.",'calc-x64','cuoi'],
['How is that possible?',"It answers the calls that Windows programs make, right on the phone's own chip.",'explorer','nghi'],
['The catch',"It's young. Many programs won't start yet, and it's only been tested on two Pixel phones.",'','nghi'],
['What would you run?',"Which Windows program would you put on your phone?",'','ranh']]),
R('darkline','D',4,'23:00','public','khoi-mau','anomalyco/darkline','A free PDF reader and editor',"Edit Any PDF Without a Subscription: Darkline",
`Fix a typo in a PDF without paying every month 📄

Darkline is a free, open-source PDF editor for Mac, Windows and Linux. Edit the original text, sign, fill forms, merge pages, and turn scans into text. There is a browser version too, and your files stay on your device.

Good to know: it is a new project, so keep a copy of important files before you edit.`,'pdf productivity opensource github',[
['Edit PDFs for free',"You can fix the text in a PDF, sign it and send it, without paying every month.",'','bat-ngo'],
['No account either',"No account, no uploads. You can even open it in your browser right now.",'','thich'],
['Meet Darkline',"It's called Darkline. Free and open source, for Mac, Windows and Linux.",'repo','cuoi'],
['What it can do',"Edit the original text. Sign and fill forms. And turn a scanned page into real text.",['Edit the original text','Sign and fill forms','Turn scans into text'],'thich'],
['Good to know',"It's a new project, so keep a copy of the important files first.",'','nghi'],
['What do you pay now?',"How much do you pay for PDFs right now?",'','ranh']]),
R('kurocat','C',5,'10:00','private','repo-pixel','qianyiai/KuroCat','A desktop cat that types with you',"KuroCat: A Desktop Cat That Types When You Type",
`This cat types every time you type 🐈‍⬛

KuroCat is a free, open-source desktop pet. It taps along with your keyboard and mouse, covers its eyes when you enter a password, and can show how your AI coding agents are doing.

Good to know: it reacts to your keyboard, so only download it from the official page.`,'desktopsetup cat opensource github',[
['This cat types with you',"Every time you press a key, this cat presses one too.",'hero-demo','bat-ngo'],
['Meet KuroCat',"It's called KuroCat. A free, open-source pet for your desktop.",'repo','thich'],
['It minds its manners',"Type a password, and it covers its eyes.",'','cuoi'],
['It watches your AI too',"Coding with AI? It shows when the agent is working, waiting, or done.",['Working','Waiting for you','Done'],'thich'],
['Good to know',"It reacts to your keyboard, so only download it from the official page.",'','nghi'],
['Name your cat',"What would you name yours?",'','ranh']]),
R('neonclip','D',5,'17:00','public','tin-chu-lon','iamajmeena/neonclipping','Long videos into captioned vertical clips',"Turn One Long Video Into Shorts in About 2 Minutes, Free",
`One long video in, ready-to-post Shorts out 🎬

NeonClipping finds the best moments in a long video, cuts them to vertical and adds captions. It runs on your own PC, with no account and no monthly fee. The author measured 97 seconds for an 85-minute stream on an RTX 2060.

Good to know: your speed depends on your computer. Only clip videos you made or have permission to use.`,'contentcreator shorts opensource github',[
['One long video, a pile of Shorts',"You can turn one long video into captioned Shorts in about two minutes.",'','bat-ngo'],
['97 seconds',"The author clipped an eighty-five minute stream in ninety-seven seconds, on a gaming PC.",'','bat-ngo'],
['Meet NeonClipping',"It's called NeonClipping. Free, open source, and it runs on your own computer.",'repo','thich'],
['You pick, it cuts',"It finds the best moments, cuts them vertical, and adds the captions.",'neonclipping-ui','cuoi'],
['Good to know',"Your speed depends on your computer. And only clip videos you have the right to use.",'','nghi'],
['Which video first?',"Which long video would you cut up first?",'','ranh']]),
R('safe','C',5,'23:00','public','repo-card','erkamyaman/safe-anything','A security check for your code and AI agent',"Is Your AI-Built App Leaking Passwords? Check With One Command",
`Built an app with AI? Check it before someone else does 🚨

Safe Anything scans your code for leaked keys, common security holes and risky AI agent settings. Every finding shows the line, the reason and the fix. It is free, open source, and nothing is uploaded.

Good to know: no scanner finds everything. For an app that handles money or personal data, get a person to review it too.`,'cybersecurity vibecoding opensource github',[
['Is your app leaking?',"If you built an app with AI, your passwords might be sitting in the code.",'','bat-ngo'],
['Meet Safe Anything',"This is Safe Anything. A free, open-source security check.",'repo','thich'],
['One command',"Run one command in your project, and it reads every file.",'$npx safe-anything .','cuoi'],
['What it looks for',"It looks for leaked keys, common holes, and risky settings in your AI agent.",['Leaked keys and passwords','Common security holes','Risky AI agent settings'],'nghi'],
['Good to know',"No scanner catches everything. If your app handles money, ask a person to check it too.",'','nghi'],
['Checked yours yet?',"Have you ever checked yours?",'','ranh']]),
R('pixelperch','D',6,'10:00','public','repo-neon','Rover1218/PixelPerch','A Dynamic Island and dock for Windows',"Give Your Old Windows PC a Fresh Look With One 3 MB File",
`Same PC, brand new desktop ✨

PixelPerch adds a Dynamic Island to Windows 10 and 11, with music, search, clipboard history and reminders. You can also switch on a glass dock in place of the taskbar. It is one 3 MB file, free on GitHub.

Good to know: the Microsoft Store version costs 1.99 dollars. Only download it from GitHub or the Store, and use version 1.4.2 or newer.`,'windows11 desktopsetup opensource github',[
['A new look, same old PC',"Your Windows PC can look brand new tonight, with one three-megabyte file.",'dock-search','bat-ngo'],
['And you can undo it',"Don't like it? Every part has a switch, and Windows goes back to normal.",'','thich'],
['Meet PixelPerch',"It's called PixelPerch. Free and open source, for Windows ten and eleven.",'repo','cuoi'],
['An island at the top',"You get a little island with your music, search, clipboard and reminders.",'music','thich'],
['Good to know',"It's free on GitHub. The Microsoft Store version is about two dollars.",'','nghi'],
['Island or taskbar?',"Would you swap your taskbar for this?",'','ranh']]),
R('lastbook','C',6,'17:00','public','giay-cat','Immortal-Protocols/lastbook','An offline survival library',"What If the Internet Went Down? An Offline Survival Library",
`What would you do if the internet was gone tomorrow? 🌍

Lastbook puts manuals, videos, encyclopedias and maps on one computer. After setup, it all works offline, with an optional AI that shows its sources. Free, open source, for Mac, Windows and Ubuntu.

Good to know: the detailed maps cover US states. In a real emergency, call your local emergency number first.`,'preparedness offline opensource github',[
['No internet. Now what?',"Imagine the internet is gone tomorrow. What would you still know how to do?",'','bat-ngo'],
['Meet Lastbook',"This is Lastbook. A free survival library that lives on your computer.",'repo','thich'],
["What's inside","Manuals, videos, encyclopedias and maps. After setup, all of it works offline.",['Manuals and videos','Encyclopedias','Offline maps'],'cuoi'],
['Ask it anything',"You can add an offline AI too. It answers, and shows which page it came from.",'','bat-ngo'],
['Good to know',"The detailed maps only cover US states. And in a real emergency, call for help first.",'','nghi'],
['What would you save?',"What's the first thing you'd save offline?",'','ranh']]),
R('editroom','D',6,'23:00','private','khoi-mau','robbietilton/Editroom','Fast, free video editing for Mac',"Edit 4K on Your Mac Without a Monthly Fee: Editroom",
`Cut 4K video on your Mac and keep your money 🎬

Editroom is a free, open-source video editor. Color grading, speed ramps, cuts on the beat, and one edit exported as vertical, square or wide. You can also tell Claude, ChatGPT or a local model what to cut.

Good to know: it needs an Apple silicon Mac with macOS 14 or later.`,'videoediting mac opensource github',[
['Edit 4K for free',"You can edit four K video on your Mac, without paying every month.",'','bat-ngo'],
['A tiny download',"And the whole app is seven and a half megabytes.",'','bat-ngo'],
['Meet Editroom',"It's called Editroom. Free, open source, and made for the Mac.",'repo','thich'],
['The good stuff',"It does color, speed ramps, and cuts that land on the beat.",'screenshot','cuoi'],
['Just tell it',"Or say what you want, and let Claude or ChatGPT cut it. You can undo everything.",'','thich'],
['Good to know',"You need an Apple silicon Mac, with macOS fourteen or later.",'','nghi'],
['What do you edit in?',"What do you edit with today?",'','ranh']]),
R('visualize','C',7,'10:00','private','tin-chu-lon','Aaryan1524/Visualize','Interactive explainers you can take apart',"See Inside a Rocket Engine: This Free Skill Explains Anything",
`This is a rocket engine, and you can take it apart 🚀

Visualize is a free, open-source skill for AI agents. Ask about a machine or an idea, and it builds an interactive page with a guided explanation. There is a gallery you can open without installing anything.

Good to know: AI made these, so check the listed sources before using one for school or work.`,'learning engineering opensource github',[
['Inside a rocket engine',"This is a rocket engine. And you can open it up and look inside.",'raptor-engine','bat-ngo'],
['Meet Visualize',"This was made with Visualize. A free skill for AI agents.",'repo','thich'],
['Ask about anything',"A jet engine, a car engine, even a chip machine. You ask, it builds the page.",'v6-engine','cuoi'],
['It walks you through it',"Then it takes you through it, one step at a time.",'turbofan-studio','thich'],
['Good to know',"AI made these, so check the sources before you use one for school.",'','nghi'],
['What should it explain?',"What have you always wanted to see inside?",'','ranh']]),
R('clipy','D',7,'17:00','public','so-toi-gian','clipy-recorder/clipy','A screen recorder your AI can watch',"Show Your AI a Boring Task Once and Let It Do the Rest",
`Do the boring task once. Let your AI do the rest of the pile 🗂️

Clipy is a free, open-source screen recorder that AI agents can watch. Record yourself renaming one file while you explain it, and Claude Code opens with the recording and carries on. No account needed for that.

Good to know: your screen can show private things, so close them first, and check the result before you trust it.`,'productivity automation opensource github',[
['Do it once. Only once.',"Show your AI a boring task one time, and it can do the rest of the pile.",'','bat-ngo'],
['Like training a new hire',"You don't write a prompt. You just do it, and talk while you do it.",'','thich'],
['Meet Clipy',"It's called Clipy. An open-source screen recorder that AI agents can watch.",'repo','cuoi'],
['How it works',"Record your screen, explain it out loud, press Enter. Then Claude Code takes over.",['Record your screen','Explain it out loud','Press Enter'],'thich'],
['Good to know',"Close anything private first. And check the work before you trust it.",'','nghi'],
['Which task?',"Which boring task would you hand over first?",'','ranh']]),
R('omnitools','C',7,'23:00','public','khoi-mau','iib0011/omni-tools','Everyday tools that run on your device',"Stop Uploading Your Files to Random Websites",
`Every "free PDF tool" site wants your file. This one doesn't 🔒

OmniTools puts everyday tools in one place: resize images, trim videos, merge PDFs, convert data. The files are processed on your own device. It is free and open source, and there is a demo you can use right now.

Good to know: for private work, the safest option is to host your own copy.`,'privacy productivity opensource github',[
['Stop uploading your files',"Stop uploading your files to random websites, just to merge a PDF.",'','bat-ngo'],
['Meet OmniTools',"Use OmniTools instead. It's free, and open source.",'repo','thich'],
['All in one place',"Resize a photo, trim a video, merge a PDF. It's all in one place.",'img.png','cuoi'],
['Your files stay put',"The work happens on your own device. Nothing gets sent away.",'','thich'],
['Good to know',"Try the demo first. For private work, host your own copy.",'','nghi'],
['Which tool do you need?',"Which tool do you search for most?",'','ranh']]),
// ===== CHUYỆN NHỎ MỖI NGÀY
V('sangthu2','D',4,'06:30','nu','ve-gom','guitar','Sáng thứ Hai ra khỏi nhà mà không cuống',
`Đầu tuần mà ra khỏi nhà thong thả, cả ngày khác hẳn ☀️

Tối hôm trước chỉ cần ba việc: để sẵn chìa khoá một chỗ, soạn sẵn đồ, viết ra ba việc của ngày mai.

Sáng nay nhà bạn có phải đi tìm chìa khoá không?`,'thoiquentot buoisang songcham trungnien',[
['Sáng ra khỏi nhà không cuống','Sáng thứ Hai, bạn vẫn có thể uống hết chén trà, rồi thong thả ra khỏi nhà.','hai-chen'],
['Chỉ mất mười phút','Không cần dậy sớm hơn. Chỉ cần mười phút, từ tối hôm trước.','dong-ho'],
['Việc 1: chìa khoá một chỗ','Việc thứ nhất. Chìa khoá, ví, thẻ xe, để cùng một chỗ. Sáng khỏi phải đi tìm.','chia-khoa'],
['Việc 2: soạn sẵn đồ','Việc thứ hai. Quần áo, cặp sách của con, soạn sẵn rồi để cạnh cửa.','cua-nha'],
['Việc 3: viết ra ba việc','Việc thứ ba. Viết ra ba việc của ngày mai. Viết xong, đầu nhẹ, dễ ngủ hơn.',''],
['Tối nay thử nhé','Tối nay thử xem. Nhà bạn sáng nào cũng đi tìm thứ gì?','binh-minh']]),
V('shipper','C',4,'12:00','nam','ve-dong','guitar','“Chị vừa đăng ký nhầm hội viên, mỗi tháng trừ 3,5 triệu”',
`Đơn hàng vài chục nghìn, chuyển khoản xong mới là lúc bẫy sập xuống 📦

Kẻ gian giả làm shipper, xin chuyển khoản trước, rồi gọi lại doạ bạn đã đăng ký nhầm "thẻ hội viên". Đừng bấm đường link để huỷ. Cúp máy, tự gọi ngân hàng theo số in sau thẻ, giữ lại tin nhắn và báo công an.

Gửi cho người nhà hay mua hàng online nhé.

Nguồn: CafeF, dẫn Công an tỉnh Tây Ninh`,'canhbaoluadao muahangonline kynangsong trungnien',[
['“Chị đăng ký nhầm hội viên!”','Chị vừa đăng ký nhầm thẻ hội viên, mỗi tháng trừ ba triệu rưỡi. Nghe xong, ai cũng hoảng.','dt-goi'],
['Bẫy bắt đầu từ trước đó','Trước đó, có người xưng là shipper, xin chuyển khoản trước cho đơn hàng.','cua-nha'],
['Rồi họ gửi đường link','Chuyển xong, họ gọi lại doạ trừ tiền, rồi gửi đường link để huỷ. Link đó mới là cái bẫy.',''],
['Đừng bấm, cúp máy','Đừng bấm. Cúp máy, rồi tự gọi ngân hàng, theo số in ở mặt sau thẻ.','dt-cup-may'],
['Chưa nhận hàng, chưa trả tiền','Nhớ một câu thôi. Chưa cầm hàng trên tay, thì chưa chuyển tiền.','la-chan'],
['Nhắc người nhà một câu','Nhà bạn đã ai gặp cuộc gọi như vậy chưa?','ong-cu']]),
V('phat8','P',4,'20:30','nam','ve-sen','thien','Phật dạy: lòng trong sạch, an vui theo như bóng theo hình',
`Đầu tuần, thử để ý một ý nghĩ của mình 🪷

${pc('1 và 2')}

Hôm nay, ý nghĩ nào làm bạn thấy nhẹ lòng?`,'loiphatday kinhphapcu songanvui tamtinh',[
['Cùng một việc, hai tâm trạng','Cùng rửa một chồng bát. Người thì bực cả buổi, người thì thấy nhẹ lòng.','coc-nuoc'],
['Ý dẫn đầu mọi việc. Nói hay làm với lòng trong sạch, an vui theo sau, như bóng không rời hình.','Đức Phật dạy. Ý dẫn đầu mọi việc. Nói hay làm với lòng trong sạch, thì an vui theo sau, như bóng không rời hình.',''],
['Kinh Pháp Cú, kệ 1 và 2','Lời ấy ở ngay phần mở đầu Kinh Pháp Cú, kệ số một và số hai.','la-bo-de'],
['Lòng nặng thì việc nặng','Kệ đầu cũng nhắc, làm với lòng không trong sạch, thì khổ não sẽ theo sau.','ganh-da'],
['Trước khi nói, nhìn lại lòng','Trước khi nói một câu, mình thử nhìn lại xem, trong lòng đang có gì.','guong'],
['Chúc bạn một tối nhẹ lòng','Tối nay, mang một ý nghĩ lành vào giấc ngủ nhé.','sen-trang']]),
V('denhien','C',5,'06:30','nu','ve-tay','moc','Nhà bố lúc nào cũng sáng đèn hiên',
`Có những ngọn đèn không phải để soi đường 💡

Chuyện kể minh hoạ. Ai đang ở xa, đọc xong nhớ nhắn về một câu.

Nhà bạn có ai hay để đèn chờ không?`,'chuyengiadinh chuyennho bo trungnien',[
['Nhà bố lúc nào cũng sáng đèn','Đêm nào bố cũng để sáng cái đèn ngoài hiên. Tôi bảo, bố tắt đi cho đỡ tốn.','ngon-den'],
['Bố chỉ ừ','Bố ừ. Nhưng hôm sau tôi về, đèn vẫn sáng.','cua-nha'],
['Hàng xóm mới kể','Bác hàng xóm kể, từ ngày anh đi làm xa, tối nào ông cũng bật.','hai-nha'],
['Có hôm gần sáng mới tắt','Hôm nào nghe tôi nói cuối tuần về, ông để đèn tới gần sáng.','dong-ho'],
['Tôi không nhắc nữa','Từ đó tôi không nhắc chuyện tốn điện nữa. Tôi chỉ nhắn, bố ơi, con tới nơi rồi.','dt-goi-con'],
['Nhà bạn ai hay chờ?','Nhà bạn, có ai vẫn hay để đèn chờ không?','duong-lang']]),
V('conve','D',5,'12:00','nam','ve-dong','guitar','Con lớn rồi vẫn thích về nhà ăn cơm',
`Con lớn rồi mà vẫn thích về nhà, là vì bữa cơm nhẹ nhàng 🍚

Ba điều nhỏ: khoan hỏi lương, khoan so sánh, và nấu một món con thích. Cứ thử một bữa xem sao.

Món nào của nhà bạn làm con nhớ nhất?`,'daycon chame giadinh trungnien',[
['Con lớn vẫn thích về nhà','Con lớn rồi, bận rồi, mà vẫn thích về nhà ăn cơm. Có nhà làm được như vậy.','mam-com'],
['Không cần mâm cao cỗ đầy','Không phải vì cơm ngon hơn ngoài hàng. Mà vì ngồi xuống thấy nhẹ người.','bo-con'],
['Điều 1: khoan hỏi lương','Điều thứ nhất. Khoan hỏi lương bao nhiêu, bao giờ cưới. Hỏi, dạo này con ngủ được không.','hai-ghe'],
['Điều 2: khoan so sánh','Điều thứ hai. Khoan kể chuyện con nhà người ta. Mỗi cây lớn một kiểu.','hai-cay'],
['Điều 3: một món con thích','Điều thứ ba. Nấu một món con thích từ hồi bé, rồi cứ để con ăn.','bat-canh'],
['Nhà bạn món gì?','Món nào của nhà bạn, làm con nhớ nhất?','duong-lang']]),
V('phat9','P',5,'20:30','nu','ve-sen','thien','Phật dạy: một câu có nghĩa hơn ngàn lời vô ích',
`Nói nhiều chưa chắc đã được nghe 🪷

${pc(100)}

Câu nào của người thân làm bạn nhớ mãi?`,'loiphatday kinhphapcu loihaynghe songanvui',[
['Nói cả buổi, chẳng ai nghe','Có hôm mình nói cả buổi, mà trong nhà chẳng ai nghe.','ngon-lua'],
['Dù nói cả ngàn lời vô ích, không bằng một câu có nghĩa, nghe xong lòng được bình an.','Đức Phật dạy. Dù nói cả ngàn lời vô ích, cũng không bằng một câu có nghĩa, nghe xong, lòng được bình an.',''],
['Kinh Pháp Cú, kệ số 100','Đó là kệ số một trăm, trong Kinh Pháp Cú.','la-bo-de'],
['Một câu là đủ','Con đi làm về mệt. Mười câu nhắc nhở, không bằng một câu, con ăn cơm chưa.','mam-com'],
['Nói ít lại, chậm lại','Mai thử nói ít đi một chút, và chậm lại một chút.','con-thuyen'],
['Chúc bạn một tối bình an','Tối nay, thử nói một câu làm người nhà thấy ấm lòng.','sen-trang']]),
V('cuoithang','D',6,'06:30','nu','ve-gom','moc','Cuối tháng vẫn còn tiền, nhờ ba cái phong bì',
`Cuối tháng mở ví ra vẫn còn, cảm giác nhẹ hẳn 💌

Cách của nhiều bà nội trợ ngày xưa: tiền về là chia ngay vào ba phong bì. Mỗi nhà một mức, không có con số nào đúng cho tất cả.

Nhà bạn chia tiền chợ theo ngày hay theo tuần?`,'noitro chitieu meohay trungnien',[
['Cuối tháng vẫn còn tiền','Cuối tháng mở ví ra, vẫn còn một khoản. Không cần giỏi tính toán đâu.','la-thu'],
['Chia trước, tiêu sau','Bí quyết là tiền vừa về, thì chia ngay, đừng đợi cuối tháng còn bao nhiêu.',''],
['Phong bì 1: phải đóng','Phong bì thứ nhất. Tiền phải đóng. Điện, nước, học phí. Để riêng, không đụng vào.',''],
['Phong bì 2: tiền chợ','Phong bì thứ hai. Tiền chợ, chia sẵn theo từng tuần. Hết tuần nào biết tuần đó.','mam-com'],
['Phong bì 3: phòng khi cần','Phong bì thứ ba. Phòng khi cần. Ít cũng được, nhưng tháng nào cũng có.','chum-nuoc'],
['Bạn chia thế nào?','Còn nhà bạn, chia tiền chợ theo ngày, hay theo tuần?','binh-minh']]),
V('thot','C',6,'12:00','nam','ve-dong','guitar','Thớt gỗ rửa hoài vẫn mùi hành? Đừng vội vứt',
`Đừng vội mua thớt mới, thử nắm muối với nửa quả chanh 🍋

Rắc muối hạt, lấy nửa quả chanh chà đều, để khoảng năm phút rồi rửa sạch, dựng cho khô. Cách này chỉ khử mùi. Thớt mốc hoặc nứt sâu thì nên thay, và nhớ dùng thớt riêng cho đồ sống.

Nhà bạn khử mùi thớt bằng gì?`,'meovat nhabep noitro meohay',[
['Thớt rửa hoài vẫn mùi','Thớt gỗ rửa hoài vẫn mùi hành, mùi cá. Khoan vứt đi đã.','dao-thot'],
['Nắm muối, nửa quả chanh','Trong bếp nhà nào cũng có hai thứ này. Một nắm muối hạt, với nửa quả chanh.',''],
['Chà đều mặt thớt','Rắc muối lên thớt, lấy nửa quả chanh chà đều, rồi để khoảng năm phút.',''],
['Rửa sạch, dựng cho khô','Xong thì rửa sạch, dựng đứng cho khô. Đừng úp thớt khi còn ướt.','coc-nuoc'],
['Khi nào nên thay?','Còn thớt đã mốc, hay nứt sâu, thì nên thay cái mới.','thung-rac'],
['Bạn có cách nào hay?','Nhà bạn khử mùi thớt bằng gì, kể tôi nghe với.','ba-cu']]),
V('phat10','P',6,'20:30','nam','ve-sen','thien','Phật dạy: lấy lòng mình mà hiểu lòng người',
`Trước khi trách ai, thử đứng vào chỗ của họ một lát 🪷

${pc(130)}

Gần đây, bạn đã hiểu thêm được ai chưa?`,'loiphatday kinhphapcu thauhieu songanvui',[
['Ai cũng sợ bị tổn thương','Người hay cáu nhất nhà, có khi lại là người đang mệt nhất.','ngon-lua'],
['Ai cũng sợ gươm đao, ai cũng quý mạng sống. Lấy lòng mình hiểu lòng người, chớ giết, chớ bảo giết.','Đức Phật dạy. Ai cũng sợ gươm đao, ai cũng quý mạng sống. Lấy lòng mình, hiểu lòng người. Chớ giết, chớ bảo giết.',''],
['Kinh Pháp Cú, kệ số 130','Lời ấy ở kệ số một trăm ba mươi, trong Kinh Pháp Cú.','la-bo-de'],
['Mang vào chuyện trong nhà','Trong nhà cũng vậy. Mình không muốn nghe câu nặng lời, thì người kia cũng thế.','hai-ghe'],
['Đứng vào chỗ của họ','Trước khi trách ai, thử đứng vào chỗ của họ, một lát thôi.','guong'],
['Chúc bạn một tối dịu lòng','Tối nay, thử nói nhẹ đi một câu.','sen-trang']]),
V('tivi','C',7,'06:30','nu','ve-tay','guitar','Ngày xưa cả xóm chung nhau một cái tivi',
`Ai từng mang ghế sang nhà hàng xóm xem nhờ tivi, điểm danh nào 📺

Ngày ấy tivi bé tí, mà vui cả một góc xóm.

Bạn nhớ nhất phim gì, chương trình gì hồi đó?`,'kyuctuoitho ngayxua tinhlangnghiaxom hoainiem',[
['Cả xóm một cái tivi','Ngày xưa, có khi cả xóm mới có một cái tivi.','hai-nha'],
['Ăn cơm sớm để giữ chỗ','Tối đến, trẻ con ăn vội bát cơm, rồi chạy sang giữ chỗ.','mam-com'],
['Người trong nhà, người ngoài sân','Người lớn ngồi ghế, trẻ con ngồi đất. Đến muộn thì đứng ngoài cửa sổ.','cua-so'],
['Hễ nhiễu là xoay cột sóng','Màn hình đang hay thì nhiễu. Một người ra xoay cột ăng ten, cả nhà hô, được rồi, được rồi!',''],
['Giờ mỗi người một màn hình','Bây giờ, mỗi người một cái điện thoại. Xem gì cũng có, mà ngồi xem một mình.','dt-chu-to'],
['Bạn nhớ phim gì nhất?','Hồi đó, bạn nhớ nhất phim gì?','duong-lang']]),
V('timanh','D',7,'12:00','nam','ve-gom','moc','Tìm lại tấm ảnh cũ trong máy chỉ vài giây',
`Khỏi phải lướt mỏi tay giữa mấy nghìn tấm ảnh 🔍

Mở ứng dụng Ảnh (iPhone) hoặc Google Photos (Android), bấm hình kính lúp, rồi gõ thứ có trong ảnh: biển, bánh sinh nhật, chó, hoặc tên thành phố. Mỗi máy nhận ra được nhiều hay ít khác nhau.

Bạn sẽ tìm tấm nào đầu tiên?`,'meodienthoai huongdan meohay trungnien',[
['Tìm ảnh cũ trong vài giây','Tấm ảnh chụp từ mấy năm trước, bạn có thể tìm ra, chỉ trong vài giây.','dong-ho'],
['Không cần lướt mỏi tay','Không cần nhớ ngày chụp. Cũng không phải lướt mấy nghìn tấm.',''],
['Bước 1: bấm hình kính lúp','Bước một. Mở ứng dụng Ảnh, hoặc Google Photos. Bấm vào hình kính lúp.',''],
['Bước 2: gõ thứ có trong ảnh','Bước hai. Gõ thứ có trong ảnh. Biển, bánh sinh nhật, hay con chó.',''],
['Bước 3: thử tên nơi chụp','Chưa thấy, thì gõ tên thành phố. Mỗi máy nhận ra nhiều hay ít, khác nhau một chút.','nui-trang'],
['Bạn tìm tấm nào trước?','Bạn sẽ tìm lại tấm ảnh nào đầu tiên?','ong-ba']]),
V('phat11','P',7,'20:30','nu','ve-sen','thien','Phật dạy: tự xây cho mình một hòn đảo bình yên',
`Sóng ngoài kia không dừng, nhưng mình có thể vững hơn 🪷

${pc(25)}

Điều gì giúp bạn bình tâm mỗi ngày?`,'loiphatday kinhphapcu binhan songanvui',[
['Có những ngày như nước lụt','Có những ngày, việc này chưa xong, việc kia đã tới, như nước dâng quanh mình.','con-thuyen'],
['Nỗ lực, không buông lung, biết tự chế ngự mình, người trí xây hòn đảo mà nước lụt không ngập được.','Đức Phật dạy. Nỗ lực, không buông lung, biết tự chế ngự mình. Người trí xây một hòn đảo, mà nước lụt không ngập được.',''],
['Kinh Pháp Cú, kệ số 25','Đó là kệ số hai mươi lăm, trong Kinh Pháp Cú.','la-bo-de'],
['Đảo xây bằng việc nhỏ','Hòn đảo ấy không xây trong một ngày. Mỗi sáng dậy đúng giờ, mỗi lần nén được cơn nóng, là thêm một viên đá.','nui-trang'],
['Có chỗ để đứng','Nước ngoài kia vẫn dâng. Nhưng trong lòng, mình đã có chỗ để đứng.','sen-trang'],
['Chúc bạn một tối vững lòng','Hôm nay, bạn đã đặt thêm được viên đá nào chưa?','ngon-den']])
];
