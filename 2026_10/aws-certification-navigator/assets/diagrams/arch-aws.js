// AWS 部分の構成図。body の data-focus で強調する部分を切り替える（all / entry / media）
// entry: 受信と保存、media: 添付画像と GitHub への投稿。Lambda はどちらの仕事もするので、両方で強調する
document.addEventListener('DOMContentLoaded', () => {
  const focus = document.body.dataset.focus || 'all';
  document.getElementById('fig').insertAdjacentHTML('beforeend', `
  <svg id="wires"></svg>
  <div class="node" id="browser" style="left:0;top:150px"><img src="../icons/Client.svg"><div class="t">学習者のブラウザ</div></div>

  <div class="group dashed" style="left:180px;top:14px;width:780px;height:400px">
    <div class="gl" style="background:var(--bone);padding:0 8px 0 2px"><img src="../icons/AWSCloudFormationTemplate.svg">SAM のテンプレート 1 枚で定義</div>
  </div>

  <div class="node f-entry f-media" id="lambda" style="left:220px;top:150px"><img src="../icons/AWSLambda.svg"><div class="t">Lambda</div><div class="s">Function URL</div></div>
  <div class="node f-media" id="ssm" style="left:220px;top:280px"><img src="../icons/AWSSystemsManagerParameterStore.svg"><div class="t">SSM</div><div class="s">Parameter Store<br>GitHub のトークン</div></div>
  <div class="node f-entry" id="ddb" style="left:500px;top:40px"><img src="../icons/AmazonDynamoDB.svg"><div class="t">DynamoDB</div><div class="s">古いデータは自動削除</div></div>
  <div class="node f-media" id="s3" style="left:500px;top:270px"><img src="../icons/AmazonSimpleStorageService.svg"><div class="t">S3</div><div class="s">非公開の添付画像</div></div>
  <div class="node f-media" id="cf" style="left:750px;top:270px"><img src="../icons/AmazonCloudFront.svg"><div class="t">CloudFront</div><div class="s">画像を配信</div></div>

  <div class="box ink col f-media" id="gh" style="left:1000px;top:150px;width:140px;height:56px">GitHub Issue</div>
  <div class="lbl f-media" style="left:760px;top:150px">Issue を作成</div>
  <div class="lbl f-media" style="left:930px;top:262px">Issue の画像を取得</div>
  `);
  if (focus !== 'all') document.querySelectorAll('.f-entry, .f-media').forEach((e) => {
    if (!e.classList.contains('f-' + focus)) e.style.opacity = '.22';
    else e.classList.add('hot');
  });
});
window.addEventListener('load', async () => { await document.fonts.ready;
  const focus = document.body.dataset.focus || 'all';
  // 強調していない側の線は薄くする
  const w = (a, b, o, k) => { wire(a, b, {...o, hot: focus === k}); if (focus !== 'all' && focus !== k && k) document.getElementById('wires').lastChild.style.opacity = '.22'; };
  w('#browser', '#lambda', {}, focus === 'all' ? '' : focus);
  w('#lambda', '#ddb', {elbow: 'hv'}, 'entry');
  w('#lambda', '#s3', {elbow: 'hv'}, 'media');
  w('#lambda', '#ssm', {from: 'b', to: 't', both: true, noarrow: true}, 'media');
  w('#lambda', '#gh', {}, 'media');
  w('#s3', '#cf', {}, 'media');
  // GitHub が Issue に埋め込んだ CloudFront の URL から画像を読みに行く。向きを取り違えないよう GitHub 側から引く
  w('#gh', '#cf', {from: 'b', to: 'r', elbow: 'v'}, 'media');
  document.body.dataset.ready = '1';
});
