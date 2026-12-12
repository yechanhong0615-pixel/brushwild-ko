/* Unofficial Brushwild Korean UI patch. Original game: kevintngo, MIT. */
(() => {
'use strict';
const dict=new Map();
const entries=`
Brushwild|브러시와일드
An open world drawn in pen and pencil|펜과 색연필로 그려낸 오픈월드
Begin a journey|여정 시작
Choose a hero|영웅 선택
New hero|새 영웅
Your heroes|나의 영웅
A new hero|새로운 영웅
Let go|삭제
Let them go|삭제하기
Back|뒤로
Begin|시작
Continue|계속하기
Settings|설정
Paused|일시 정지
Menu|메뉴
Back to the game|게임으로 돌아가기
Skill tree|스킬 트리
How to play|플레이 방법
Show me the first steps again|튜토리얼 다시 보기
Save and go to the title|저장하고 타이틀로
Leans on|주 능력치
Fights with|사용 자원
Wields|사용 무기
Begins at|시작 레벨
Begins with|시작 스킬
Robe|로브
Armour|방어구
Armor|방어력
Tunic|상의
Hair|머리 모양
Name|이름
Difficulty|난이도
Story|이야기
Normal|보통
Veteran|숙련자
Nightmare|악몽
Class|직업
Warden|수호기사
Emberwright|불꽃술사
Strider|유랑자
Cyborg|사이보그
Resolve|결의
Focus|집중력
Breath|기력
Compute|연산력
The hearth’s shield|고향을 지키는 방패
Keeper of the old fires|오래된 불꽃의 수호자
Who keeps the roads|길을 지키는 자
Steel and stubbornness. Wardens fight up close, earn Resolve with every blow given or taken, and spend it on cuts that clear a ring of foes.|강철과 불굴의 의지. 근접 전투에서 공격하거나 피해를 입을 때 결의를 얻고, 이를 소비해 주변 적들을 베어냅니다.
Fire, frost and storm, drawn out of the air. Emberwrights keep their distance, spend Focus that returns on its own, and burn, freeze and shock whole packs at once.|불꽃과 냉기, 폭풍을 다루는 마법사. 거리를 유지하며 자동 회복되는 집중력을 사용해 적 무리를 불태우고 얼리고 감전시킵니다.
Bow, knife and quick feet. Striders shoot from range or cut up close, spend Breath that returns fast, and tumble out of every blow aimed at them.|활과 단검, 빠른 발놀림. 원거리와 근접 전투를 오가며 빠르게 회복되는 기력을 사용하고 적의 공격을 회피합니다.
Tap to move and fight · the stick walks · drag the picture to turn the view|터치하여 이동·전투 · 조이스틱으로 이동 · 드래그하여 시점 회전
Click to move and fight · WASD to walk · Space to evade · 1–4 and right click for skills|클릭으로 이동·전투 · WASD 이동 · Space 회피 · 1–4 및 우클릭 스킬
Level|레벨
Lv|Lv
level|레벨
Health|체력
Damage|공격력
Toughness|강인함
Glint|글린트
Experience|경험치
Experience toward the next level|다음 레벨까지의 경험치
Your hero|내 영웅
Your target|공격 대상
Effects on you|현재 효과
Map and place|지도 및 위치
Map and waystones|지도 및 이동석
Objectives|목표
Messages|메시지
Dawn|새벽
Morning|아침
Midday|정오
Afternoon|오후
Dusk|황혼
Night|밤
Cleared|정복 완료
Dungeon|던전
Bounty|의뢰
The boss is slain. Leave when ready.|보스를 처치했습니다. 준비가 되면 나가세요.
Find and slay the Inkbound|잉크바운드를 찾아 처치하세요.
Clear the halls|던전 내부를 정리하세요.
Character|캐릭터
Inventory|인벤토리
Journal|일지
Map|지도
Bag|가방
Equipment|장비
Materials|재료
Weapon|무기
Helm|투구
Amulet|목걸이
Chest|상의
Off-hand|보조 무기
Gloves|장갑
Legs|하의
Ring|반지
Boots|장화
Shield|방패
Sword|검
Axe|도끼
Mace|철퇴
Greatsword|대검
Greataxe|대형 도끼
Staff|지팡이
Wand|완드
Bow|활
Dagger|단검
Quiver|화살통
Shortbow|단궁
Jerkin|가죽 상의
Wear|장착
Take off|장착 해제
Put in stash|보관함에 넣기
Sell|판매
Salvage|분해
Not junk|잡동사니 해제
Junk|잡동사니
Drop|버리기
Sell junk|잡동사니 판매
Stash|보관함
Smith|대장장이
Alchemist|연금술사
Tinker|떠돌이 상인
Buy|구매
Enchant|마법 부여
Brew|물약 제조
Waystone|이동석
Waystones|이동석
Travel|이동
Close|닫기
Cancel|취소
Confirm|확인
Yes|예
No|아니요
Offence|공격
Defence|방어
Fortune|행운
Critical chance|치명타 확률
Critical damage|치명타 피해
Attack speed|공격 속도
Damage bonus|추가 피해
Shorter cooldowns|재사용 대기시간 감소
Health a second|초당 체력 회복
Dodge|회피율
Block|막기 확률
Damage taken|받는 피해
Resistance|저항력
Thorns|가시 피해
Movement|이동
Glint found|글린트 획득량
Finer finds|희귀 장비 발견율
Highest level|최고 레벨
Might|힘
Mind|정신력
Grace|민첩
Will|의지
Vitality|활력
Common|일반
Magic|마법
Rare|희귀
Legendary|전설
Unique|고유
Basic|기본
Core|핵심
Defensive|방어
Utility|보조
Ultimate|궁극기
Passive|지속 효과
Key Passives|핵심 지속 효과
Enhancement|강화
Upgrade|특화
Rank|등급
Skill points|스킬 포인트
Refund|환불
Attack|공격
Evade|회피
Tonic|회복 물약
Potion|물약
Cooldown|재사용 대기시간
Physical|물리
Fire|화염
Frost|냉기
Storm|폭풍
Poison|독
Shadow|암흑
Vulnerable|취약
Stunned|기절
Frozen|빙결
Chilled|냉각
Burning|연소
Poisoned|중독
Barrier|보호막
Strike|일격
Shield Bash|방패 강타
Cleave|가르기
Sundering Strike|분쇄 일격
Sweeping Strike|휩쓸기 일격
Staggering Bash|충격 강타
Bracing Bash|방어 강타
Spark|전기 불꽃
Frost Shard|얼음 파편
Ember Bolt|불씨 탄환
Forked Spark|갈래 불꽃
Arcing Spark|연쇄 불꽃
Shatter|산산조각
Splinter|파편 폭발
Quick Shot|속사
Twin Cut|쌍검 베기
Arrow Fan|부채꼴 사격
Double Nock|이중 사격
Keen Point|날카로운 화살촉
Venomed Edges|맹독 칼날
Lunge|돌진
Sproutling|새싹 정령
Puffcap|포자 버섯
Bristlehog|가시멧돼지
Glimmerwisp|빛 도깨비
Cragling|바위 정령
Shellsnap|갑각 집게
Inkbound|잉크바운드
Swift|신속
Stonehide|돌가죽
Blazing|불타는
Frostbound|서리의
Hearthmere|하스미어
Larkmeadow|라크미도우
Gameplay|게임 플레이
Accessibility|접근성
Audio|오디오
Controls|조작
Graphics|그래픽
Saves|저장 데이터
Settings sections|설정 항목
Close settings|설정 닫기
Pick up gear by walking over it|지나가면 장비 자동 획득
Keep attacking a clicked creature|선택한 적 계속 공격
Menus pause the game|메뉴에서 게임 일시 정지
Ask before selling or dropping fine things|희귀 장비 판매·폐기 전 확인
Damage numbers|피해량 표시
All|모두
Critical hits only|치명타만
Off|끄기
On|켜기
Damage number size|피해량 글자 크기
Creature health slips|몬스터 체력 표시
Always|항상
In a fight|전투 중
Elites only|정예만
Label loot on the ground|바닥 전리품 이름 표시
Everything|모두
Magic and finer|마법 등급 이상
Rare and finer|희귀 등급 이상
Legendary only|전설 등급 이상
Aim assist|조준 보조
Seeing|시각
Interface size|인터페이스 크기
Text size|글자 크기
Lettering|글꼴
Hand-lettered|손글씨
High contrast interface|고대비 인터페이스
Colour vision|색각 설정
Typical|기본
Protanopia|적색맹
Deuteranopia|녹색맹
Tritanopia|청색맹
Colour of warnings on the ground|바닥 공격 예고 색상
Mustard|황토색
Magenta|자홍색
White|흰색
Interface opacity|인터페이스 불투명도
Motion and flashing|움직임 및 섬광
Reduce motion|동작 줄이기
As my device|기기 설정 따르기
Screen shake|화면 흔들림
Hold the world when a blow lands|타격 시 순간 정지
Flash creatures when hit|피격 시 몬스터 반짝임
Steady pencil lines|연필선 고정
Smooth figures|부드러운 캐릭터 움직임
Hearing|청각
Captions for sounds|소리 자막
Arrows for blows from off screen|화면 밖 공격 방향 표시
Mono sound|모노 사운드
Timing|시간 설정
Game speed|게임 속도
Longer warnings|공격 예고 시간 늘리기
Messages stay up|메시지 표시 시간
Silent when the game is hidden|게임을 숨기면 음소거
Drawing quality|렌더링 품질
Frame rate limit|프레임 제한
Show frame rate|프레임 표시
Auto|자동
High|높음
Light|낮음
None|없음
Camera|카메라
Combat|전투
Interface|인터페이스
Press…|입력하세요…
Put every control back|조작 설정 초기화
Turning speed|회전 속도
Turn the other way|좌우 회전 반전
Tilt the other way|상하 회전 반전
Gamepad rumble|게임패드 진동
Saves can be managed from the title screen.|저장 데이터는 타이틀 화면에서 관리할 수 있습니다.
Save a copy to a file|저장 파일 내보내기
Load from a file|저장 파일 가져오기
Replace your saves?|저장 데이터를 교체할까요?
Replace|교체
Saves loaded|저장 데이터 불러옴
Reloading…|다시 불러오는 중…
That file is not a Brushwild save.|브러시와일드 저장 파일이 아닙니다.
Your heroes and stash are kept in this browser. Keep a copy, or move them to another browser or device.|영웅과 보관함은 현재 브라우저에 저장됩니다. 파일로 백업하거나 다른 브라우저 또는 기기로 옮길 수 있습니다.
Every hero and the stash here will be replaced by the ones in the file.|현재의 모든 영웅과 보관함이 파일의 데이터로 교체됩니다.
This browser is refusing to save (a private window, or storage is full). Keep a copy in a file.|브라우저에 저장할 수 없습니다(비공개 모드 또는 공간 부족). 파일로 백업하세요.
First steps|첫걸음
Skip|건너뛰기
What to try next|다음 단계
Push the stick to walk to the ring, or tap the ground there.|조이스틱을 밀거나 바닥을 터치하여 원형 표시까지 이동하세요.
Drag the picture to turn the view. Pinch to zoom.|화면을 드래그하여 시점을 회전하고 두 손가락으로 확대·축소하세요.
Tap the warden and take a bounty from their board.|수호자를 터치해 의뢰 게시판에서 의뢰를 받으세요.
Low on health: tap the red flask.|체력이 부족하면 빨간 물약 버튼을 터치하세요.
A skill point to spend: open the skill tree.|스킬 포인트가 있습니다. 스킬 트리를 열어 보세요.
You found gear: open your inventory to wear it.|장비를 획득했습니다. 인벤토리에서 장착하세요.
First steps skipped. The menu has them.|튜토리얼을 건너뛰었습니다. 메뉴에서 다시 시작할 수 있습니다.
You know the way now|이제 모험할 준비가 되었습니다.
Esc opens the menu, and How to Play.|Esc로 메뉴와 플레이 방법을 열 수 있습니다.
Stick|조이스틱
Tap|터치
Big button|큰 버튼
Round buttons|원형 버튼
Drag / pinch|드래그 / 핀치
Your left thumb walks. Push it part-way to stroll.|왼쪽 엄지로 이동합니다. 살짝 밀면 천천히 걸을 수 있습니다.
Tap the picture to walk to a spot, attack a creature or talk to townsfolk.|화면을 터치하여 이동하거나 몬스터를 공격하거나 마을 주민과 대화하세요.
Uses your first skill on the nearest creature, talks, or opens a door. Hold it to keep fighting.|가까운 적에게 첫 스킬을 사용하거나 대화하고 문을 엽니다. 길게 누르면 계속 공격합니다.
Your other skills, a tonic and Evade.|나머지 스킬, 회복 물약 및 회피 버튼입니다.
Turn and tilt the view, and zoom.|시점 회전·기울이기·확대 및 축소를 합니다.
Tap to choose; double-tap to wear.|터치하여 선택하고 두 번 터치하여 장착합니다.
Brushwild could not start|브러시와일드를 실행할 수 없습니다.
Brushwild needs JavaScript and WebGL 2 to draw its world.|게임을 실행하려면 JavaScript와 WebGL 2가 필요합니다.
`;
for(const line of entries.trim().split('\n')) {const i=line.indexOf('|');if(i>0)dict.set(line.slice(0,i),line.slice(i+1));}

const name=(s)=>dict.get(s)??dict.get(s[0]?.toUpperCase()+s.slice(1))??s;
const patterns=[
[/^Tap the big button to attack the Sproutling with (.+)\.$/,(_,a)=>'큰 버튼을 터치하여 '+name(a)+' 스킬로 새싹 정령을 공격하세요.'],
[/^Tap the ringed button: (.+)\.$/,(_,a)=>'테두리가 표시된 버튼을 터치하세요: '+name(a)+'.'],
[/^Hatching on the ground means a blow is coming there\. Step out of it, or press the Evade button to roll through\.$/,()=> '바닥의 빗금은 공격 예고입니다. 범위를 벗어나거나 회피 버튼을 누르세요.'],
[/^(\d+) remain$/,(_,n)=>n+'마리 남음'],
[/^(\d+) (Resolve|Focus|Breath|Compute|glint|xp)$/i,(_,n,a)=>n+' '+name(a)],
[/^Level (\d+)$/i,(_,n)=>'레벨 '+n],
[/^Continue ·$/,()=> '계속하기 ·'],
[/^Continue · (.+), level (\d+) (.+)$/,(_,a,n,c)=>'계속하기 · '+a+', 레벨 '+n+' '+name(c)],
[/^Level (\d+) (Warden|Emberwright|Strider|Cyborg)$/i,(_,n,c)=>'레벨 '+n+' '+name(c)],
[/^(Sell|Bag|First steps) ·$/,(_,a)=>name(a)+' ·'],
[/^(Sell|Bag|First steps) · (.+)$/,(_,a,b)=>name(a)+' · '+b],
[/^([\d.]+)% weapon damage$/,(_,n)=>'무기 피해 '+n+'%'],
[/^Generates ([\d.]+) (Resolve|Focus|Breath|Compute)\.$/,(_,n,a)=>name(a)+' '+n+' 생성.'],
[/^A quick, plain blow for (.+) weapon damage\. Generates (.+) Resolve\.$/,(_,b,c)=>'빠른 공격으로 무기 피해 '+b+'를 주고 결의 '+c+'를 생성합니다.'],
[/^Loose an arrow for (.+) weapon damage\. Generates (.+) Breath\.$/,(_,a,b)=>'화살을 발사해 무기 피해 '+a+'를 주고 기력 '+b+'를 생성합니다.'],
[/^Flick a spark that bites the first enemy for (.+) weapon damage\. Generates (.+) Focus\.$/,(_,a,b)=>'전기 불꽃으로 첫 적에게 무기 피해 '+a+'를 주고 집중력 '+b+'를 생성합니다.'],
[/^A fan of (.+) arrows, each for (.+) weapon damage\.$/,(_,a,b)=>'화살 '+a+'개를 부채꼴로 발사합니다. 각각 무기 피해 '+b+'를 줍니다.'],
[/^(\w+) bonus$/,(m,a)=>dict.has(a)?name(a)+' 보너스':m],
[/^(Frost|Marsh|Petal) (Sproutling|Puffcap|Bristlehog|Glimmerwisp|Cragling|Shellsnap|Wisp)$/,(_,a,b)=>({Frost:'서리',Marsh:'늪',Petal:'꽃잎'})[a]+' '+name(b)]
];
const translate=(raw)=>{if(typeof raw!=='string'||!/[A-Za-z]/.test(raw))return raw;const s=raw.trim();let v=dict.get(s);if(v===undefined)for(const [re,sub] of patterns){if(re.test(s)){v=s.replace(re,sub);break;}}if(v===undefined||v===s)return raw;return raw.slice(0,raw.indexOf(s))+v+raw.slice(raw.indexOf(s)+s.length);};
if(typeof module!=='undefined'&&module.exports){module.exports={translate,dict};return;}
const excluded='script,style,textarea,input,canvas,svg,[contenteditable],[data-ko-skip],#pname,.hero-play strong';
const attrs=['title','aria-label','placeholder'];
function text(n){if(n.parentElement&&!n.parentElement.closest(excluded)){const v=translate(n.data);if(v!==n.data)n.data=v;}}
function attr(el){if(el.closest('script,style,canvas,svg,[contenteditable],[data-ko-skip]'))return;for(const a of attrs){const old=el.getAttribute(a);if(old!==null){const v=translate(old);if(v!==old)el.setAttribute(a,v);}}}
function scan(n){if(n.nodeType===3)return text(n);if(n.nodeType!==1||n.closest('script,style,canvas,svg,[data-ko-skip]'))return;attr(n);for(const el of n.querySelectorAll('[title],[aria-label],[placeholder]'))attr(el);const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode()))text(t);}
function start(){document.documentElement.lang='ko';const targets=[document.getElementById('app'),document.getElementById('fatal')].filter(Boolean);const observer=new MutationObserver(records=>{for(const r of records){if(r.type==='characterData')text(r.target);else if(r.type==='attributes')attr(r.target);else for(const n of r.addedNodes)scan(n);}});for(const el of targets){scan(el);observer.observe(el,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
