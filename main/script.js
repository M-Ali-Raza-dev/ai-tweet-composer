function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500);}
function copy(text){navigator.clipboard.writeText(text).then(()=>toast('Copied!'));}
const STYLES = {
  'Hot Take': ['Unpopular opinion: {x}.','Nobody talks about this, but {x}.','Hot take â€” {x}. Change my mind.'],
  'Listicle': ['3 things I learned about {x}:\n1. ___\n2. ___\n3. ___','5 quick wins for {x}:','{x} in 4 bullets:'],
  'Question': ['What''s your take on {x}?','Why is {x} so underrated?','If you could fix one thing about {x}, what would it be?'],
  'Story': ['Last year I struggled with {x}. Here''s what changed:','I once thought {x} was easy. It wasn''t. Lesson:','Quick story about {x}:'],
  'Mini-Lesson': ['{x} in 1 sentence: ___','The 80/20 of {x}:','Most people think {x} is ___. It''s actually ___.']
};
document.getElementById('go').onclick = () => {
  const idea = document.getElementById('idea').value.trim();
  if(!idea) return toast('Enter an idea');
  const style = document.getElementById('style').value;
  const variants = STYLES[style];
  const out = variants.map(t => t.replace(/\{x\}/g, idea).slice(0,280));
  document.getElementById('out').innerHTML = out.map(s=><div class="output-item"><span>\</span><button onclick="copy(\\\\\\\)">Copy</button></div>).join('');
};