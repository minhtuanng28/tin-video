export const voices = [
  ['Charon','m','Thử cho bản tin'],
  ['Aoede','f','Thử cho tư vấn'],
  ['Algieba','m','Thử cho giới thiệu dự án'],
  ['Achernar','f','Thử cho kể chuyện'],
].map(([name,g,desc])=>({name,g,desc,p:'chirp',id:'vi-VN-Chirp3-HD-'+name,lang:'vi',age:'mid',consult:true}));

export function chunks(text) {
  const result=[], enc=new TextEncoder();
  let part='', bytes=0;
  for (const word of text.match(/\S+\s*/gu)||[]) {
    const n=enc.encode(word).length;
    if(n>4800) throw Error('Có một chuỗi quá dài. Hãy thêm khoảng trắng.');
    if(bytes+n>4800) { result.push(part.trim()); part=''; bytes=0; }
    part+=word; bytes+=n;
  }
  if(part.trim())result.push(part.trim());
  if(!result.length)throw Error('Thiếu lời đọc.');
  return result;
}

export async function chirpAudio(key,name,text) {
  if(!key || !voices.some(v=>v.id===name))throw Error('Kiểm tra khóa và giọng Google Cloud.');
  const response=await fetch('https://texttospeech.googleapis.com/v1/text:synthesize',{
    method:'POST', redirect:'error',signal:AbortSignal.timeout(90000),
    headers:{'Content-Type':'application/json','X-Goog-Api-Key':key},
    body:JSON.stringify({input:{text},voice:{languageCode:'vi-VN',name},audioConfig:{audioEncoding:'MP3'}})
  });
  if(!response.ok)throw Error('Google Cloud TTS '+response.status+' · '+(response.status===429?'Kiểm tra hạn mức.':'Kiểm tra khóa, quyền Cloud Text-to-Speech và thanh toán.'));
  const {audioContent}=await response.json();
  if(!audioContent)throw Error('Google Cloud không trả về âm thanh.');
  return audioContent;
}
