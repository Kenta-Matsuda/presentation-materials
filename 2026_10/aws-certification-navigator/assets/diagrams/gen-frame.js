// 作問パイプラインの図。改善前と改善後を同じ枠（5 つの段 × プログラム / AI）で描く。
// body の data-mode で切り替える
//   before: 改善前の流れ
//   cause : 改善前の流れに、原因の印を付ける
//   after : 改善後の流れ。追加した段（NEW）と変えた段（変更）を色で示し、変わらないところは薄くする
const MODE = document.body.dataset.mode || 'before';
const AFTER = MODE === 'after';
const COLS = ['1 設計', '2 出題計画', '3 作問', '4 検査', '5 査読'];
const X = (i) => 100 + i * 206;
const BW = 190;
const Y = { prog: 156, ai: 290 };

// 段の中身。kind: same（変わらない） / changed（変えた） / new（足した） / none（改善前には無い）
const STAGES = AFTER ? [
  { lane: 'prog', kind: 'changed', main: '範囲・問題数・<br>正解の位置', add: '＋ 問う知識・問い方・<br>視点・業界' },
  { lane: 'ai', kind: 'new', main: '試験全体を<br>1 回で計画する', sub: '問う中身を重ねない' },
  { lane: 'ai', kind: 'changed', main: '計画に沿って<br>1 問ずつ書く', add: '＋ 使った中身を知らせる' },
  { lane: 'prog', kind: 'changed', main: '形を確かめる', add: '＋ 正解の中身が近ければ<br>1 回作り直す' },
  { lane: 'ai', kind: 'new', main: '正解を伏せて<br>解かせ、採点する', sub: 'だめなら 1 回だけ直す' },
] : [
  { lane: 'prog', kind: 'same', main: '範囲・問題数・<br>正解の位置' },
  { lane: 'ai', kind: 'none', main: 'なし', sub: '何を問うかを<br>決めていない', cause: 1 },
  { lane: 'ai', kind: 'same', main: '1 問ずつ書く', sub: '避ける手がかりは<br>直近 5 問の先頭 80 字', cause: 2 },
  { lane: 'prog', kind: 'same', main: '形を確かめる', sub: '選択肢の数・引用 URL' },
  { lane: 'ai', kind: 'none', main: 'なし' },
];

const css = `
  #fig { width: 1140px; height: 486px; }
  .colh { position: absolute; top: 0; width: ${BW}px; height: 34px; display: flex; align-items: center; justify-content: center;
          font-size: 19px; font-weight: 900; border-bottom: 3px solid var(--ink); }
  .lane { position: absolute; left: 0; width: 1140px; border-top: 2px solid var(--line); }
  .lane .tag { left: 0; top: -2px; }
  .mode { position: absolute; left: 0; top: 2px; font-family: var(--font-mono); font-weight: 800; font-size: 17px; padding: 4px 8px; color: #fff; }
  .st { position: absolute; width: ${BW}px; height: 112px; border: 2px solid var(--ink); background: #fff;
        display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; line-height: 1.3; font-size: 18px; padding: 4px 6px; }
  .st small { display: block; font-size: 15px; font-weight: 500; margin-top: 4px; }
  .st .add { display: block; font-size: 15px; font-weight: 900; color: var(--hot); margin-top: 4px; }
  .st.same { color: #6f6c66; border-color: #a9a59a; }
  .st.none { background: transparent; border: 2px dashed #a9a59a; color: #8a877f; }
  .st.changed { border: 4px solid var(--hot); }
  .st.new { background: var(--hot); border-color: var(--hot); color: #fff; }
  .badge { position: absolute; top: -13px; right: -8px; font-family: var(--font-mono); font-weight: 800; font-size: 14px; padding: 2px 7px; color: #fff; background: var(--hot); }
  .badge.chg { background: #fff; color: var(--hot); border: 2px solid var(--hot); }
  .badge.new { background: var(--ink); }
  .cause { position: absolute; top: -15px; left: -10px; width: 34px; height: 34px; border-radius: 50%; background: var(--hot); color: #fff;
           font-family: var(--font-mono); font-weight: 800; font-size: 18px; display: flex; align-items: center; justify-content: center; }
  .st.hit { outline: 4px solid var(--hot); outline-offset: 3px; color: var(--ink); }
  .in { position: absolute; top: 50px; height: 70px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; font-size: 18px; line-height: 1.3; }
  .in small { font-size: 15px; font-weight: 500; }
  .res { position: absolute; left: 0; top: 424px; width: 1140px; height: 60px; display: flex; align-items: center; gap: 16px; padding: 0 16px; font-size: 20px; font-weight: 900; }
  .res b { font-family: var(--font-mono); font-size: 15px; letter-spacing: .06em; padding: 3px 8px; color: #fff; }
  .legend { position: absolute; top: 66px; left: ${X(3)}px; display: flex; gap: 12px; align-items: center; font-size: 15px; }
  .legend i { display: inline-block; width: 26px; height: 18px; vertical-align: -3px; margin-right: 5px; font-style: normal; }
`;

