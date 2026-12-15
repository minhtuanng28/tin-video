// Route optional calls locally. Never enable a provider the user disabled.
export function planTools(settings, scenes, images, project) {
  const usable = images.filter(im => im.on && !im.bad && !(project && im.web));
  const scarce = usable.length < Math.min(4, scenes.length);
  const web = !project && settings.webImages && scenes.length > 0 && (!settings.smartTools || scarce);
  const vision = settings.visionMatch && scenes.length > 0 &&
    (!settings.smartTools || project || usable.length > 1 || web || !!settings.strictMatch);
  return { web, vision, retry: !settings.smartTools && !project && settings.webImages };
}

// Only return statements explicitly linked to web sources by the search provider.
export function evidence(candidate) {
  const meta = candidate?.groundingMetadata;
  const found = new Map();
  for (const item of meta?.groundingSupports || []) {
    const text = item.segment?.text?.trim();
    if (!text || text.length > 800 || found.has(text)) continue;
    for (const index of item.groundingChunkIndices || []) {
      const web = meta.groundingChunks?.[index]?.web;
      if (!web?.uri?.startsWith('https://')) continue;
      found.set(text,{text,url:web.uri,title:web.title || 'Nguồn web'});
      break;
    }
    if (found.size >= 5) break;
  }
  return [...found.values()];
}

export function pairBoxes(a,b,x,y,w,h,gap) {
  const vertical = [{x,y,w,h:(h-gap)/2},{x,y:y+(h+gap)/2,w,h:(h-gap)/2}];
  const horizontal = [{x,y,w:(w-gap)/2,h},{x:x+(w+gap)/2,y,w:(w-gap)/2,h}];
  const area = (r,im) => Math.min(r.w/im.width,r.h/im.height)**2*im.width*im.height;
  const score = boxes => Math.sqrt(area(boxes[0],a)*area(boxes[1],b));
  return score(vertical) >= score(horizontal) ? vertical : horizontal;
}

export function matchWarning(scene,im) {
  if (!im?.on || im.bad) return 'Thiếu ảnh';
  const proof = scene.match;
  if (!proof || proof.id !== scene.image || proof.text !== scene.text) return 'Chưa đối chiếu ảnh với lời hiện tại';
  if (proof.score < 8 || !proof.supported || im.web) return 'Cần kiểm tra người hoặc sự kiện · '+proof.score+'/10';
  return '';
}
