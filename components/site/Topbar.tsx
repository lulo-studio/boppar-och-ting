import { THEME, THEMES } from "@/lib/data/config";

// Infobaren + färgtemat.
//
// Temat väljs i config.ts (THEME) eller förhandsgranskas med ?tema=rosa,
// som sparas i sessionStorage för resten av besöket (precis som förut).
// Det lilla skriptet körs direkt när HTML:en läses in – innan sidan ritas –
// så att det rosa temat aldrig blinkar till i standardfärgerna.
const themeScript = `(function(){
  var T=${JSON.stringify(THEMES)},t=${JSON.stringify(THEME)};
  try{
    var q=new URLSearchParams(location.search).get("tema");
    if(q)sessionStorage.setItem("bt-tema",q);
    t=sessionStorage.getItem("bt-tema")||t;
  }catch(e){}
  var th=T[t];
  if(!th||!th.cls)return;
  document.documentElement.classList.add(th.cls);
  var bar=document.querySelector(".topbar");
  if(bar)bar.textContent=th.bar;
})();`;

export default function Topbar() {
  return (
    <>
      {/* Texten kan bytas av temaskriptet innan React tar över – därför suppressHydrationWarning */}
      <div className="topbar" suppressHydrationWarning>
        {THEMES.standard.bar}
      </div>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
    </>
  );
}