const fig = document.getElementById('fig');
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
let html = '';
html += `<div class="mode" style="background:${AFTER ? 'var(--hot)' : 'var(--grey)'}">${AFTER ? 'AFTER' : 'BEFORE'}</div>`;
COLS.forEach((c, i) => { html += `<div class="colh" style="left:${X(i)}px">${c}</div>`; });
html += `<div class="lane" style="top:140px;height:136px"><span class="tag">プログラム</span></div>`;
html += `<div class="lane" style="top:276px;height:136px"><span class="tag hot">AI</span></div>`;

// 渡すもの
html += `<div class="in st same" id="inA" style="left:${X(0)}px;width:${BW}px;height:70px;top:50px">出題範囲と<br>資料の一覧</div>`;
html += AFTER
  ? `<div class="in st new" id="inB" style="left:${X(1)}px;width:${BW * 2 + 16}px;height:70px;top:50px">出題のネタ<small>AIB は 61 項目、SAA は 17 件</small><span class="badge new">NEW</span></div>`
  : `<div class="in st none" id="inB" style="left:${X(1)}px;width:${BW * 2 + 16}px;height:70px;top:50px">出題のネタ：なし</div>`;
if (AFTER) html += `<div class="legend"><span><i style="background:var(--hot)"></i>足した</span><span><i style="border:4px solid var(--hot)"></i>変えた</span><span><i style="border:2px solid #a9a59a"></i>そのまま</span></div>`;

STAGES.forEach((s, i) => {
  // 改善前の図では「そのまま」を薄くしない（比べる相手が無いので）
  const cls = ['st', AFTER || s.kind !== 'same' ? s.kind : 'base'];
  if (MODE === 'cause') cls.push(s.cause ? 'hit' : 'dim');
  let inner = s.main;
  if (s.sub) inner += `<small>${s.sub}</small>`;
  if (s.add) inner += `<span class="add">${s.add}</span>`;
  if (s.kind === 'new') inner += `<span class="badge new">NEW</span>`;
  if (s.kind === 'changed') inner += `<span class="badge chg">変更</span>`;
  if (MODE === 'cause' && s.cause) inner += `<span class="cause">${s.cause}</span>`;
  html += `<div class="${cls.join(' ')}" id="s${i}" style="left:${X(i)}px;top:${Y[s.lane]}px">${inner}</div>`;
});

html += AFTER
  ? `<div class="res" style="border:3px solid var(--hot);color:var(--hot);background:#fff"><b style="background:var(--hot)">狙い</b>CoE は 61 項目のうちの 1 つになり、同じ中身を 2 度問わない</div>`
  : `<div class="res" style="border:2px solid var(--ink);background:#fff"><b style="background:var(--ink)">結果</b>AIB-C01 では、正解が「CoE を作る」の問題が何度も出た</div>`;

fig.insertAdjacentHTML('beforeend', html);
if (MODE === 'cause') fig.querySelectorAll('.dim').forEach((e) => { e.style.opacity = '.35'; });

window.addEventListener('load', async () => { await document.fonts.ready;
  const svg = document.getElementById('wires');
  const fade = (on) => { if (on) svg.lastChild.style.opacity = '.35'; };
  // 段をつなぐ。改善前は、無い段（2 と 5）を飛ばす
  if (AFTER) {
    wire('#s0', '#s1', { from: 'b', to: 'l', elbow: 'v', hot: true });
    wire('#s1', '#s2', { hot: true });
    wire('#s2', '#s3', { from: 'r', to: 'b', elbow: 'h', hot: true });
    wire('#s3', '#s4', { from: 'r', to: 't', elbow: 'h', hot: true });
    // ネタは計画と作問の両方に渡す
    for (const i of [1, 2]) {
      fig.insertAdjacentHTML('beforeend', `<div id="nb${i}" data-self="1" style="position:absolute;left:${X(i) + BW / 2}px;top:120px;width:1px;height:1px"></div>`);
      wire(`#nb${i}`, `#s${i}`, { from: 'b', to: 't', dash: true, hot: true });
      // 計画には項目の名前だけ、作問には中身まで渡す（入力と出力の表と合わせる）
      fig.insertAdjacentHTML('beforeend', `<div class="lbl" style="left:${X(i) + BW / 2 + 8}px;top:122px;color:var(--hot)">${i === 1 ? '項目の名前だけ' : '中身も渡す'}</div>`);
    }
  } else {
    wire('#s0', '#s2', { from: 'b', to: 't', elbow: 'vh' }); fade(MODE === 'cause');
    wire('#s2', '#s3', { from: 'r', to: 'b', elbow: 'h' }); fade(MODE === 'cause');
  }
  wire('#inA', '#s0', { from: 'b', to: 't', dash: true }); fade(MODE === 'cause');
  document.body.dataset.ready = '1';
});
